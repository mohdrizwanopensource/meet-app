<script lang="ts">
  import { themeStore } from '../stores/theme.svelte';
  import { meetingStore } from '../stores/meeting.svelte';

  // Ambient soundscape simulation for Biophilic / Digital Garden
  let activeAmbient = $state<'rain' | 'birds' | 'waves' | 'off'>('rain');
  let audioBars = $state([35, 60, 85, 40, 95, 75, 50, 65, 80, 45, 90, 60]);

  $effect(() => {
    const interval = setInterval(() => {
      audioBars = audioBars.map(() => Math.floor(20 + Math.random() * 75));
    }, 300);
    return () => clearInterval(interval);
  });
</script>

<aside class="theme-side-wing fade-in">
  {#if themeStore.currentTheme === 'gamerrgb'}
    <!-- GAMER RGB: Battlestation Streamer & Hardware HUD -->
    <div class="wing-card gamer-wing">
      <div class="wing-header">
        <span class="wing-badge-neon">HARDWARE TELEMETRY</span>
        <span class="pulse-dot"></span>
      </div>

      <div class="hud-monitor-box">
        <div class="hud-monitor-title">AUDIO SPECTRUM (48kHz)</div>
        <div class="spectrum-visualizer">
          {#each audioBars as bar}
            <div class="spectrum-bar" style="height: {bar}%;"></div>
          {/each}
        </div>
      </div>

      <div class="gamer-telemetry-list">
        <div class="telem-item">
          <span class="t-label">SERVER REGION</span>
          <span class="t-val">US-EAST (VA)</span>
        </div>
        <div class="telem-item">
          <span class="t-label">CODEC</span>
          <span class="t-val">AV1 / OPUS</span>
        </div>
        <div class="telem-item">
          <span class="t-label">PACKET LOSS</span>
          <span class="t-val text-green">0.00%</span>
        </div>
        <div class="telem-item">
          <span class="t-label">ENCRYPTION</span>
          <span class="t-val text-cyan">AES-GCM-256</span>
        </div>
      </div>

      <div class="gamer-shortcuts-box">
        <span class="shortcuts-title">PRO SHORTCUTS</span>
        <div class="shortcut-tags">
          <span class="key-pill"><kbd>M</kbd> Mute</span>
          <span class="key-pill"><kbd>V</kbd> Camera</span>
          <span class="key-pill"><kbd>Space</kbd> Push-Talk</span>
        </div>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'biophilic'}
    <!-- BIOPHILIC GREEN: Botanical Sanctuary & Natural Soundscapes -->
    <div class="wing-card biophilic-wing">
      <div class="wing-header">
        <span class="wing-badge-gold">🌿 SANCTUARY SOUNDSCAPE</span>
      </div>
      <p class="wing-desc">Calibrate acoustic focus with natural ambient frequencies.</p>

      <div class="soundscape-selector">
        <button
          class="sound-btn"
          class:active={activeAmbient === 'rain'}
          onclick={() => (activeAmbient = 'rain')}
        >
          <span>🌧️ Warm Rain</span>
          <span class="sound-hz">-24dB</span>
        </button>

        <button
          class="sound-btn"
          class:active={activeAmbient === 'birds'}
          onclick={() => (activeAmbient = 'birds')}
        >
          <span>🌲 Forest Canopy</span>
          <span class="sound-hz">-28dB</span>
        </button>

        <button
          class="sound-btn"
          class:active={activeAmbient === 'waves'}
          onclick={() => (activeAmbient = 'waves')}
        >
          <span>🌊 Zen Brook</span>
          <span class="sound-hz">-26dB</span>
        </button>
      </div>

      <div class="bio-flora-card">
        <div class="flora-title">Active Foliage Filter</div>
        <div class="flora-stats">
          <span>Monstera Deliciosa</span>
          <span class="flora-purity">99.4% Clarity</span>
        </div>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'claymorphism'}
    <!-- CLAYMORPHISM: 3D Soft Cloud Hub & Pill Moodboard -->
    <div class="wing-card clay-wing">
      <div class="clay-wing-header">
        <div class="cloud-avatar-3d">☁️</div>
        <div>
          <div class="clay-wing-title">Puffy Audio Room</div>
          <div class="clay-wing-sub">Soft interactive bubble space</div>
        </div>
      </div>

      <div class="clay-room-pills">
        <div class="c-pill pill-blue">
          <span>🎤 Studio Microphone</span>
          <span class="pill-badge">Connected</span>
        </div>
        <div class="c-pill pill-coral">
          <span>📹 FaceTime HD Camera</span>
          <span class="pill-badge">Online</span>
        </div>
        <div class="c-pill pill-yellow">
          <span>🎧 Spatial Headphones</span>
          <span class="pill-badge">Stereo</span>
        </div>
      </div>

      <div class="clay-mood-box">
        <span class="mood-label">Meeting Mood</span>
        <div class="mood-emojis">
          <span class="mood-bubble active">✨ Inspired</span>
          <span class="mood-bubble">☕ Calm</span>
          <span class="mood-bubble">🚀 Energetic</span>
        </div>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'memphis'}
    <!-- MEMPHIS GROUP 80s: Retro Boombox & Funky Sticker Deck -->
    <div class="wing-card memphis-wing">
      <div class="memphis-tape-label">MIXTAPE VOL. 1984</div>
      <div class="memphis-tape-graphic">
        <div class="tape-reel reel-left"></div>
        <div class="tape-center-window">PLAYING: STEREO</div>
        <div class="tape-reel reel-right"></div>
      </div>

      <div class="memphis-stickers-grid">
        <div class="m-sticker st-1">⚡ RADICAL!</div>
        <div class="m-sticker st-2">★ 100% COOL</div>
        <div class="m-sticker st-3">▲ GEO VIBE</div>
        <div class="m-sticker st-4">● POSTMODERN</div>
      </div>

      <div class="memphis-note-box">
        <span>"Creativity is allowing yourself to make mistakes. Art is knowing which ones to keep."</span>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'retrofuturism'}
    <!-- RETRO-FUTURISM: Vintage Rackmount Instrument Console -->
    <div class="wing-card retro-wing">
      <div class="retro-rack-header">
        <span>RACK UNIT 04 // AUDIO-INTERFACE</span>
        <span class="power-led">● PWR</span>
      </div>

      <div class="oscilloscope-box">
        <div class="scope-grid"></div>
        <div class="scope-wave"></div>
        <span class="scope-text">OSCILLOSCOPE: 1.2 kHz TONE</span>
      </div>

      <div class="retro-sliders-grid">
        <div class="slider-channel">
          <span class="ch-name">MIC GAIN</span>
          <div class="ch-track"><div class="ch-thumb" style="bottom: 70%;"></div></div>
          <span class="ch-val">+4dB</span>
        </div>
        <div class="slider-channel">
          <span class="ch-name">MONITOR</span>
          <div class="ch-track"><div class="ch-thumb" style="bottom: 50%;"></div></div>
          <span class="ch-val">0dB</span>
        </div>
        <div class="slider-channel">
          <span class="ch-name">MASTER</span>
          <div class="ch-track"><div class="ch-thumb" style="bottom: 85%;"></div></div>
          <span class="ch-val">+8dB</span>
        </div>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'digitalgarden'}
    <!-- DIGITAL GARDEN: Botanical Atlas & Quiet Meditation -->
    <div class="wing-card digitalgarden-wing">
      <div class="wing-header">
        <span class="dg-leaf-tag">🌿 BOTANICAL ATLAS</span>
      </div>
      <p class="dg-wing-sub">Cultivating thoughtful conversation in natural silence.</p>

      <div class="dg-garden-bed">
        <div class="garden-plant-item">
          <span class="plant-icon">🌱</span>
          <div>
            <div class="plant-name">Sage Whisper</div>
            <div class="plant-status">Acoustic Clarity: Prime</div>
          </div>
        </div>

        <div class="garden-plant-item">
          <span class="plant-icon">🌸</span>
          <div>
            <div class="plant-name">Lotus Reflection</div>
            <div class="plant-status">Noise Cancellation: High</div>
          </div>
        </div>
      </div>

      <div class="dg-meditation-box">
        <span>Daily Intention: "Speak with clarity, listen with calm."</span>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'nordic'}
    <!-- NORDIC MINIMALISM: Clean Hygge Agenda & RSVP Overview -->
    <div class="wing-card nordic-wing">
      <div class="nordic-wing-title">Meeting Briefing</div>
      <div class="nordic-topic">Design Architecture Review</div>

      <div class="nordic-agenda-list">
        <div class="agenda-row done">
          <span class="check-box">✓</span>
          <span>Camera & Lighting Check</span>
        </div>
        <div class="agenda-row current">
          <span class="bullet-box">●</span>
          <span>Lobby Admittance & Sound</span>
        </div>
        <div class="agenda-row">
          <span class="empty-box">○</span>
          <span>Component Walkthrough</span>
        </div>
        <div class="agenda-row">
          <span class="empty-box">○</span>
          <span>Next Milestones</span>
        </div>
      </div>

      <div class="nordic-attendees">
        <span class="att-title">EXPECTED ATTENDEES (4)</span>
        <div class="att-chips">
          <span class="att-pill">Alice M.</span>
          <span class="att-pill">David R.</span>
          <span class="att-pill">Elena P.</span>
          <span class="att-pill">You</span>
        </div>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'brutalist'}
    <!-- BRUTALIST CONCRETE: Architectural Blueprint Specifications -->
    <div class="wing-card brutalist-wing">
      <div class="brutalist-stamp-header">[SECTION: ARCHITECTURAL LOG]</div>
      <div class="spec-table">
        <div class="spec-row">
          <span class="spec-k">PROJECT:</span>
          <span class="spec-v">GOOGLE-MEET-CORE</span>
        </div>
        <div class="spec-row">
          <span class="spec-k">FRAMEWORK:</span>
          <span class="spec-v">SVELTE 5 / RUST</span>
        </div>
        <div class="spec-row">
          <span class="spec-k">TOPOLOGY:</span>
          <span class="spec-v">SFU LIVEKIT UDP</span>
        </div>
        <div class="spec-row">
          <span class="spec-k">ELEVATION:</span>
          <span class="spec-v">GROUND LEVEL [0.00]</span>
        </div>
      </div>

      <div class="brutalist-ruler">
        <span>|...|...|...|...|...|...|...|</span>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'vaporwave'}
    <!-- VAPORWAVE: Cyber Deck & Retro Synth Cassette -->
    <div class="wing-card vaporwave-wing">
      <div class="vw-wing-title">NEON MATRIX TERMINAL</div>
      <div class="vw-deck-stats">
        <div class="vw-d-row">
          <span>CITY GRID</span>
          <span>TOKYO 2084</span>
        </div>
        <div class="vw-d-row">
          <span>SYNTH MODE</span>
          <span>ANALOG POLYSYNTH</span>
        </div>
        <div class="vw-d-row">
          <span>SIGNAL GAIN</span>
          <span>OPTIMAL (+3dB)</span>
        </div>
      </div>

      <div class="vw-retro-visual">
        <div class="wireframe-sun-mini"></div>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'bauhaus'}
    <!-- BAUHAUS: Asymmetric De Stijl Color Panels -->
    <div class="wing-card bauhaus-wing">
      <div class="bauhaus-wing-header">DE STIJL COMPOSITION</div>
      <div class="mondrian-grid-preview">
        <div class="m-box box-red"></div>
        <div class="m-box box-white1"></div>
        <div class="m-box box-blue"></div>
        <div class="m-box box-yellow"></div>
        <div class="m-box box-white2"></div>
      </div>
      <div class="bauhaus-quote">
        "Art should not be separate from architecture and everyday utility."
      </div>
    </div>

  {:else}
    <!-- DEFAULT / UKIYO-E / CLASSIC WING: Meeting Information & System Health -->
    <div class="wing-card default-wing">
      <div class="default-wing-title">Meeting Overview</div>
      <div class="default-meta-row">
        <span class="d-label">Meeting Name</span>
        <span class="d-val">{meetingStore.roomName}</span>
      </div>
      <div class="default-meta-row">
        <span class="d-label">Security</span>
        <span class="d-val text-green">E2E Encrypted</span>
      </div>
      <div class="default-meta-row">
        <span class="d-label">Video Server</span>
        <span class="d-val">LiveKit SFU</span>
      </div>

      <div class="default-tips">
        <span class="tips-title">💡 Quick Tip</span>
        <p class="tips-text">You can change your aesthetic theme at any time from the top right button.</p>
      </div>
    </div>
  {/if}
