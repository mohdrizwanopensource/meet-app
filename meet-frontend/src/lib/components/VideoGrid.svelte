<script lang="ts">
  import { meetingStore } from '../stores/meeting.svelte';
  import VideoTile from './VideoTile.svelte';

  // Check if anyone is sharing screen
  let screenShareParticipant = $derived.by(() => {
    if (meetingStore.localParticipant.isScreenSharing && meetingStore.localParticipant.screenTrack) {
      return {
        isLocal: true,
        name: meetingStore.localParticipant.name,
        track: meetingStore.localParticipant.screenTrack,
      };
    }
    const remoteSharer = meetingStore.remoteParticipants.find(
      (p) => p.isScreenSharing && p.screenTrack
    );
    if (remoteSharer) {
      return {
        isLocal: false,
        name: remoteSharer.name,
        track: remoteSharer.screenTrack,
      };
    }
    return null;
  });

  // Calculate layout class based on total participant tiles
  let totalTiles = $derived(1 + meetingStore.remoteParticipants.length);

  let gridLayoutClass = $derived.by(() => {
    if (screenShareParticipant) return 'presentation-mode';
    if (totalTiles <= 1) return 'grid-1';
    if (totalTiles === 2) return 'grid-2';
    if (totalTiles <= 4) return 'grid-4';
    if (totalTiles <= 6) return 'grid-6';
    if (totalTiles <= 9) return 'grid-9';
    return 'grid-many';
  });
</script>

<div class="grid-container {gridLayoutClass}">
  {#if screenShareParticipant}
    <!-- Focused Screen Share Stage -->
    <div class="presentation-stage">
      <VideoTile
        participantName="{screenShareParticipant.name}'s Screen"
        isLocal={screenShareParticipant.isLocal}
        videoTrack={screenShareParticipant.track}
        isVideoEnabled={true}
        isAudioEnabled={true}
        isScreenShare={true}
      />
    </div>

    <!-- Side strip for participant cameras -->
    <div class="presentation-strip">
      <!-- Local Tile -->
      <div class="strip-tile">
        <VideoTile
          participantName={meetingStore.localParticipant.name}
          isLocal={true}
          videoTrack={meetingStore.localParticipant.videoTrack}
          isVideoEnabled={meetingStore.localParticipant.isVideoEnabled}
          isAudioEnabled={meetingStore.localParticipant.isAudioEnabled}
          isSpeaking={meetingStore.activeSpeakerIdentities.includes(meetingStore.localParticipant.identity)}
        />
      </div>

      <!-- Remote Tiles -->
      {#each meetingStore.remoteParticipants as p (p.identity)}
        <div class="strip-tile">
          <VideoTile
            participantName={p.name}
            isLocal={false}
            videoTrack={p.videoTrack}
            isVideoEnabled={p.isVideoEnabled}
            isAudioEnabled={p.isAudioEnabled}
            isSpeaking={p.isSpeaking}
          />
        </div>
      {/each}
    </div>
  {:else}
    <!-- Regular Grid Layout -->
    <!-- Local Participant Tile -->
    <div class="tile-cell">
      <VideoTile
        participantName={meetingStore.localParticipant.name}
        isLocal={true}
        videoTrack={meetingStore.localParticipant.videoTrack}
        isVideoEnabled={meetingStore.localParticipant.isVideoEnabled}
        isAudioEnabled={meetingStore.localParticipant.isAudioEnabled}
        isSpeaking={meetingStore.activeSpeakerIdentities.includes(meetingStore.localParticipant.identity)}
      />
    </div>

    <!-- Remote Participants Tiles -->
    {#each meetingStore.remoteParticipants as p (p.identity)}
      <div class="tile-cell">
        <VideoTile
          participantName={p.name}
          isLocal={false}
          videoTrack={p.videoTrack}
          isVideoEnabled={p.isVideoEnabled}
          isAudioEnabled={p.isAudioEnabled}
          isSpeaking={p.isSpeaking}
        />
      </div>
    {/each}
  {/if}
</div>

<style>
  .grid-container {
    width: 100%;
    height: 100%;
    display: grid;
    gap: 12px;
    padding: 16px;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .tile-cell {
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* 1 Participant: Single Center Tile */
  .grid-1 {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
    max-width: 1100px;
    max-height: 720px;
    margin: auto;
  }

  /* 2 Participants: Side by side (desktop) or stacked (portrait) */
  .grid-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: minmax(0, 1fr);
  }

  @media (orientation: portrait) and (max-width: 900px) {
    .grid-2 {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: repeat(2, minmax(0, 1fr));
    }
  }

  /* 3 - 4 Participants: 2x2 Grid */
  .grid-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(0, 1fr));
  }

  /* 5 - 6 Participants: 3x2 Grid */
  .grid-6 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(0, 1fr));
  }

  @media (orientation: portrait) and (max-width: 900px) {
    .grid-6 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      grid-template-rows: repeat(3, minmax(0, 1fr));
    }
  }

  /* 7 - 9 Participants: 3x3 Grid */
  .grid-9 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: repeat(3, minmax(0, 1fr));
  }

  /* 10+ Participants: Auto responsive */
  .grid-many {
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    grid-auto-rows: minmax(180px, 1fr);
    overflow-y: auto;
  }

  /* Presentation Mode with Screen Share */
  .presentation-mode {
    display: flex;
    flex-direction: row;
    gap: 16px;
    width: 100%;
    height: 100%;
    padding: 16px;
  }

  .presentation-stage {
    flex: 1 1 0;
    height: 100%;
    min-width: 0;
  }

  .presentation-strip {
    width: 240px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    overflow-y: auto;
    flex-shrink: 0;
  }

  .strip-tile {
    height: 140px;
    width: 100%;
    flex-shrink: 0;
  }

  @media (orientation: portrait) and (max-width: 900px) {
    .presentation-mode {
      flex-direction: column;
    }
    .presentation-strip {
      width: 100%;
      height: 140px;
      flex-direction: row;
      overflow-x: auto;
      overflow-y: hidden;
    }
    .strip-tile {
      width: 200px;
      height: 100%;
    }
  }
</style>
