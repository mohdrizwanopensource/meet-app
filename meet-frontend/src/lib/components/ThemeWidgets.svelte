<script lang="ts">
  import { themeStore } from '../stores/theme.svelte';
  import { meetingStore } from '../stores/meeting.svelte';

  let { view = 'lobby' } = $props<{
    view?: 'lobby' | 'call';
  }>();

  // Simulated live audio level for visual richness
  let audioLevel = $state(42);
  $effect(() => {
    const interval = setInterval(() => {
      // Gentle fluctuation to simulate ambient mic detection
      audioLevel = Math.floor(25 + Math.random() * 45);
    }, 400);
    return () => clearInterval(interval);
  });
</script>

<div class="theme-widgets-wrapper {view}-mode">
  {#if themeStore.currentTheme === 'memphis'}
    <!-- MEMPHIS 80s: Playful stickers, cassette badges, and funky controls -->
    <div class="widget-card memphis-widget fade-in">
      <div class="widget-header-badge">⚡ 80S POSTMODERN RADICAL</div>
      <div class="memphis-chips-row">
        <span class="m-chip m-chip-yellow">★ FUNKY STEREO</span>
        <span class="m-chip m-chip-teal">● TAPE 1984</span>
        <span class="m-chip m-chip-pink">▲ HI-FI SOUND</span>
      </div>
      <div class="memphis-status-box">
        <span class="status-label">AUDIO LEVEL:</span>
        <div class="m-meter-bar">
          <div class="m-meter-fill" style="width: {audioLevel}%;"></div>
        </div>
        <span class="status-val">{audioLevel}%</span>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'claymorphism'}
    <!-- CLAYMORPHISM: 3D Puffy Cloud tags, soft participant pills & cute status -->
    <div class="widget-card clay-widget fade-in">
      <div class="clay-cloud-pill">
        <span class="cloud-icon">☁️</span>
        <span class="cloud-title">Claymorphism 3D Space</span>
      </div>
      <div class="clay-tags-row">
        <span class="clay-tag tag-blue">Puffy Sound</span>
        <span class="clay-tag tag-pink">3D Avatars</span>
        <span class="clay-tag tag-yellow">Super-Soft</span>
      </div>
      <div class="clay-participants-preview">
        <div class="preview-avatars">
          <span class="c-avatar av-1" title="Alex M.">AM</span>
          <span class="c-avatar av-2" title="Sarah K.">SK</span>
          <span class="c-avatar av-3" title="David L.">DL</span>
        </div>
        <span class="preview-text">3 people ready in room</span>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'biophilic'}
    <!-- BIOPHILIC GREEN: Natural sanctuary acoustics, ambient dB, botanical notes -->
    <div class="widget-card biophilic-widget fade-in">
      <div class="bio-header-gold">
        <span class="bio-leaf-icon">🌿</span>
        <span class="bio-title">Biophilic Acoustics Active</span>
      </div>
      <div class="bio-metrics-grid">
        <div class="bio-metric">
          <span class="bio-label">Natural EQ</span>
          <span class="bio-val">Rainforest -24dB</span>
        </div>
        <div class="bio-metric">
          <span class="bio-label">Airflow Sim</span>
          <span class="bio-val">Gentle Breeze</span>
        </div>
      </div>
      <div class="bio-agenda-pill">
        <span class="dot-gold">●</span>
        <span>Agenda: Weekly Growth & Botany Sync</span>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'digitalgarden'}
    <!-- DIGITAL GARDEN: Celestial coordinates, flora seed count & calm vibes -->
    <div class="widget-card digitalgarden-widget fade-in">
      <div class="dg-header">
        <span class="dg-flower-icon">🌸</span>
        <span class="dg-title">Digital Garden Sanctuary</span>
      </div>
      <div class="dg-details">
        <div class="dg-stat">
          <span class="stat-num">21°C</span>
          <span class="stat-lbl">Sage Climate</span>
        </div>
        <div class="dg-stat">
          <span class="stat-num">4 Seeds</span>
          <span class="stat-lbl">Sprouting</span>
        </div>
        <div class="dg-stat">
          <span class="stat-num">Constellation</span>
          <span class="stat-lbl">Lyra 10:30</span>
        </div>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'retrofuturism'}
    <!-- RETRO-FUTURISM: Analog mechanical dials, VU level meter, CRT telemetry -->
    <div class="widget-card retro-widget fade-in">
      <div class="retro-tape-counter">
        <span class="retro-lbl">TAPE COUNTER:</span>
        <span class="counter-display">0 4 2</span>
        <span class="status-lamp">● REC</span>
      </div>
      <div class="retro-vu-meter">
        <span class="vu-label">VU AUDIO LEVEL</span>
        <div class="vu-led-strip">
          {#each [10, 20, 30, 40, 50, 60, 70, 80, 90, 100] as mark}
            <span
              class="vu-led"
              class:on={audioLevel >= mark}
              class:red={mark >= 80}
              class:amber={mark >= 60 && mark < 80}
            ></span>
          {/each}
        </div>
      </div>
      <div class="retro-readout">FREQ: 104.2 MHz | GAIN: +6dB | SYNC: LOCKED</div>
    </div>

  {:else if themeStore.currentTheme === 'vaporwave'}
    <!-- VAPORWAVE SUNSET: Cyber audio visualizer, digital clock & synth telemetry -->
    <div class="widget-card vaporwave-widget fade-in">
      <div class="vw-top-info">
        <span class="vw-synth-badge">OUTRUN 1986</span>
        <span class="vw-time">08:42 PM CST</span>
      </div>
      <div class="vw-equalizer">
        {#each [35, 65, 80, 45, 95, 70, 40, 60, 85, 50] as ht}
          <div class="vw-eq-bar" style="height: {Math.max(10, (audioLevel / 50) * ht)}%;"></div>
        {/each}
      </div>
      <div class="vw-hud-info">CHROMA GRID: ACTIVE // STEREO SYNTH</div>
    </div>

  {:else if themeStore.currentTheme === 'gamerrgb'}
    <!-- GAMER RGB: Battlestation eSports HUD stats, FPS, Ping & RGB Sync -->
    <div class="widget-card gamer-widget fade-in">
      <div class="gamer-hud-header">
        <span class="hud-tag">ESPORTS HUD</span>
        <span class="hud-live">● LIVE 144Hz</span>
      </div>
      <div class="gamer-stats-row">
        <div class="g-stat">
          <span class="g-lbl">PING</span>
          <span class="g-val">14ms</span>
        </div>
        <div class="g-stat">
          <span class="g-lbl">FPS</span>
          <span class="g-val">144</span>
        </div>
        <div class="g-stat">
          <span class="g-lbl">BITRATE</span>
          <span class="g-val">4.8M</span>
        </div>
        <div class="g-stat">
          <span class="g-lbl">AUDIO</span>
          <span class="g-val">48kHz</span>
        </div>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'nordic'}
    <!-- NORDIC MINIMALISM: Scandinavian hygge meeting agenda & serene stats -->
    <div class="widget-card nordic-widget fade-in">
      <div class="nordic-header">
        <span class="nordic-dot"></span>
        <span class="nordic-title">Morning Design Standup</span>
      </div>
      <div class="nordic-meta">
        <span>Scheduled 45 min</span>
        <span>•</span>
        <span>Calendar Connected</span>
        <span>•</span>
        <span>Encrypted</span>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'brutalist'}
    <!-- BRUTALIST CONCRETE: Architectural drafting stamps, grid coordinates -->
    <div class="widget-card brutalist-widget fade-in">
      <div class="drafting-stamp">[SPEC: RAW_CONCRETE // DRAFT-04]</div>
      <div class="drafting-coords">
        <span>GRID: 45.2° N</span>
        <span>SCALE 1:50</span>
        <span>REV: A.02</span>
      </div>
      <div class="drafting-bar">
        <div class="drafting-fill" style="width: {audioLevel}%;"></div>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'bauhaus'}
    <!-- BAUHAUS: Asymmetric primary color chips & design manifesto -->
    <div class="widget-card bauhaus-widget fade-in">
      <div class="bauhaus-header-chip">FORM FOLLOWS FUNCTION</div>
      <div class="bauhaus-blocks-row">
        <span class="b-chip b-red">DE STIJL</span>
        <span class="b-chip b-blue">MODULOR</span>
        <span class="b-chip b-yellow">GRID</span>
      </div>
    </div>

  {:else if themeStore.currentTheme === 'ukiyoe'}
    <!-- UKIYO-E: Japanese woodblock traditional haiku & tea ceremony theme -->
    <div class="widget-card ukiyoe-widget fade-in">
      <div class="ukiyoe-poem">
        <span class="kanji-line">一期一会</span>
        <span class="trans-line">"Treasure Every Encounter"</span>
      </div>
      <div class="ukiyoe-sub">波の音・静寂な集い (Sound of Waves & Serene Gathering)</div>
    </div>
  {/if}
