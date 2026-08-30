<script lang="ts">
  import { meetingStore } from '../stores/meeting.svelte';
  import Mic from '../../assets/icons/Mic.svelte';
  import MicOff from '../../assets/icons/MicOff.svelte';
  import Video from '../../assets/icons/Video.svelte';
  import VideoOff from '../../assets/icons/VideoOff.svelte';
  import ScreenShare from '../../assets/icons/ScreenShare.svelte';
  import ScreenShareOff from '../../assets/icons/ScreenShareOff.svelte';
  import PhoneOff from '../../assets/icons/PhoneOff.svelte';
  import Users from '../../assets/icons/Users.svelte';
  import VolumeAlert from '../../assets/icons/VolumeAlert.svelte';
  import Info from '../../assets/icons/Info.svelte';

  let { onToggleParticipants, isParticipantsOpen = false } = $props<{
    onToggleParticipants: () => void;
    isParticipantsOpen?: boolean;
  }>();

  // Local live clock for Meet top/bottom bar
  let currentTime = $state('');
  let copiedToast = $state(false);

  $effect(() => {
    const updateTime = () => {
      const now = new Date();
      currentTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  });

  function copyMeetingCode() {
    navigator.clipboard.writeText(meetingStore.roomName);
    copiedToast = true;
    setTimeout(() => {
      copiedToast = false;
    }, 2500);
  }
</script>

<div class="controls-bar">
  <!-- Left Side: Room Code & Clock -->
  <div class="controls-left">
    <span class="time-display">{currentTime}</span>
    <span class="divider">|</span>
    <button class="room-pill" onclick={copyMeetingCode} title="Click to copy room code">
      <span class="room-text">{meetingStore.roomName}</span>
      <Info size={16} />
    </button>
    {#if copiedToast}
      <div class="copy-tooltip fade-in">Room code copied!</div>
    {/if}
  </div>

  <!-- Center: Action Controls -->
  <div class="controls-center">
    <!-- Mic Toggle -->
    <button
      class="control-btn"
      class:muted={!meetingStore.localParticipant.isAudioEnabled}
      onclick={() => meetingStore.toggleMicrophone()}
      title={meetingStore.localParticipant.isAudioEnabled ? 'Turn off microphone' : 'Turn on microphone'}
      aria-label="Toggle Microphone"
    >
      {#if meetingStore.localParticipant.isAudioEnabled}
        <Mic size={22} />
      {:else}
        <MicOff size={22} />
      {/if}
    </button>

    <!-- Camera Toggle -->
    <button
      class="control-btn"
      class:muted={!meetingStore.localParticipant.isVideoEnabled}
      onclick={() => meetingStore.toggleCamera()}
      title={meetingStore.localParticipant.isVideoEnabled ? 'Turn off camera' : 'Turn on camera'}
      aria-label="Toggle Camera"
    >
      {#if meetingStore.localParticipant.isVideoEnabled}
        <Video size={22} />
      {:else}
        <VideoOff size={22} />
      {/if}
    </button>

    <!-- Screen Share Toggle -->
    <button
      class="control-btn"
      class:active={meetingStore.localParticipant.isScreenSharing}
      onclick={() => meetingStore.toggleScreenShare()}
      title={meetingStore.localParticipant.isScreenSharing ? 'Stop presenting' : 'Present now'}
      aria-label="Toggle Screen Share"
    >
      {#if meetingStore.localParticipant.isScreenSharing}
        <ScreenShareOff size={22} />
      {:else}
        <ScreenShare size={22} />
      {/if}
    </button>

    <!-- End / Leave Call -->
    <button
      class="control-btn end-call"
      onclick={() => meetingStore.leaveMeeting()}
      title="Leave call"
      aria-label="Leave call"
    >
      <PhoneOff size={24} />
    </button>
  </div>

  <!-- Right Side: Audio Unlock Alert & Drawer Toggles -->
  <div class="controls-right">
    <!-- iPad Safari Audio Autoplay Unlock Prompt -->
    {#if meetingStore.audioPlaybackBlocked}
      <button
        class="audio-unlock-btn fade-in"
        onclick={() => meetingStore.unlockAudio()}
        title="Tap to enable audio playback"
      >
        <VolumeAlert size={18} />
        <span>Enable Audio</span>
      </button>
    {/if}

    <!-- Participants Toggle Button -->
    <button
      class="control-btn utility-btn"
      class:active={isParticipantsOpen}
      onclick={onToggleParticipants}
      title="View participants"
      aria-label="Participants"
    >
      <Users size={20} />
      <span class="badge">{meetingStore.totalParticipants}</span>
    </button>
  </div>
</div>

<style>
  .controls-bar {
    width: 100%;
    height: var(--bottom-bar-height);
    background-color: var(--theme-controls-bg, var(--meet-bg));
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    box-sizing: border-box;
    position: relative;
    border-top: 1px solid var(--theme-border, rgba(255, 255, 255, 0.06));
    flex-shrink: 0;
    z-index: 20;
  }

  .controls-left {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 200px;
    position: relative;
  }

  .time-display {
    font-size: 14px;
    font-weight: 500;
    color: var(--theme-text-primary, var(--meet-text-primary));
  }

  .divider {
    color: var(--theme-text-secondary, var(--meet-text-muted));
  }

  .room-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    background-color: var(--theme-bg-surface-elevated, var(--meet-surface));
    border: 1px solid var(--theme-border, transparent);
    border-radius: var(--radius-full);
    color: var(--theme-text-primary, var(--meet-text-primary));
    font-size: 13px;
    font-weight: 500;
    transition: background-color 0.2s ease;
  }

  .room-pill:hover {
    background-color: var(--theme-controls-btn-hover, var(--meet-surface-hover));
  }

  .copy-tooltip {
    position: absolute;
    top: -36px;
    left: 80px;
    background-color: #323232;
    color: #fff;
    font-size: 12px;
    padding: 6px 12px;
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow-md);
    white-space: nowrap;
    pointer-events: none;
  }

  .controls-center {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .control-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background-color: var(--theme-controls-btn-bg, var(--meet-surface-tile));
    color: var(--theme-controls-btn-text, var(--meet-text-primary));
    border: 1px solid var(--theme-border, transparent);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    box-shadow: var(--shadow-sm);
    transition: background-color 0.2s ease, transform 0.1s ease;
  }

  .control-btn:hover {
    background-color: var(--theme-controls-btn-hover, var(--meet-surface-hover));
  }

  .control-btn.muted {
    background-color: var(--theme-accent-danger, var(--meet-red));
    color: #fff;
  }

  .control-btn.muted:hover {
    filter: brightness(0.9);
  }

  .control-btn.active {
    background-color: var(--theme-accent-primary, var(--meet-blue));
    color: #ffffff;
  }

  .control-btn.active:hover {
    filter: brightness(1.1);
  }

  .control-btn.end-call {
    width: 60px;
    border-radius: 28px;
    background-color: var(--theme-accent-danger, var(--meet-red));
    color: #fff;
  }

  .control-btn.end-call:hover {
    filter: brightness(0.9);
  }

  .controls-right {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
    min-width: 200px;
  }

  .audio-unlock-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    background-color: var(--meet-yellow);
    color: #202124;
    font-size: 13px;
    font-weight: 600;
    border-radius: var(--radius-full);
    box-shadow: var(--shadow-md);
    animation: pulseSpeaking 1.5s infinite;
  }

  .utility-btn {
    position: relative;
  }

  .badge {
    position: absolute;
    top: -2px;
    right: -2px;
    background-color: var(--meet-blue);
    color: #202124;
    font-size: 11px;
    font-weight: 700;
    min-width: 18px;
    height: 18px;
    border-radius: var(--radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
  }

  @media (max-width: 768px) {
    .controls-bar {
      padding: 0 12px;
      height: 72px;
    }
    .controls-left {
      min-width: auto;
    }
    .time-display, .divider {
      display: none;
    }
    .controls-right {
      min-width: auto;
    }
    .control-btn {
      width: 44px;
      height: 44px;
    }
    .control-btn.end-call {
      width: 52px;
    }
  }
</style>
