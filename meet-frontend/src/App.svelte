<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { meetingStore } from './lib/stores/meeting.svelte';
  import VideoGrid from './lib/components/VideoGrid.svelte';
  import Controls from './lib/components/Controls.svelte';
  import Mic from './assets/icons/Mic.svelte';
  import MicOff from './assets/icons/MicOff.svelte';
  import Video from './assets/icons/Video.svelte';
  import VideoOff from './assets/icons/VideoOff.svelte';
  import Users from './assets/icons/Users.svelte';
  import ThemeToggle from './lib/components/ThemeToggle.svelte';
  import ThemeDecorations from './lib/components/ThemeDecorations.svelte';
  import ThemeWidgets from './lib/components/ThemeWidgets.svelte';
  import ThemeSideWing from './lib/components/ThemeSideWing.svelte';
  import { themeStore } from './lib/stores/theme.svelte';

  // Dynamic card title / subtitle based on showcase screenshots
  let cardTitle = $derived.by(() => {
    if (themeStore.currentTheme === 'memphis') return 'Memphis Group 80s';
    if (themeStore.currentTheme === 'biophilic') return 'Biophilic Green';
    if (themeStore.currentTheme === 'digitalgarden') return 'Digital Garden';
    if (themeStore.currentTheme === 'claymorphism') return 'Claymorphism';
    return 'Ready to join?';
  });

  let cardSubtitle = $derived.by(() => {
    if (themeStore.currentTheme === 'memphis') return 'A very playful and non-conformist feel';
    return 'No one else is in the call yet (or join the conversation)';
  });

  // Lobby Inputs
  let inputRoomName = $state('general');
  let inputUserName = $state(meetingStore.userName);
  let previewVideoEl = $state<HTMLVideoElement | null>(null);

  // Side Drawer
  let isParticipantsOpen = $state(false);

  // Initialize lobby preview on mount
  onMount(() => {
    meetingStore.startLobbyPreview();
  });

  onDestroy(() => {
    meetingStore.stopLobbyPreview();
  });

  // Attach lobby preview video track
  $effect(() => {
    const el = previewVideoEl;
    const track = meetingStore.previewVideoTrack;
    if (el && track) {
      track.attach(el);
      return () => {
        try {
          track.detach(el);
        } catch (e) {}
      };
    }
  });

  function handleJoin() {
    if (!inputRoomName.trim() || !inputUserName.trim()) return;
    meetingStore.joinMeeting(inputRoomName, inputUserName);
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      handleJoin();
    }
  }
</script>