</div>

<style>
  .theme-widgets-wrapper {
    width: 100%;
    margin-top: 16px;
    z-index: 10;
  }

  .widget-card {
    width: 100%;
    box-sizing: border-box;
    padding: 14px 18px;
    border-radius: var(--theme-border-radius, 14px);
    background: var(--theme-card-backdrop, rgba(45, 46, 48, 0.85));
    border: 1px solid var(--theme-border, rgba(255, 255, 255, 0.1));
    box-shadow: var(--theme-shadow, 0 4px 16px rgba(0, 0, 0, 0.2));
  }

  /* ================= Memphis Widget ================= */
  .memphis-widget {
    background: #ffffff !important;
    border: 3px solid #111111 !important;
    box-shadow: 6px 6px 0px #111111 !important;
    border-radius: 4px !important;
  }

  .widget-header-badge {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    color: #111111;
    margin-bottom: 8px;
  }

  .memphis-chips-row {
    display: flex;
    gap: 8px;
    margin-bottom: 10px;
    flex-wrap: wrap;
  }

  .m-chip {
    font-size: 10px;
    font-weight: 800;
    padding: 3px 8px;
    border: 2px solid #111111;
    border-radius: 12px;
    box-shadow: 2px 2px 0px #111111;
    color: #111111;
  }
  .m-chip-yellow { background: #fff152; }
  .m-chip-teal { background: #74e4c2; }
  .m-chip-pink { background: #ffaec1; }

  .memphis-status-box {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 700;
  }

  .m-meter-bar {
    flex: 1;
    height: 10px;
    background: #d5effc;
    border: 2px solid #111111;
    border-radius: 6px;
    overflow: hidden;
  }

  .m-meter-fill {
    height: 100%;
    background: #c4a8ea;
    transition: width 0.3s ease;
  }

  /* ================= Claymorphism Widget ================= */
  .clay-widget {
    background: #f7faff !important;
    border: none !important;
    border-radius: 28px !important;
    box-shadow: 
      12px 16px 30px rgba(160, 185, 218, 0.4), 
      -8px -8px 20px #ffffff,
      inset 2px 2px 4px #ffffff,
      inset -2px -2px 4px rgba(160, 185, 218, 0.2) !important;
  }

  .clay-cloud-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }

  .cloud-title {
    font-size: 13px;
    font-weight: 700;
    color: #3d4a5d;
  }

  .clay-tags-row {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
  }

  .clay-tag {
    font-size: 11px;
    font-weight: 600;
    padding: 4px 12px;
    border-radius: 20px;
    box-shadow: 3px 4px 10px rgba(160, 185, 218, 0.35), inset 1px 1px 2px #fff;
  }
  .tag-blue { background: #bae6fd; color: #0284c7; }
  .tag-pink { background: #fed7aa; color: #ea580c; }
  .tag-yellow { background: #fef08a; color: #a16207; }

  .clay-participants-preview {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .preview-avatars {
    display: flex;
    align-items: center;
  }

  .c-avatar {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 700;
    color: #fff;
    margin-right: -6px;
    border: 2px solid #fff;
    box-shadow: 2px 3px 6px rgba(160, 185, 218, 0.3);
  }
  .av-1 { background: #38bdf8; }
  .av-2 { background: #f472b6; }
  .av-3 { background: #a78bfa; }

  .preview-text {
    font-size: 12px;
    color: #64748b;
    font-weight: 500;
  }

  /* ================= Biophilic Widget ================= */
  .biophilic-widget {
    background: rgba(27, 46, 32, 0.95) !important;
    border: 1.5px solid rgba(197, 160, 89, 0.4) !important;
    border-radius: 18px !important;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6) !important;
  }

  .bio-header-gold {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 600;
    color: #c5a059;
    margin-bottom: 10px;
  }

  .bio-metrics-grid {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    background: rgba(20, 34, 23, 0.6);
    padding: 8px 12px;
    border-radius: 10px;
  }

  .bio-metric {
    display: flex;
    flex-direction: column;
  }

  .bio-label {
    font-size: 10px;
    color: #a3b8a8;
    text-transform: uppercase;
  }

  .bio-val {
    font-size: 12px;
    font-weight: 600;
    color: #f4efe6;
  }

  .bio-agenda-pill {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    color: #c5a059;
  }
  .dot-gold {
    color: #c5a059;
    font-size: 10px;
  }

  /* ================= Digital Garden Widget ================= */
  .digitalgarden-widget {
    background: rgba(255, 255, 255, 0.9) !important;
    border: 1px solid rgba(74, 108, 79, 0.3) !important;
    border-radius: 18px !important;
    color: #1f3123;
  }

  .dg-header {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 700;
    color: #2e4b33;
    margin-bottom: 10px;
  }

  .dg-details {
    display: flex;
    justify-content: space-between;
  }

  .dg-stat {
    display: flex;
    flex-direction: column;
  }
  .stat-num {
    font-size: 13px;
    font-weight: 700;
    color: #4a6c4f;
  }
  .stat-lbl {
    font-size: 10px;
    color: #6a8c6f;
  }

  /* ================= Retro-Futurism Widget ================= */
  .retro-widget {
    background: #242930 !important;
    border: 2px solid #3c4450 !important;
    border-radius: 14px !important;
    font-family: 'JetBrains Mono', monospace;
    box-shadow: inset 0 2px 6px rgba(255, 255, 255, 0.05), 0 8px 24px rgba(0, 0, 0, 0.6) !important;
  }

  .retro-tape-counter {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    color: #ffaa00;
    margin-bottom: 8px;
  }

  .counter-display {
    background: #111;
    color: #39ff14;
    padding: 2px 8px;
    border-radius: 4px;
    letter-spacing: 2px;
    font-weight: 700;
  }

  .status-lamp {
    color: #ff3344;
    font-weight: 700;
    margin-left: auto;
  }

  .retro-vu-meter {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
  }

  .vu-label {
    font-size: 10px;
    color: #9aa0a6;
  }

  .vu-led-strip {
    display: flex;
    gap: 3px;
    flex: 1;
  }

  .vu-led {
    flex: 1;
    height: 8px;
    background: #1e232a;
    border-radius: 2px;
  }
  .vu-led.on {
    background: #39ff14;
    box-shadow: 0 0 6px #39ff14;
  }
  .vu-led.on.amber {
    background: #ffaa00;
    box-shadow: 0 0 6px #ffaa00;
  }
  .vu-led.on.red {
    background: #ff3344;
    box-shadow: 0 0 6px #ff3344;
  }

  .retro-readout {
    font-size: 10px;
    color: #9aa0a6;
    border-top: 1px solid #313842;
    padding-top: 6px;
    margin-top: 4px;
  }

  /* ================= Vaporwave Widget ================= */
  .vaporwave-widget {
    background: rgba(30, 13, 61, 0.9) !important;
    border: 1px solid rgba(0, 240, 255, 0.5) !important;
    box-shadow: 0 0 20px rgba(255, 42, 133, 0.3) !important;
  }

  .vw-top-info {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    font-weight: 700;
    color: #ff2a85;
    margin-bottom: 8px;
  }

  .vw-time {
    color: #00f0ff;
  }

  .vw-equalizer {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    height: 24px;
    margin-bottom: 6px;
  }

  .vw-eq-bar {
    flex: 1;
    background: linear-gradient(180deg, #ff2a85, #00f0ff);
    border-radius: 2px 2px 0 0;
    transition: height 0.3s ease;
  }

  .vw-hud-info {
    font-size: 9px;
    color: #00f0ff;
    letter-spacing: 1px;
  }

  /* ================= Gamer RGB Widget ================= */
  .gamer-widget {
    background: rgba(15, 17, 24, 0.95) !important;
    border: 1.5px solid #00ff88 !important;
    box-shadow: 0 0 16px rgba(0, 255, 136, 0.3) !important;
  }

  .gamer-hud-header {
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1px;
    margin-bottom: 8px;
  }
  .hud-tag { color: #00f0ff; }
  .hud-live { color: #00ff88; }

  .gamer-stats-row {
    display: flex;
    justify-content: space-between;
  }
  .g-stat {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .g-lbl {
    font-size: 9px;
    color: #8899a6;
  }
  .g-val {
    font-size: 12px;
    font-weight: 800;
    color: #00ff88;
  }

  /* ================= Nordic Widget ================= */
  .nordic-widget {
    background: #ffffff !important;
    border: 1px solid #e2e8f0 !important;
    border-radius: 18px !important;
  }

  .nordic-header {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 4px;
  }
  .nordic-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #3b82f6;
  }

  .nordic-meta {
    font-size: 11px;
    color: #64748b;
    display: flex;
    gap: 6px;
  }

  /* ================= Brutalist Widget ================= */
  .brutalist-widget {
    background: #e2e4e7 !important;
    border: 2px solid #111827 !important;
    border-radius: 0px !important;
    font-family: monospace;
    box-shadow: 4px 4px 0px #111827 !important;
    color: #111827;
  }

  .drafting-stamp {
    font-size: 11px;
    font-weight: 700;
    margin-bottom: 6px;
  }

  .drafting-coords {
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    color: #4b5563;
    margin-bottom: 6px;
  }

  .drafting-bar {
    height: 8px;
    background: #ffffff;
    border: 1px solid #111827;
  }

  .drafting-fill {
    height: 100%;
    background: #111827;
    transition: width 0.3s ease;
  }

  /* ================= Bauhaus Widget ================= */
  .bauhaus-widget {
    background: #ffffff !important;
    border: 3.5px solid #111111 !important;
    border-radius: 0px !important;
    box-shadow: 5px 5px 0px #111111 !important;
  }

  .bauhaus-header-chip {
    font-size: 11px;
    font-weight: 800;
    color: #111111;
    letter-spacing: 1px;
    margin-bottom: 8px;
  }

  .bauhaus-blocks-row {
    display: flex;
    gap: 6px;
  }

  .b-chip {
    font-size: 10px;
    font-weight: 700;
    padding: 3px 8px;
    color: #fff;
    border: 1.5px solid #111;
  }
  .b-red { background: #e31c25; }
  .b-blue { background: #00458b; }
  .b-yellow { background: #f4bf23; color: #111; }

  /* ================= Ukiyo-e Widget ================= */
  .ukiyoe-widget {
    background: #f7f3e8 !important;
    border: 1.5px solid #8b7355 !important;
    border-radius: 6px !important;
    font-family: 'Georgia', serif;
  }

  .ukiyoe-poem {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }
  .kanji-line {
    font-size: 14px;
    font-weight: 700;
    color: #d64028;
  }
  .trans-line {
    font-size: 12px;
    font-style: italic;
    color: #1a2b4c;
  }
  .ukiyoe-sub {
    font-size: 11px;
    color: #53647c;
  }
</style>
