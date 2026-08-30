<script lang="ts">
  import { themeStore } from '../stores/theme.svelte';
</script>

<!-- =========================================================================
     THEME BESPOKE GRAPHICAL DECORATIONS (Non-interactive visual atmosphere)
     ========================================================================= -->
<div class="theme-decorations-root" aria-hidden="true">
  {#if themeStore.currentTheme === 'memphis'}
    <!-- MEMPHIS GROUP 80s: Authentic squiggles, triangles, dots, and geometric blobs -->
    <div class="memphis-decor fade-in">
      <!-- Yellow Triangle with black 3D shadow -->
      <svg class="m-shape m-triangle-top" viewBox="0 0 100 100" width="90" height="90">
        <polygon points="55,15 95,85 15,85" fill="#111" />
        <polygon points="50,10 90,80 10,80" fill="#fff152" stroke="#111" stroke-width="3" />
      </svg>

      <!-- Yellow Triangle bottom -->
      <svg class="m-shape m-triangle-bottom" viewBox="0 0 100 100" width="110" height="110">
        <polygon points="56,16 96,86 16,86" fill="#111" />
        <polygon points="50,10 90,80 10,80" fill="#fff152" stroke="#111" stroke-width="4" />
      </svg>

      <!-- Mint Polygon Blob -->
      <svg class="m-shape m-mint-blob" viewBox="0 0 120 120" width="100" height="100">
        <polygon points="20,10 110,25 95,110 15,85" fill="#74e4c2" stroke="#111" stroke-width="4" />
      </svg>

      <!-- Amoeba / Splatter Shape -->
      <svg class="m-shape m-amoeba" viewBox="0 0 150 150" width="140" height="140">
        <path d="M30,50 C20,80 10,120 50,130 C90,140 140,110 130,70 C120,30 90,10 50,20 Z" fill="#fff152" stroke="#111" stroke-width="3" />
      </svg>

      <!-- Coral / Pink Circle with Polka Dots -->
      <svg class="m-shape m-circle-dots" viewBox="0 0 120 120" width="110" height="110">
        <defs>
          <pattern id="mDots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="2.5" fill="#111" />
          </pattern>
        </defs>
        <circle cx="64" cy="64" r="50" fill="#111" />
        <circle cx="60" cy="60" r="50" fill="#74e4c2" stroke="#111" stroke-width="3" />
        <circle cx="60" cy="60" r="50" fill="url(#mDots)" />
      </svg>

      <!-- Turquoise Polka Dot Circle -->
      <svg class="m-shape m-teal-circle" viewBox="0 0 100 100" width="80" height="80">
        <circle cx="50" cy="50" r="44" fill="#a78bfa" stroke="#111" stroke-width="3" />
      </svg>

      <!-- Big Wavy Squiggle Top -->
      <svg class="m-shape m-squiggle-1" viewBox="0 0 200 80" width="160" height="60">
        <path d="M10,40 Q40,10 70,40 T130,40 T190,40" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" />
      </svg>

      <!-- Wavy Squiggle Middle -->
      <svg class="m-shape m-squiggle-2" viewBox="0 0 180 80" width="130" height="50">
        <path d="M10,40 Q35,15 60,40 T110,40 T160,40" fill="none" stroke="#74e4c2" stroke-width="6" stroke-linecap="round" />
      </svg>

      <!-- Black Zigzag -->
      <svg class="m-shape m-zigzag" viewBox="0 0 160 50" width="120" height="40">
        <polyline points="5,35 25,10 45,35 65,10 85,35 105,10 125,35 145,10" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>

      <!-- Plus Crosses -->
      <div class="m-cross m-cross-1">+</div>
      <div class="m-cross m-cross-2">+</div>
      <div class="m-cross m-cross-3">+</div>
    </div>

  {:else if themeStore.currentTheme === 'biophilic'}
    <!-- BIOPHILIC GREEN: Luxurious gold monstera and palm leaf botanical corners -->
    <div class="biophilic-decor fade-in">
      <svg class="bio-leaf bio-leaf-tl" viewBox="0 0 200 200" width="220" height="220">
        <path d="M10,10 Q60,90 150,110 Q90,160 10,180 Z" fill="rgba(197, 160, 89, 0.12)" stroke="#c5a059" stroke-width="1.5" />
        <path d="M10,10 Q80,50 170,70 Q110,130 10,180" fill="none" stroke="#c5a059" stroke-width="1.5" />
        <path d="M60,40 Q110,35 140,55" fill="none" stroke="#c5a059" stroke-width="1" />
        <path d="M90,70 Q130,80 155,100" fill="none" stroke="#c5a059" stroke-width="1" />
      </svg>

      <svg class="bio-leaf bio-leaf-br" viewBox="0 0 220 220" width="240" height="240">
        <path d="M210,210 Q150,130 60,110 Q120,60 200,40 Z" fill="rgba(197, 160, 89, 0.1)" stroke="#c5a059" stroke-width="1.5" />
        <path d="M210,210 Q130,170 40,150 Q100,90 200,40" fill="none" stroke="#c5a059" stroke-width="1.5" />
      </svg>
    </div>

  {:else if themeStore.currentTheme === 'digitalgarden'}
    <!-- DIGITAL GARDEN: Delicate botanical constellation and flower sketches watermark -->
    <div class="digital-garden-decor fade-in">
      <svg class="dg-flower-tl" viewBox="0 0 160 160" width="180" height="180">
        <circle cx="80" cy="80" r="40" fill="none" stroke="rgba(74, 107, 81, 0.22)" stroke-width="1.5" />
        <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(74, 107, 81, 0.15)" stroke-width="1" stroke-dasharray="3 3" />
        {#each [0, 45, 90, 135, 180, 225, 270, 315] as deg}
          <line x1="80" y1="20" x2="80" y2="40" stroke="rgba(74, 107, 81, 0.25)" stroke-width="1.5" transform="rotate({deg} 80 80)" />
        {/each}
      </svg>

      <svg class="dg-flower-br" viewBox="0 0 180 180" width="200" height="200">
        <circle cx="90" cy="90" r="50" fill="none" stroke="rgba(74, 107, 81, 0.2)" stroke-width="1.5" />
        <path d="M90,30 Q110,60 90,90 Q70,60 90,30 Z" fill="none" stroke="rgba(74, 107, 81, 0.22)" stroke-width="1.2" />
        <path d="M90,30 Q110,60 90,90 Q70,60 90,30 Z" fill="none" stroke="rgba(74, 107, 81, 0.22)" stroke-width="1.2" transform="rotate(60 90 90)" />
        <path d="M90,30 Q110,60 90,90 Q70,60 90,30 Z" fill="none" stroke="rgba(74, 107, 81, 0.22)" stroke-width="1.2" transform="rotate(120 90 90)" />
      </svg>
    </div>

  {:else if themeStore.currentTheme === 'vaporwave'}
    <!-- VAPORWAVE: Synthwave radiant sun and horizon glow -->
    <div class="vaporwave-decor fade-in">
      <div class="vw-sun"></div>
      <div class="vw-grid-floor"></div>
    </div>

  {:else if themeStore.currentTheme === 'bauhaus'}
    <!-- BAUHAUS: Bold primary Mondrian blocks in corners -->
    <div class="bauhaus-decor fade-in">
      <div class="b-block b-red"></div>
      <div class="b-block b-blue"></div>
      <div class="b-block b-yellow"></div>
    </div>

  {:else if themeStore.currentTheme === 'ukiyoe'}
    <!-- UKIYO-E: Japanese woodblock Great Wave silhouetted watermark and seal -->
    <div class="ukiyoe-decor fade-in">
      <svg class="u-wave" viewBox="0 0 800 240" preserveAspectRatio="none">
        <path d="M0,180 C150,120 220,240 380,140 C480,80 540,160 660,110 C740,70 780,120 800,90 L800,240 L0,240 Z" fill="rgba(29, 70, 112, 0.12)" />
        <path d="M0,200 C180,150 260,240 440,170 C540,120 620,190 720,150 C770,130 790,160 800,140 L800,240 L0,240 Z" fill="rgba(29, 70, 112, 0.08)" />
      </svg>
      <div class="hanko-seal">美</div>
    </div>

  {:else if themeStore.currentTheme === 'gamerrgb'}
    <!-- GAMER RGB: Cybernetic battlestation HUD brackets, radar sweep & neon grid -->
    <div class="gamer-decor fade-in">
      <!-- Left HUD bracket -->
      <svg class="g-bracket g-bracket-left" viewBox="0 0 120 400" width="100" height="340">
        <path d="M90,10 L20,60 L20,280 L90,330" fill="none" stroke="#00ff88" stroke-width="2" opacity="0.6" />
        <line x1="20" y1="120" x2="60" y2="120" stroke="#00f0ff" stroke-width="2" opacity="0.8" />
        <line x1="20" y1="220" x2="50" y2="220" stroke="#00f0ff" stroke-width="2" opacity="0.8" />
        <text x="30" y="110" fill="#00ff88" font-size="9" font-family="monospace" font-weight="700">SYS_01 // OK</text>
        <text x="30" y="210" fill="#00f0ff" font-size="9" font-family="monospace" font-weight="700">AUDIO_LINK</text>
      </svg>

      <!-- Right Radar sweep -->
      <svg class="g-radar g-radar-right" viewBox="0 0 200 200" width="180" height="180">
        <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(0, 255, 136, 0.25)" stroke-width="1.5" />
        <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(0, 240, 255, 0.2)" stroke-width="1" stroke-dasharray="4 4" />
        <circle cx="100" cy="100" r="20" fill="none" stroke="rgba(0, 255, 136, 0.4)" stroke-width="1.5" />
        <line x1="100" y1="10" x2="100" y2="190" stroke="rgba(0, 255, 136, 0.2)" stroke-width="1" />
        <line x1="10" y1="100" x2="190" y2="100" stroke="rgba(0, 255, 136, 0.2)" stroke-width="1" />
        <line x1="100" y1="100" x2="170" y2="50" stroke="#00ff88" stroke-width="2" opacity="0.8" />
        <text x="110" y="45" fill="#00ff88" font-size="9" font-family="monospace">TARGET_LOCK</text>
      </svg>
    </div>

  {:else if themeStore.currentTheme === 'brutalist'}
    <!-- BRUTALIST: Technical architectural margin rulers and engineering crosshairs -->
    <div class="brutalist-decor fade-in">
      <div class="b-ruler-left">
        <span>000 — 050 — 100 — 150 — 200 — 250 — 300 — 350 — 400 — 450 — 500</span>
      </div>
      <div class="b-ruler-right">
        <span>ELEVATION_EAST [SCALE 1:20] ARCHITECTURAL CORE GRID #0921</span>
      </div>
      <div class="b-crosshair ch-tl">✛</div>
      <div class="b-crosshair ch-tr">✛</div>
      <div class="b-crosshair ch-bl">✛</div>
      <div class="b-crosshair ch-br">✛</div>
    </div>

  {:else if themeStore.currentTheme === 'claymorphism'}
    <!-- CLAYMORPHISM: Floating soft 3D cloud bubbles on left and right -->
    <div class="clay-decor fade-in">
      <svg class="c-cloud-l" viewBox="0 0 160 90" width="150" height="85">
        <path d="M30,70 C15,70 5,60 5,45 C5,30 20,20 35,20 C42,8 60,5 75,12 C88,4 110,8 118,20 C135,20 150,32 150,48 C150,65 135,70 120,70 Z" fill="#ffffff" filter="drop-shadow(0 14px 25px rgba(160, 185, 218, 0.45))" />
      </svg>
      <svg class="c-cloud-r" viewBox="0 0 180 100" width="160" height="90">
        <path d="M35,80 C18,80 5,68 5,50 C5,34 22,22 40,22 C48,9 70,5 88,14 C102,5 125,9 135,22 C155,22 170,36 170,54 C170,72 152,80 135,80 Z" fill="#ffffff" filter="drop-shadow(0 14px 25px rgba(160, 185, 218, 0.45))" />
      </svg>
    </div>
  {/if}
</div>

<style>
  .theme-decorations-root {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 1;
  }

  /* ================= Memphis Decorations ================= */
  .memphis-decor {
    position: absolute;
    inset: 0;
  }

  .m-shape {
    position: absolute;
    filter: drop-shadow(2px 3px 0px rgba(0, 0, 0, 0.2));
  }

  .m-triangle-top {
    top: 50px;
    right: 8%;
    transform: rotate(20deg);
  }

  .m-triangle-bottom {
    bottom: 40px;
    right: 12%;
    transform: rotate(-15deg);
  }

  .m-mint-blob {
    bottom: 120px;
    left: 4%;
    transform: rotate(-10deg);
  }

  .m-amoeba {
    bottom: 20px;
    left: 15%;
    transform: rotate(45deg);
  }

  .m-circle-dots {
    top: 30px;
    left: 8%;
  }

  .m-teal-circle {
    top: 38%;
    left: 14%;
  }

  .m-squiggle-1 {
    top: 70px;
    left: 28%;
    transform: rotate(-8deg);
  }

  .m-squiggle-2 {
    bottom: 25%;
    right: 16%;
    transform: rotate(40deg);
  }

  .m-zigzag {
    bottom: 30%;
    left: 16%;
    transform: rotate(90deg);
  }

  .m-cross {
    position: absolute;
    font-family: 'Inter', sans-serif;
    font-size: 26px;
    font-weight: 900;
    color: #111;
  }

  .m-cross-1 {
    top: 15%;
    right: 32%;
  }

  .m-cross-2 {
    bottom: 20%;
    left: 26%;
  }

  .m-cross-3 {
    top: 60%;
    right: 28%;
  }

  /* ================= Biophilic Green Decorations ================= */
  .biophilic-decor {
    position: absolute;
    inset: 0;
  }

  .bio-leaf {
    position: absolute;
    opacity: 0.8;
  }

  .bio-leaf-tl {
    top: 0;
    left: 0;
  }

  .bio-leaf-br {
    bottom: 0;
    right: 0;
  }

  /* ================= Digital Garden Decorations ================= */
  .digital-garden-decor {
    position: absolute;
    inset: 0;
  }

  .dg-flower-tl {
    position: absolute;
    top: 10px;
    left: 10px;
  }

  .dg-flower-br {
    position: absolute;
    bottom: 20px;
    right: 20px;
  }

  /* ================= Vaporwave Decorations ================= */
  .vaporwave-decor {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }

  .vw-sun {
    position: absolute;
    top: -80px;
    left: 50%;
    transform: translateX(-50%);
    width: 320px;
    height: 320px;
    border-radius: 50%;
    background: linear-gradient(180deg, #ffe600 0%, #ff2a85 80%);
    box-shadow: 0 0 80px #ff2a85;
    opacity: 0.6;
    mask-image: linear-gradient(to bottom, #000 0%, #000 40%, transparent 40%, transparent 45%, #000 45%, #000 55%, transparent 55%, transparent 62%, #000 62%, #000 72%, transparent 72%, transparent 80%, #000 80%);
    -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 40%, transparent 40%, transparent 45%, #000 45%, #000 55%, transparent 55%, transparent 62%, #000 62%, #000 72%, transparent 72%, transparent 80%, #000 80%);
  }

  .vw-grid-floor {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 35vh;
    background-image: 
      linear-gradient(rgba(0, 240, 255, 0.4) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 42, 133, 0.3) 1px, transparent 1px);
    background-size: 40px 30px;
    transform: perspective(300px) rotateX(60deg);
    transform-origin: bottom center;
    opacity: 0.45;
  }

  /* ================= Bauhaus Decorations ================= */
  .bauhaus-decor {
    position: absolute;
    inset: 0;
  }

  .b-block {
    position: absolute;
    border: 5px solid #111;
  }

  .b-red {
    top: 0;
    left: 0;
    width: 90px;
    height: 140px;
    background: #e31c25;
  }

  .b-blue {
    top: 0;
    right: 0;
    width: 130px;
    height: 90px;
    background: #00458b;
  }

  .b-yellow {
    bottom: 0;
    left: 0;
    width: 140px;
    height: 90px;
    background: #f4bf23;
  }

  /* ================= Ukiyo-e Decorations ================= */
  .ukiyoe-decor {
    position: absolute;
    inset: 0;
  }

  .u-wave {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    height: 160px;
  }

  .hanko-seal {
    position: absolute;
    top: 24px;
    left: 28px;
    width: 38px;
    height: 38px;
    border: 2px solid #d64028;
    color: #d64028;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Songti SC', 'SimSun', serif;
    font-size: 20px;
    font-weight: 700;
    box-shadow: inset 0 0 4px rgba(214, 64, 40, 0.2);
    transform: rotate(-4deg);
    opacity: 0.85;
  }

  /* ================= Gamer Decorations ================= */
  .gamer-decor {
    position: absolute;
    inset: 0;
  }

  .g-bracket {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }
  .g-bracket-left {
    left: 20px;
  }

  .g-radar-right {
    position: absolute;
    top: 40px;
    right: 24px;
  }

  /* ================= Brutalist Decorations ================= */
  .brutalist-decor {
    position: absolute;
    inset: 0;
    font-family: monospace;
    font-size: 10px;
    color: #4b5563;
  }

  .b-ruler-left {
    position: absolute;
    top: 50%;
    left: 10px;
    transform: rotate(-90deg) translateX(-50%);
    transform-origin: left top;
    letter-spacing: 2px;
  }

  .b-ruler-right {
    position: absolute;
    top: 50%;
    right: -100px;
    transform: rotate(90deg) translateX(-50%);
    transform-origin: right top;
    letter-spacing: 2px;
  }

  .b-crosshair {
    position: absolute;
    font-size: 24px;
    color: #111827;
    line-height: 1;
  }
  .ch-tl { top: 16px; left: 16px; }
  .ch-tr { top: 16px; right: 16px; }
  .ch-bl { bottom: 16px; left: 16px; }
  .ch-br { bottom: 16px; right: 16px; }

  /* ================= Claymorphism Decorations ================= */
  .clay-decor {
    position: absolute;
    inset: 0;
  }

  .c-cloud-l {
    position: absolute;
    top: 20%;
    left: 30px;
    opacity: 0.85;
  }

  .c-cloud-r {
    position: absolute;
    bottom: 15%;
    right: 40px;
    opacity: 0.85;
  }
</style>

