import {
  Room,
  RoomEvent,
  Track,
  VideoPresets,
  createLocalTracks,
  type LocalAudioTrack,
  type LocalVideoTrack,
  type RemoteParticipant,
  type RemoteTrackPublication,
  type RemoteVideoTrack,
  type RemoteAudioTrack,
  type TrackPublication,
} from 'livekit-client';

export interface RemoteParticipantState {
  identity: string;
  name: string;
  isSpeaking: boolean;
  isAudioEnabled: boolean;
  isVideoEnabled: boolean;
  isScreenSharing: boolean;
  videoTrack: RemoteVideoTrack | null;
  audioTrack: RemoteAudioTrack | null;
  screenTrack: RemoteVideoTrack | null;
}

export interface LocalParticipantState {
  identity: string;
  name: string;
  isAudioEnabled: boolean;
  isVideoEnabled: boolean;
  isScreenSharing: boolean;
  videoTrack: LocalVideoTrack | null;
  audioTrack: LocalAudioTrack | null;
  screenTrack: LocalVideoTrack | null;
}

class MeetingStore {
  // Connection states
  status = $state<'lobby' | 'connecting' | 'connected' | 'error'>('lobby');
  error = $state<string | null>(null);

  // Meeting Metadata
  roomName = $state('general');
  userName = $state('');

  // Audio Playback Lock (vital for iOS Safari)
  audioPlaybackBlocked = $state(false);

  // Active Speakers
  activeSpeakerIdentities = $state<string[]>([]);

  // Preview tracks for the Lobby
  previewVideoTrack = $state<LocalVideoTrack | null>(null);
  previewAudioTrack = $state<LocalAudioTrack | null>(null);
  isPreviewVideoEnabled = $state(true);
  isPreviewAudioEnabled = $state(true);

  // LiveKit Room instance
  room = $state<Room | null>(null);

  // Local Participant State
  localParticipant = $state<LocalParticipantState>({
    identity: '',
    name: '',
    isAudioEnabled: true,
    isVideoEnabled: true,
    isScreenSharing: false,
    videoTrack: null,
    audioTrack: null,
    screenTrack: null,
  });

  // Remote Participants State
  remoteParticipants = $state<RemoteParticipantState[]>([]);

  // Derived count
  totalParticipants = $derived(
    this.status === 'connected' ? 1 + this.remoteParticipants.length : 0
  );

  constructor() {
    // Generate a default user name if empty
    if (!this.userName) {
      const randId = Math.floor(1000 + Math.random() * 9000);
      this.userName = `User ${randId}`;
    }
  }

  /**
   * Start preview tracks for Lobby camera & microphone check
   */
  async startLobbyPreview() {
    try {
      if (this.previewVideoTrack || this.previewAudioTrack) {
        return;
      }
      const tracks = await createLocalTracks({
        audio: true,
        video: {
          resolution: VideoPresets.h540.resolution,
        },
      });

      for (const track of tracks) {
        if (track.kind === Track.Kind.Video) {
          this.previewVideoTrack = track as LocalVideoTrack;
        } else if (track.kind === Track.Kind.Audio) {
          this.previewAudioTrack = track as LocalAudioTrack;
        }
      }
    } catch (err: any) {
      console.warn('Unable to access camera or microphone for lobby preview:', err);
    }
  }

  stopLobbyPreview() {
    if (this.previewVideoTrack) {
      this.previewVideoTrack.stop();
      this.previewVideoTrack = null;
    }
    if (this.previewAudioTrack) {
      this.previewAudioTrack.stop();
      this.previewAudioTrack = null;
    }
  }

  togglePreviewVideo() {
    this.isPreviewVideoEnabled = !this.isPreviewVideoEnabled;
    if (this.previewVideoTrack) {
      if (this.isPreviewVideoEnabled) {
        this.previewVideoTrack.unmute();
      } else {
        this.previewVideoTrack.mute();
      }
    }
  }

  togglePreviewAudio() {
    this.isPreviewAudioEnabled = !this.isPreviewAudioEnabled;
    if (this.previewAudioTrack) {
      if (this.isPreviewAudioEnabled) {
        this.previewAudioTrack.unmute();
      } else {
        this.previewAudioTrack.mute();
      }
    }
  }