</aside>

<style>
  .theme-side-wing {
    width: 320px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    z-index: 10;
  }

  .wing-card {
    width: 100%;
    padding: 24px;
    border-radius: var(--theme-border-radius, 18px);
    background: var(--theme-card-backdrop, rgba(45, 46, 48, 0.85));
    border: 1px solid var(--theme-border, rgba(255, 255, 255, 0.1));
    box-shadow: var(--theme-shadow, 0 8px 32px rgba(0, 0, 0, 0.3));
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 16px;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: all 0.25s ease;
  }

  /* ================= Gamer Wing ================= */
  .gamer-wing {
    background: rgba(15, 17, 24, 0.95) !important;
    border: 1.5px solid #00ff88 !important;
    box-shadow: 0 0 24px rgba(0, 255, 136, 0.25) !important;
  }

  .wing-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .wing-badge-neon {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.5px;
    color: #00ff88;
  }

  .pulse-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #00ff88;
    box-shadow: 0 0 10px #00ff88;
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.8); }
  }

  .hud-monitor-box {
    background: #0b0c10;
    padding: 12px;
    border-radius: 8px;
    border: 1px solid rgba(0, 255, 136, 0.2);
  }

  .hud-monitor-title {
    font-size: 9px;
    font-weight: 700;
    color: #8899a6;
    letter-spacing: 1px;
    margin-bottom: 8px;
  }

  .spectrum-visualizer {
    display: flex;
    align-items: flex-end;
    gap: 3px;
    height: 42px;
  }

  .spectrum-bar {
    flex: 1;
    background: linear-gradient(180deg, #00ff88, #00f0ff);
    border-radius: 2px 2px 0 0;
    transition: height 0.2s ease;
  }

  .gamer-telemetry-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .telem-item {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    padding-bottom: 4px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }
  .t-label { color: #8899a6; }
  .t-val { font-weight: 700; color: #fff; }
  .text-green { color: #00ff88 !important; }
  .text-cyan { color: #00f0ff !important; }

  .gamer-shortcuts-box {
    background: #0b0c10;
    padding: 10px 12px;
    border-radius: 8px;
  }

  .shortcuts-title {
    font-size: 10px;
    font-weight: 700;
    color: #8899a6;
    display: block;
    margin-bottom: 6px;
  }

  .shortcut-tags {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }

  .key-pill {
    font-size: 10px;
    color: #e6f1ff;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .key-pill kbd {
    background: #1e2538;
    color: #00ff88;
    padding: 2px 6px;
    border-radius: 4px;
    font-weight: 700;
    font-family: monospace;
    border: 1px solid rgba(0, 255, 136, 0.4);
  }

  /* ================= Biophilic Wing ================= */
  .biophilic-wing {
    background: rgba(27, 46, 32, 0.95) !important;
    border: 1.5px solid rgba(197, 160, 89, 0.4) !important;
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6) !important;
  }

  .wing-badge-gold {
    font-size: 12px;
    font-weight: 700;
    color: #c5a059;
    letter-spacing: 0.5px;
  }

  .wing-desc {
    font-size: 12px;
    color: #a3b8a8;
    line-height: 1.4;
    margin: 0;
  }

  .soundscape-selector {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .sound-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    background: rgba(20, 34, 23, 0.7);
    border: 1px solid rgba(197, 160, 89, 0.25);
    border-radius: 12px;
    color: #f4efe6;
    font-size: 12px;
    font-weight: 500;
    transition: all 0.2s ease;
  }

  .sound-btn:hover,
  .sound-btn.active {
    background: rgba(197, 160, 89, 0.2);
    border-color: #c5a059;
    color: #fdfaf4;
  }

  .sound-hz {
    font-size: 10px;
    color: #c5a059;
  }

  .bio-flora-card {
    background: rgba(20, 34, 23, 0.8);
    padding: 10px 12px;
    border-radius: 12px;
    border-left: 3px solid #c5a059;
  }

  .flora-title {
    font-size: 10px;
    color: #a3b8a8;
    text-transform: uppercase;
    margin-bottom: 2px;
  }

  .flora-stats {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    font-weight: 600;
    color: #f4efe6;
  }

  .flora-purity {
    color: #c5a059;
  }

  /* ================= Claymorphism Wing ================= */
  .clay-wing {
    background: #f7faff !important;
    border: none !important;
    border-radius: 36px !important;
    box-shadow: 
      16px 22px 42px rgba(160, 185, 218, 0.45), 
      -14px -14px 30px #ffffff,
      inset 3px 3px 6px #ffffff,
      inset -3px -3px 6px rgba(160, 185, 218, 0.2) !important;
  }

  .clay-wing-header {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .cloud-avatar-3d {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: linear-gradient(135deg, #bae6fd, #7dd3fc);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    box-shadow: 4px 6px 14px rgba(125, 211, 252, 0.5), inset 2px 2px 4px #ffffff;
  }

  .clay-wing-title {
    font-size: 14px;
    font-weight: 700;
    color: #3d4a5d;
  }

  .clay-wing-sub {
    font-size: 11px;
    color: #7a8a9e;
  }

  .clay-room-pills {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .c-pill {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    box-shadow: 4px 6px 14px rgba(160, 185, 218, 0.3), inset 1px 1px 2px #fff;
  }
  .pill-blue { background: #e0f2fe; color: #0369a1; }
  .pill-coral { background: #fee2e2; color: #b91c1c; }
  .pill-yellow { background: #fef9c3; color: #854d0e; }

  .pill-badge {
    font-size: 10px;
    background: rgba(255, 255, 255, 0.7);
    padding: 2px 8px;
    border-radius: 10px;
  }

  .clay-mood-box {
    margin-top: 4px;
  }

  .mood-label {
    font-size: 11px;
    font-weight: 600;
    color: #7a8a9e;
    display: block;
    margin-bottom: 8px;
  }

  .mood-emojis {
    display: flex;
    gap: 8px;
  }

  .mood-bubble {
    font-size: 11px;
    font-weight: 600;
    padding: 6px 12px;
    border-radius: 20px;
    background: #e8f0fa;
    color: #3d4a5d;
    box-shadow: 3px 4px 10px rgba(160, 185, 218, 0.35);
    cursor: pointer;
  }
  .mood-bubble.active {
    background: #74abf7;
    color: #fff;
    box-shadow: 4px 6px 14px rgba(116, 171, 247, 0.45);
  }

  /* ================= Memphis Wing ================= */
  .memphis-wing {
    background: #ffffff !important;
    border: 3.5px solid #111111 !important;
    box-shadow: 10px 10px 0px #111111 !important;
    border-radius: 4px !important;
  }

  .memphis-tape-label {
    font-size: 13px;
    font-weight: 900;
    background: #fff152;
    padding: 4px 10px;
    border: 2px solid #111;
    border-radius: 4px;
    text-align: center;
    color: #111;
  }

  .memphis-tape-graphic {
    background: #d5effc;
    border: 3px solid #111;
    border-radius: 12px;
    padding: 14px 10px;
    display: flex;
    align-items: center;
    justify-content: space-around;
  }

  .tape-reel {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 3px solid #111;
    background: #fff;
    box-shadow: inset 0 0 0 6px #74e4c2;
  }

  .tape-center-window {
    font-size: 9px;
    font-weight: 800;
    color: #111;
  }

  .memphis-stickers-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .m-sticker {
    padding: 6px 8px;
    font-size: 11px;
    font-weight: 800;
    border: 2px solid #111;
    border-radius: 8px;
    text-align: center;
    box-shadow: 3px 3px 0 #111;
    color: #111;
  }
  .st-1 { background: #ffaec1; transform: rotate(-2deg); }
  .st-2 { background: #74e4c2; transform: rotate(3deg); }
  .st-3 { background: #fff152; transform: rotate(-1deg); }
  .st-4 { background: #c4a8ea; transform: rotate(2deg); }

  .memphis-note-box {
    font-size: 11px;
    font-weight: 600;
    font-style: italic;
    color: #333;
    line-height: 1.4;
    border-left: 3px solid #111;
    padding-left: 8px;
  }

  /* ================= Retro-Futurism Wing ================= */
  .retro-wing {
    background: #242930 !important;
    border: 2px solid #3c4450 !important;
    border-radius: 16px !important;
    font-family: 'JetBrains Mono', monospace;
  }

  .retro-rack-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 700;
    color: #ffaa00;
  }

  .power-led {
    color: #39ff14;
    font-weight: 700;
  }

  .oscilloscope-box {
    height: 70px;
    background: #0d1117;
    border: 1.5px solid #3c4450;
    border-radius: 8px;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .scope-grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(rgba(57, 255, 20, 0.15) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(57, 255, 20, 0.15) 1px, transparent 1px);
    background-size: 14px 14px;
  }

  .scope-wave {
    position: absolute;
    width: 100%;
    height: 2px;
    background: #39ff14;
    box-shadow: 0 0 8px #39ff14;
    animation: wavePulse 2s infinite ease-in-out;
  }

  @keyframes wavePulse {
    0%, 100% { transform: scaleY(1); }
    50% { transform: scaleY(6); }
  }

  .scope-text {
    position: absolute;
    bottom: 4px;
    left: 8px;
    font-size: 8px;
    color: #39ff14;
    opacity: 0.8;
  }

  .retro-sliders-grid {
    display: flex;
    justify-content: space-around;
    padding: 8px 0;
  }

  .slider-channel {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }

  .ch-name {
    font-size: 9px;
    color: #9aa0a6;
  }

  .ch-track {
    width: 8px;
    height: 70px;
    background: #111;
    border-radius: 4px;
    position: relative;
    border: 1px solid #3c4450;
  }

  .ch-thumb {
    position: absolute;
    left: -4px;
    width: 16px;
    height: 10px;
    background: #ffaa00;
    border-radius: 2px;
    box-shadow: 0 0 6px #ffaa00;
  }

  .ch-val {
    font-size: 9px;
    color: #ffaa00;
    font-weight: 700;
  }

  /* ================= Nordic Wing ================= */
  .nordic-wing {
    background: #ffffff !important;
    border: 1px solid #e2e8f0 !important;
    border-radius: 24px !important;
  }

  .nordic-wing-title {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #64748b;
    font-weight: 600;
  }

  .nordic-topic {
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
    margin-top: -6px;
  }

  .nordic-agenda-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .agenda-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #64748b;
  }
  .agenda-row.done { color: #10b981; }
  .agenda-row.current { color: #3b82f6; font-weight: 600; }

  .att-title {
    font-size: 10px;
    font-weight: 700;
    color: #94a3b8;
    display: block;
    margin-bottom: 6px;
  }

  .att-chips {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }

  .att-pill {
    font-size: 11px;
    padding: 3px 8px;
    background: #f1f5f9;
    border-radius: 12px;
    color: #334155;
  }

  /* ================= Default Wing ================= */
  .default-wing {
    background: var(--theme-bg-surface) !important;
  }

  .default-wing-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--theme-text-primary);
  }

  .default-meta-row {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--theme-border);
  }
  .d-label { color: var(--theme-text-secondary); }
  .d-val { font-weight: 500; color: var(--theme-text-primary); }

  .default-tips {
    background: var(--theme-bg-surface-elevated);
    padding: 12px;
    border-radius: 10px;
  }

  .tips-title {
    font-size: 11px;
    font-weight: 600;
    color: var(--theme-text-accent);
    display: block;
    margin-bottom: 4px;
  }

  .tips-text {
    font-size: 12px;
    color: var(--theme-text-secondary);
    line-height: 1.4;
    margin: 0;
  }

  @media (max-width: 1100px) {
    .theme-side-wing {
      display: none;
    }
  }
</style>
