<script lang="ts">
  import type { LocalVideoTrack, RemoteVideoTrack } from 'livekit-client';
  import MicOff from '../../assets/icons/MicOff.svelte';
  import ScreenShare from '../../assets/icons/ScreenShare.svelte';
  import { themeStore } from '../stores/theme.svelte';

  let {
    participantName,
    isLocal = false,
    videoTrack = null,
    isAudioEnabled = true,
    isVideoEnabled = true,
    isSpeaking = false,
    isScreenShare = false,
  } = $props<{
    participantName: string;
    isLocal?: boolean;
    videoTrack?: LocalVideoTrack | RemoteVideoTrack | null;
    isAudioEnabled?: boolean;
    isVideoEnabled?: boolean;
    isSpeaking?: boolean;
    isScreenShare?: boolean;
  }>();

  let videoElement: HTMLVideoElement | null = $state(null);

  // Compute initials for the fallback avatar
  let initials = $derived.by(() => {
    if (!participantName) return '?';
    const parts = participantName.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return participantName.slice(0, 2).toUpperCase();
  });

  // Track attachment effect for WebRTC video element
  $effect(() => {
    const el = videoElement;
    const track = videoTrack;

    if (el && track) {
      track.attach(el);
      return () => {
        try {
          track.detach(el);
        } catch (e) {
          // ignore cleanup errors
        }
      };
    }
  });
</script>

<div
  class="tile-wrapper"
  class:speaking={isSpeaking}
  class:local={isLocal}
  class:screen-share={isScreenShare}
>
  <!-- Video stream element with iOS Safari specific attributes -->
  <video
    bind:this={videoElement}
    autoplay
    playsinline
    muted={isLocal}
    class="video-feed"
    class:hidden={!isVideoEnabled || !videoTrack}
  ></video>

  <!-- Fallback Avatar when camera is disabled -->
  {#if !isVideoEnabled || !videoTrack}
    <div class="avatar-container">
      <div class="avatar-circle">
        {initials}
      </div>
    </div>
  {/if}

  <!-- Bottom-left info pill -->
  <div class="tile-footer">
    <div class="participant-name">
      {#if isScreenShare}
        <span class="screen-badge"><ScreenShare size={14} /></span>
      {/if}
      <span class="name-text">{participantName}{isLocal ? ' (You)' : ''}</span>
    </div>

    {#if !isAudioEnabled}
      <div class="mic-muted-badge" title="Microphone off">
        <MicOff size={14} />
      </div>
    {/if}
  </div>

  <!-- Thematic Overlays -->
  {#if themeStore.currentTheme === 'biophilic'}
    <div class="bio-leaf-corner bio-tl">
      <svg viewBox="0 0 40 40" width="30" height="30">
        <path d="M4,4 Q18,22 36,28 Q24,36 4,36 Z" fill="rgba(197, 160, 89, 0.3)" stroke="#c5a059" stroke-width="1.2" />
      </svg>
    </div>
    <div class="bio-leaf-corner bio-br">
      <svg viewBox="0 0 40 40" width="30" height="30">
        <path d="M36,36 Q22,18 4,12 Q16,4 36,4 Z" fill="rgba(197, 160, 89, 0.25)" stroke="#c5a059" stroke-width="1.2" />
      </svg>
    </div>
  {/if}

  {#if themeStore.currentTheme === 'retrofuturism'}
    <div class="crt-scanlines"></div>
  {/if}
</div>

<style>
  .tile-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 180px;
    background-color: var(--theme-bg-surface-elevated, var(--meet-surface-tile));
    border-radius: var(--theme-tile-radius, var(--radius-md));
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: var(--theme-shadow, var(--shadow-sm));
    transition: box-shadow 0.2s ease, border-color 0.2s ease;
    border: 2px solid var(--theme-border, transparent);
  }

  .tile-wrapper.speaking {
    border-color: var(--theme-active-speaker-ring, var(--meet-blue));
    box-shadow: 0 0 0 2px var(--theme-active-speaker-ring, var(--meet-blue)), 0 0 16px rgba(138, 180, 248, 0.4);
  }

  .video-feed {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    background-color: #000;
  }

  /* Mirror local camera like Google Meet */
  .tile-wrapper.local:not(.screen-share) .video-feed {
    transform: scaleX(-1);
  }

  .tile-wrapper.screen-share .video-feed {
    object-fit: contain;
    background-color: #121212;
  }

  .video-feed.hidden {
    display: none;
  }

  .avatar-container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at center, #3c4043 0%, #202124 100%);
  }

  .avatar-circle {
    width: 88px;
    height: 88px;
    border-radius: 50%;
    background-color: var(--meet-blue-dark);
    color: #fff;
    font-size: 32px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    letter-spacing: 1px;
  }

  .tile-footer {
    position: absolute;
    bottom: 10px;
    left: 10px;
    right: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    pointer-events: none;
  }

  .participant-name {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background-color: var(--theme-card-backdrop, rgba(32, 33, 36, 0.75));
    border: 1px solid var(--theme-border, transparent);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    padding: 5px 10px;
    border-radius: var(--theme-border-radius, var(--radius-sm));
    color: var(--theme-text-primary);
    font-size: 12px;
    font-weight: 500;
    max-width: 80%;
  }

  .name-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .screen-badge {
    display: flex;
    color: var(--meet-blue);
  }

  .mic-muted-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    background-color: rgba(234, 67, 53, 0.9);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    border-radius: 50%;
    color: #fff;
  }

  .bio-leaf-corner {
    position: absolute;
    pointer-events: none;
    z-index: 4;
    opacity: 0.85;
  }
  .bio-tl {
    top: 6px;
    left: 6px;
  }
  .bio-br {
    bottom: 6px;
    right: 6px;
  }

  .crt-scanlines {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 3;
    background: repeating-linear-gradient(
      0deg,
      rgba(0, 0, 0, 0.15),
      rgba(0, 0, 0, 0.15) 1px,
      transparent 1px,
      transparent 3px
    );
    border-radius: inherit;
  }

  @media (max-width: 600px) {
    .avatar-circle {
      width: 64px;
      height: 64px;
      font-size: 24px;
    }
    .participant-name {
      font-size: 11px;
      padding: 3px 8px;
    }
  }
</style>