  /**
   * Request JWT Token from Rust Axum backend and connect to LiveKit SFU
   */
  async joinMeeting(room: string, name: string) {
    this.status = 'connecting';
    this.error = null;
    this.roomName = room.trim();
    this.userName = name.trim();

    try {
      // 1. Fetch Token from Backend
      const response = await fetch('/api/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          room_name: this.roomName,
          participant_name: this.userName,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Failed to retrieve token: ${response.statusText}`);
      }

      const { token, livekit_url } = await response.json();

      // If accessing from another device like iPad on LAN, resolve localhost to current host
      let resolvedLiveKitUrl = livekit_url;
      if (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        resolvedLiveKitUrl = livekit_url.replace('localhost', window.location.hostname).replace('127.0.0.1', window.location.hostname);
      }

      // Stop lobby preview tracks so LiveKit can take control of media devices
      this.stopLobbyPreview();

      // 2. Initialize LiveKit Room with mobile Safari optimizations
      const livekitRoom = new Room({
        adaptiveStream: true,
        dynacast: true,
        videoCaptureDefaults: {
          resolution: VideoPresets.h720.resolution,
        },
      });

      this.setupRoomEventListeners(livekitRoom);

      // 3. Connect to SFU
      await livekitRoom.connect(resolvedLiveKitUrl, token);

      // 4. Publish local audio/video based on lobby settings
      if (this.isPreviewAudioEnabled) {
        await livekitRoom.localParticipant.setMicrophoneEnabled(true);
      }
      if (this.isPreviewVideoEnabled) {
        await livekitRoom.localParticipant.setCameraEnabled(true);
      }

      this.room = livekitRoom;
      this.status = 'connected';
      this.updateLocalParticipantState();
      this.updateRemoteParticipantsState();

      // Check if iOS Safari blocked audio autoplay
      if (!livekitRoom.canPlaybackAudio) {
        this.audioPlaybackBlocked = true;
      }
    } catch (err: any) {
      console.error('Error joining meeting:', err);
      this.error = err.message || 'Failed to connect to the meeting';
      this.status = 'error';
    }
  }

  private setupRoomEventListeners(r: Room) {
    r.on(RoomEvent.Connected, () => {
      this.status = 'connected';
      this.updateLocalParticipantState();
      this.updateRemoteParticipantsState();
    });

    r.on(RoomEvent.Disconnected, () => {
      this.cleanup();
      this.status = 'lobby';
    });

    r.on(RoomEvent.ParticipantConnected, () => {
      this.updateRemoteParticipantsState();
    });

    r.on(RoomEvent.ParticipantDisconnected, () => {
      this.updateRemoteParticipantsState();
    });

    r.on(RoomEvent.TrackSubscribed, (track, publication, participant) => {
      this.updateRemoteParticipantsState();
      // If audio track, ensure audio element plays
      if (track.kind === Track.Kind.Audio) {
        const audioElement = track.attach();
        audioElement.autoplay = true;
        // iPad Safari check
        if (!r.canPlaybackAudio) {
          this.audioPlaybackBlocked = true;
        }
      }
    });

    r.on(RoomEvent.TrackUnsubscribed, (track) => {
      track.detach();
      this.updateRemoteParticipantsState();
    });

    r.on(RoomEvent.TrackMuted, () => {
      this.updateLocalParticipantState();
      this.updateRemoteParticipantsState();
    });

    r.on(RoomEvent.TrackUnmuted, () => {
      this.updateLocalParticipantState();
      this.updateRemoteParticipantsState();
    });

    r.on(RoomEvent.LocalTrackPublished, () => {
      this.updateLocalParticipantState();
    });

    r.on(RoomEvent.LocalTrackUnpublished, () => {
      this.updateLocalParticipantState();
    });

    r.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
      this.activeSpeakerIdentities = speakers.map((s) => s.identity);
      this.updateRemoteParticipantsState();
    });

    r.on(RoomEvent.AudioPlaybackStatusChanged, () => {
      this.audioPlaybackBlocked = !r.canPlaybackAudio;
    });
  }

  updateLocalParticipantState() {
    if (!this.room) return;
    const lp = this.room.localParticipant;
    
    let videoTrack: LocalVideoTrack | null = null;
    let audioTrack: LocalAudioTrack | null = null;
    let screenTrack: LocalVideoTrack | null = null;

    for (const pub of lp.videoTrackPublications.values()) {
      if (pub.source === Track.Source.ScreenShare) {
        screenTrack = pub.track as LocalVideoTrack;
      } else if (pub.source === Track.Source.Camera) {
        videoTrack = pub.track as LocalVideoTrack;
      }
    }

    for (const pub of lp.audioTrackPublications.values()) {
      if (pub.source === Track.Source.Microphone) {
        audioTrack = pub.track as LocalAudioTrack;
      }
    }

    this.localParticipant = {
      identity: lp.identity,
      name: lp.name || this.userName,
      isAudioEnabled: lp.isMicrophoneEnabled,
      isVideoEnabled: lp.isCameraEnabled,
      isScreenSharing: lp.isScreenShareEnabled,
      videoTrack,
      audioTrack,
      screenTrack,
    };
  }

  updateRemoteParticipantsState() {
    if (!this.room) {
      this.remoteParticipants = [];
      return;
    }

    const participants: RemoteParticipantState[] = [];

    for (const p of this.room.remoteParticipants.values()) {
      let videoTrack: RemoteVideoTrack | null = null;
      let audioTrack: RemoteAudioTrack | null = null;
      let screenTrack: RemoteVideoTrack | null = null;

      for (const pub of p.videoTrackPublications.values()) {
        if (pub.source === Track.Source.ScreenShare && pub.isSubscribed && pub.track) {
          screenTrack = pub.track as RemoteVideoTrack;
        } else if (pub.source === Track.Source.Camera && pub.isSubscribed && pub.track) {
          videoTrack = pub.track as RemoteVideoTrack;
        }
      }

      for (const pub of p.audioTrackPublications.values()) {
        if (pub.source === Track.Source.Microphone && pub.isSubscribed && pub.track) {
          audioTrack = pub.track as RemoteAudioTrack;
        }
      }

      const isAudioPubMuted = Array.from(p.audioTrackPublications.values()).every(
        (pub) => pub.isMuted
      );
      const isVideoPubMuted = Array.from(p.videoTrackPublications.values()).every(
        (pub) => pub.isMuted
      );

      participants.push({
        identity: p.identity,
        name: p.name || p.identity,
        isSpeaking: this.activeSpeakerIdentities.includes(p.identity),
        isAudioEnabled: p.audioTrackPublications.size > 0 && !isAudioPubMuted,
        isVideoEnabled: videoTrack !== null && !isVideoPubMuted,
        isScreenSharing: screenTrack !== null,
        videoTrack,
        audioTrack,
        screenTrack,
      });
    }

    this.remoteParticipants = participants;
  }

  /**
   * Unlock WebAudio on iOS Safari when autoplay is blocked
   */
  async unlockAudio() {
    if (this.room) {
      try {
        await this.room.startAudio();
        this.audioPlaybackBlocked = !this.room.canPlaybackAudio;
      } catch (err) {
        console.warn('Error starting audio playback:', err);
      }
    }
  }

  async toggleMicrophone() {
    if (!this.room) return;
    const newState = !this.localParticipant.isAudioEnabled;
    await this.room.localParticipant.setMicrophoneEnabled(newState);
    this.updateLocalParticipantState();
  }

  async toggleCamera() {
    if (!this.room) return;
    const newState = !this.localParticipant.isVideoEnabled;
    await this.room.localParticipant.setCameraEnabled(newState);
    this.updateLocalParticipantState();
  }

  async toggleScreenShare() {
    if (!this.room) return;
    try {
      const newState = !this.localParticipant.isScreenSharing;
      await this.room.localParticipant.setScreenShareEnabled(newState);
      this.updateLocalParticipantState();
    } catch (err: any) {
      console.warn('Screen share error or not supported on this device/browser:', err);
      alert('Screen sharing is not supported or was cancelled.');
    }
  }

  leaveMeeting() {
    if (this.room) {
      this.room.disconnect();
    }
    this.cleanup();
    this.status = 'lobby';
    // Restart lobby preview
    this.startLobbyPreview();
  }

  private cleanup() {
    if (this.room) {
      this.room.removeAllListeners();
      this.room = null;
    }
    this.remoteParticipants = [];
    this.activeSpeakerIdentities = [];
    this.audioPlaybackBlocked = false;
  }
}

export const meetingStore = new MeetingStore();