<main class="meet-app-root">
  <!-- Bespoke Graphical Decorations Layer -->
  <ThemeDecorations />

  {#if meetingStore.status === 'connected'}
    <!-- ================= IN-MEETING VIEW ================= -->
    <div class="meeting-layout">
      <!-- In-Call Top Floating Bar with Brand & Theme Switcher -->
      <header class="in-call-top-bar">
        <div class="in-call-brand">
          <svg class="brand-icon" viewBox="0 0 24 24" width="20" height="20" fill="var(--theme-accent-primary, #00897b)">
            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
          </svg>
          <span class="brand-text">Google Meet</span>
          <span class="in-call-divider">|</span>
          <span class="in-call-room">{meetingStore.roomName}</span>
        </div>

        <div class="in-call-actions">
          <div class="in-call-status-pill">
            <span class="status-live-dot"></span>
            <span class="status-live-text">Live Encrypted ● 18ms</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <!-- Main Content (Video Grid + Side Panel) -->
      <div class="meeting-main">
        <div class="video-grid-area">
          <VideoGrid />
        </div>

        <!-- Participants Side Drawer -->
        {#if isParticipantsOpen}
          <aside class="side-panel fade-in">
            <div class="panel-header">
              <div class="panel-title">
                <Users size={18} />
                <span>People ({meetingStore.totalParticipants})</span>
              </div>
              <button class="close-btn" onclick={() => (isParticipantsOpen = false)}>✕</button>
            </div>

            <div class="participants-list">
              <!-- Local Participant -->
              <div class="participant-row">
                <div class="avatar-small">
                  {meetingStore.localParticipant.name.slice(0, 2).toUpperCase()}
                </div>
                <div class="participant-info">
                  <span class="name">{meetingStore.localParticipant.name} (You)</span>
                  <span class="role">Host</span>
                </div>
                <div class="participant-icons">
                  {#if !meetingStore.localParticipant.isAudioEnabled}
                    <span class="icon-muted"><MicOff size={16} /></span>
                  {:else}
                    <span class="icon-active"><Mic size={16} /></span>
                  {/if}
                </div>
              </div>

              <!-- Remote Participants -->
              {#each meetingStore.remoteParticipants as p (p.identity)}
                <div class="participant-row">
                  <div class="avatar-small">
                    {p.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div class="participant-info">
                    <span class="name">{p.name}</span>
                  </div>
                  <div class="participant-icons">
                    {#if !p.isAudioEnabled}
                      <span class="icon-muted"><MicOff size={16} /></span>
                    {:else}
                      <span class="icon-active"><Mic size={16} /></span>
                    {/if}
                  </div>
                </div>
              {/each}
            </div>
          </aside>
        {/if}
      </div>

      <!-- Bottom Floating Controls -->
      <Controls
        onToggleParticipants={() => (isParticipantsOpen = !isParticipantsOpen)}
        {isParticipantsOpen}
      />
    </div>
  {:else}
    <!-- ================= LOBBY / PRE-JOIN VIEW ================= -->
    <div class="lobby-container fade-in">
      <!-- Top Google Meet Branding Bar + Top-Right Theme Toggle -->
      <header class="lobby-header">
        <div class="brand">
          <svg class="brand-icon" viewBox="0 0 24 24" width="28" height="28" fill="var(--theme-accent-primary, #00897b)">
            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
          </svg>
          <span class="brand-name">Google Meet</span>
        </div>
        <div class="lobby-header-actions">
          <ThemeToggle />
        </div>
      </header>

      <!-- Center Lobby Body -->
      <div class="lobby-content">
        <!-- Thematic Companion Side Wing Panel -->
        <ThemeSideWing />

        <!-- Center: Device Preview Video Tile -->
        <div class="preview-tile-wrapper">
          <div class="preview-tile">
            <video
              bind:this={previewVideoEl}
              autoplay
              playsinline
              muted
              class="preview-video"
              class:hidden={!meetingStore.isPreviewVideoEnabled || !meetingStore.previewVideoTrack}
            ></video>

            {#if !meetingStore.isPreviewVideoEnabled || !meetingStore.previewVideoTrack}
              <div class="preview-avatar">
                <span>{(inputUserName || 'User').slice(0, 2).toUpperCase()}</span>
                <p class="cam-off-text">Camera is off</p>
              </div>
            {/if}

            <!-- Floating Device Quick Toggles -->
            <div class="preview-controls">
              <button
                class="preview-btn"
                class:muted={!meetingStore.isPreviewAudioEnabled}
                onclick={() => meetingStore.togglePreviewAudio()}
                title="Toggle microphone"
              >
                {#if meetingStore.isPreviewAudioEnabled}
                  <Mic size={20} />
                {:else}
                  <MicOff size={20} />
                {/if}
              </button>

              <button
                class="preview-btn"
                class:muted={!meetingStore.isPreviewVideoEnabled}
                onclick={() => meetingStore.togglePreviewVideo()}
                title="Toggle camera"
              >
                {#if meetingStore.isPreviewVideoEnabled}
                  <Video size={20} />
                {:else}
                  <VideoOff size={20} />
                {/if}
              </button>
            </div>
          </div>

          <!-- Lobby Device Status Indicator -->
          <div class="preview-device-status">
            <div class="device-pill">
              <span class="status-indicator-dot"></span>
              <span>Audio & Video Ready</span>
            </div>
            <span class="quality-badge">HD 720p</span>
          </div>
        </div>

        <!-- Right: Join Details Card -->
        <div class="join-card lobby-card">
          <h1 class="join-title">{cardTitle}</h1>
          <p class="join-subtitle">{cardSubtitle}</p>

          {#if meetingStore.error}
            <div class="error-banner">
              {meetingStore.error}
            </div>
          {/if}

          <div class="form-group">
            <label for="userName">Your name</label>
            <input
              id="userName"
              type="text"
              bind:value={inputUserName}
              placeholder="Enter your name"
              onkeydown={handleKeydown}
            />
          </div>

          <div class="form-group">
            <label for="roomName">Meeting code or room name</label>
            <input
              id="roomName"
              type="text"
              bind:value={inputRoomName}
              placeholder="e.g. general or standup"
              onkeydown={handleKeydown}
            />
          </div>

          <!-- Thematic Contextual Widgets, Badges & Telemetry -->
          <ThemeWidgets view="lobby" />

          <div class="join-actions">
            <button
              class="join-btn btn-join-primary"
              onclick={handleJoin}
              disabled={meetingStore.status === 'connecting'}
            >
              {#if meetingStore.status === 'connecting'}
                <span>Joining...</span>
              {:else}
                <span>Join now</span>
              {/if}
            </button>
          </div>
        </div>
      </div>
    </div>
  {/if}
</main>

<style>
  .meet-app-root {
    width: 100%;
    height: 100%;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    background-color: var(--meet-bg);
    overflow: hidden;
  }

  /* ================= In-Meeting Layout ================= */
  .meeting-layout {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
  }

  .in-call-top-bar {
    position: absolute;
    top: 14px;
    left: 20px;
    right: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    pointer-events: none;
    z-index: 50;
  }

  .in-call-brand,
  .in-call-actions {
    pointer-events: auto;
  }

  .in-call-brand {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    background: var(--theme-card-backdrop, rgba(32, 33, 36, 0.85));
    border: 1px solid var(--theme-border, rgba(255, 255, 255, 0.1));
    border-radius: var(--theme-border-radius, 20px);
    box-shadow: var(--theme-shadow, 0 4px 12px rgba(0, 0, 0, 0.3));
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }

  .in-call-brand .brand-text {
    font-size: 13px;
    font-weight: 600;
    color: var(--theme-text-primary, #ffffff);
    letter-spacing: -0.2px;
  }

  .in-call-divider {
    color: var(--theme-text-secondary, #9aa0a6);
    opacity: 0.6;
    font-size: 12px;
  }

  .in-call-room {
    font-size: 12px;
    font-weight: 500;
    color: var(--theme-text-accent, #8ab4f8);
  }

  .in-call-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .in-call-status-pill {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    background: var(--theme-card-backdrop, rgba(32, 33, 36, 0.85));
    border: 1px solid var(--theme-border, rgba(255, 255, 255, 0.1));
    border-radius: var(--theme-border-radius, 20px);
    box-shadow: var(--theme-shadow, 0 4px 12px rgba(0, 0, 0, 0.3));
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }

  .status-live-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #34a853;
    box-shadow: 0 0 6px #34a853;
  }

  .status-live-text {
    font-size: 11px;
    font-weight: 600;
    color: var(--theme-text-secondary, #9aa0a6);
  }

  .meeting-main {
    flex: 1 1 0;
    display: flex;
    flex-direction: row;
    position: relative;
    overflow: hidden;
    min-height: 0;
  }

  .video-grid-area {
    flex: 1 1 0;
    height: 100%;
    min-width: 0;
    position: relative;
  }

  .side-panel {
    width: 340px;
    height: 100%;
    background-color: var(--meet-surface);
    border-left: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    z-index: 10;
  }

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 20px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .panel-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    font-weight: 500;
  }

  .close-btn {
    color: var(--meet-text-secondary);
    font-size: 18px;
    padding: 4px;
  }

  .participants-list {
    flex: 1;
    overflow-y: auto;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .participant-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 12px;
    border-radius: var(--radius-sm);
    background-color: rgba(255, 255, 255, 0.03);
  }

  .avatar-small {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: var(--meet-blue-dark);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 13px;
  }

  .participant-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .participant-info .name {
    font-size: 13px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .participant-info .role {
    font-size: 11px;
    color: var(--meet-text-muted);
  }

  .icon-muted {
    color: var(--meet-red);
  }

  .icon-active {
    color: var(--meet-green);
  }

  /* ================= Lobby / Pre-Join View ================= */
  .lobby-container {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 24px;
    box-sizing: border-box;
    overflow-y: auto;
  }

  .lobby-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 32px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .brand-name {
    font-size: 20px;
    font-weight: 600;
    color: var(--meet-text-primary);
    letter-spacing: -0.2px;
  }

  .lobby-content {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 32px;
    max-width: 1600px;
    margin: 0 auto;
    width: 100%;
    padding: 0 20px;
    box-sizing: border-box;
    position: relative;
    z-index: 10;
  }

  .preview-tile-wrapper {
    flex: 1.4;
    max-width: 720px;
    min-width: 320px;
    width: 100%;
  }

  .preview-tile {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    background-color: var(--meet-surface-tile);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow-lg);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .preview-video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scaleX(-1);
  }

  .preview-video.hidden {
    display: none;
  }

  .preview-avatar {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .preview-avatar span {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    background-color: var(--meet-blue-dark);
    font-size: 32px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  }

  .cam-off-text {
    font-size: 13px;
    color: var(--meet-text-secondary);
  }

  .preview-controls {
    position: absolute;
    bottom: 16px;
    display: flex;
    gap: 12px;
    z-index: 2;
  }

  .preview-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background-color: rgba(32, 33, 36, 0.85);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: var(--meet-text-primary);
    box-shadow: var(--shadow-sm);
  }

  .preview-btn:hover {
    background-color: rgba(60, 64, 67, 0.95);
  }

  .preview-btn.muted {
    background-color: var(--meet-red);
    color: #fff;
  }

  .preview-device-status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 12px;
    padding: 0 4px;
  }

  .device-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 500;
    color: var(--theme-text-secondary, #9aa0a6);
  }

  .status-indicator-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #34a853;
    box-shadow: 0 0 8px #34a853;
  }

  .quality-badge {
    font-size: 10px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 6px;
    background: var(--theme-bg-surface-elevated, rgba(255, 255, 255, 0.08));
    color: var(--theme-text-secondary, #9aa0a6);
    border: 1px solid var(--theme-border, transparent);
    letter-spacing: 0.5px;
  }

  /* Join Card */
  .join-card {
    flex: 1;
    max-width: 440px;
    min-width: 320px;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 28px;
    border-radius: var(--theme-border-radius, 16px);
    transition: all 0.25s ease;
  }

  .join-title {
    font-size: 28px;
    font-weight: 500;
    color: var(--meet-text-primary);
  }

  .join-subtitle {
    font-size: 14px;
    color: var(--meet-text-secondary);
    margin-top: -12px;
  }

  .error-banner {
    background-color: rgba(234, 67, 53, 0.15);
    border: 1px solid var(--meet-red);
    color: #f28b82;
    padding: 10px 14px;
    border-radius: var(--radius-sm);
    font-size: 13px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .form-group label {
    font-size: 12px;
    font-weight: 500;
    color: var(--meet-text-secondary);
  }

  .join-btn {
    width: 100%;
    padding: 14px;
    background-color: var(--meet-blue);
    color: #202124;
    font-size: 15px;
    font-weight: 600;
    border-radius: var(--radius-full);
    margin-top: 8px;
    box-shadow: var(--shadow-md);
  }

  .join-btn:hover:not(:disabled) {
    background-color: var(--meet-blue-hover);
  }

  .join-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media (max-width: 900px) {
    .lobby-content {
      flex-direction: column;
      gap: 28px;
    }
    .preview-tile-wrapper,
    .join-card {
      max-width: 100%;
    }
    .side-panel {
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: 100%;
      max-width: 320px;
    }
  }
</style>
