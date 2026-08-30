<script lang="ts">
  import { themeStore, THEMES, type ThemeId } from '../stores/theme.svelte';
  import Palette from '../../assets/icons/Palette.svelte';

  let isOpen = $state(false);

  function toggleMenu() {
    isOpen = !isOpen;
  }

  function closeMenu() {
    isOpen = false;
  }

  function selectTheme(id: ThemeId) {
    themeStore.setTheme(id);
    isOpen = false;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      closeMenu();
    }
  }

  let currentThemeName = $derived(
    THEMES.find((t) => t.id === themeStore.currentTheme)?.name || 'Theme'
  );
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="theme-toggle-container">
  <!-- Trigger Button on Top Right -->
  <button
    class="theme-toggle-btn"
    class:active={isOpen}
    onclick={toggleMenu}
    aria-label="Toggle Aesthetic Themes"
    title="Change Aesthetic Theme"
  >
    <Palette size={18} />
    <span class="btn-text">{currentThemeName}</span>
    <span class="dropdown-chevron">{isOpen ? '▲' : '▼'}</span>
  </button>

  <!-- Modal / Popover Dropdown -->
  {#if isOpen}
    <!-- Backdrop to close on click outside -->
    <div class="backdrop" onclick={closeMenu} role="presentation"></div>

    <div class="theme-popover fade-in">
      <div class="popover-header">
        <div>
          <div class="popover-title">Aesthetic Interfaces</div>
          <div class="popover-subtitle">10 iPad Showcase Themes + Classic</div>
        </div>
        <button class="close-btn" onclick={closeMenu} aria-label="Close menu">✕</button>
      </div>

      <div class="theme-grid">
        {#each THEMES as theme (theme.id)}
          <button
            class="theme-card"
            class:selected={themeStore.currentTheme === theme.id}
            onclick={() => selectTheme(theme.id)}
          >
            <!-- Palette Swatches -->
            <div class="swatch-row">
              {#each theme.palette as color}
                <span class="swatch-dot" style="background-color: {color};"></span>
              {/each}
              {#if theme.badgeText}
                <span class="theme-badge">{theme.badgeText}</span>
              {/if}
            </div>

            <!-- Theme Info -->
            <div class="theme-info">
              <div class="theme-name-row">
                <span class="theme-name">{theme.name}</span>
                {#if themeStore.currentTheme === theme.id}
                  <span class="check-icon">✓</span>
                {/if}
              </div>
              <div class="theme-desc">{theme.description}</div>
            </div>
          </button>
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
  .theme-toggle-container {
    position: relative;
    z-index: 1000;
  }

  .theme-toggle-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    background: var(--theme-bg-surface, #2d2e30);
    color: var(--theme-text-primary, #e8eaed);
    border: 1px solid var(--theme-border, rgba(255, 255, 255, 0.15));
    border-radius: 20px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }

  .theme-toggle-btn:hover {
    transform: translateY(-1px);
    border-color: var(--theme-text-accent, #8ab4f8);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  }

  .theme-toggle-btn.active {
    border-color: var(--theme-text-accent, #8ab4f8);
    background: var(--theme-bg-surface-elevated, #3c4043);
  }

  .btn-text {
    max-width: 140px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .dropdown-chevron {
    font-size: 10px;
    opacity: 0.7;
    margin-left: 2px;
  }

  .backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: 999;
    background: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
  }

  .theme-popover {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    width: 380px;
    max-height: 82vh;
    background: var(--theme-bg-surface, #2d2e30);
    border: 1px solid var(--theme-border, rgba(255, 255, 255, 0.15));
    border-radius: 16px;
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
    z-index: 1000;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    animation: popoverIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes popoverIn {
    from {
      opacity: 0;
      transform: translateY(-8px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .popover-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid var(--theme-border, rgba(255, 255, 255, 0.1));
    background: var(--theme-bg-surface-elevated, #3c4043);
  }

  .popover-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--theme-text-primary, #ffffff);
  }

  .popover-subtitle {
    font-size: 11px;
    color: var(--theme-text-secondary, #9aa0a6);
    margin-top: 2px;
  }

  .close-btn {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--theme-text-secondary, #9aa0a6);
    font-size: 14px;
    transition: background 0.15s;
  }

  .close-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    color: var(--theme-text-primary, #ffffff);
  }

  .theme-grid {
    padding: 12px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .theme-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
    width: 100%;
    padding: 12px 14px;
    background: var(--theme-bg-surface-elevated, #3c4043);
    border: 1px solid transparent;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .theme-card:hover {
    border-color: var(--theme-text-accent, #8ab4f8);
    transform: translateX(2px);
  }

  .theme-card.selected {
    border-color: var(--theme-text-accent, #8ab4f8);
    background: rgba(138, 180, 248, 0.12);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }

  .swatch-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
    width: 100%;
  }

  .swatch-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .theme-badge {
    margin-left: auto;
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    padding: 2px 8px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.1);
    color: var(--theme-text-secondary, #9aa0a6);
    letter-spacing: 0.5px;
  }

  .theme-info {
    width: 100%;
  }

  .theme-name-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-bottom: 4px;
  }

  .theme-name {
    font-size: 13px;
    font-weight: 600;
    color: var(--theme-text-primary, #ffffff);
  }

  .check-icon {
    font-size: 14px;
    font-weight: 700;
    color: var(--theme-text-accent, #8ab4f8);
  }

  .theme-desc {
    font-size: 11px;
    line-height: 1.4;
    color: var(--theme-text-secondary, #9aa0a6);
  }

  @media (max-width: 480px) {
    .theme-popover {
      width: calc(100vw - 32px);
      right: -8px;
    }
  }
</style>
