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

  {:else}
    {#if themeStore.currentTheme === 'biophilic'}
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

    {:else}
      {#if themeStore.currentTheme === 'digitalgarden'}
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

      {:else}
        {#if themeStore.currentTheme === 'vaporwave'}
        <!-- VAPORWAVE: Synthwave radiant sun and horizon glow -->
        <div class="vaporwave-decor fade-in">
          <div class="vw-sun"></div>
          <div class="vw-grid-floor"></div>
        </div>

        {:else}
          {#if themeStore.currentTheme === 'bauhaus'}
          <!-- BAUHAUS: Bold primary Mondrian blocks in corners -->
          <div class="bauhaus-decor fade-in">
            <div class="b-block b-red"></div>
            <div class="b-block b-blue"></div>
            <div class="b-block b-yellow"></div>
          </div>

          {:else}
            {#if themeStore.currentTheme === 'ukiyoe'}
            <!-- UKIYO-E: Japanese woodblock Great Wave silhouetted watermark and seal -->
            <div class="ukiyoe-decor fade-in">
              <svg class="u-wave" viewBox="0 0 800 240" preserveAspectRatio="none">
                <path d="M0,180 C150,120 220,240 380,140 C480,80 540,160 660,110 C740,70 780,120 800,90 L800,240 L0,240 Z" fill="rgba(29, 70, 112, 0.12)" />
                <path d="M0,200 C180,150 260,240 440,170 C540,120 620,190 720,150 C770,130 790,160 800,140 L800,240 L0,240 Z" fill="rgba(29, 70, 112, 0.08)" />
              </svg>
              <div class="hanko-seal">美</div>
            </div>
            {/if}
          {/if}
        {/if}
      {/if}
    {/if}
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
</style>
