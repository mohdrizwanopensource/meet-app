export type ThemeId =
  | 'default'
  | 'memphis'
  | 'claymorphism'
  | 'biophilic'
  | 'digitalgarden'
  | 'nordic'
  | 'bauhaus'
  | 'ukiyoe'
  | 'vaporwave'
  | 'retrofuturism'
  | 'brutalist'
  | 'gamerrgb';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  category: 'Lobby Showcase' | 'Call Showcase' | 'Classic';
  description: string;
  badgeText?: string;
  palette: string[]; // 3-4 color hex codes for preview swatch
}

export const THEMES: ThemeOption[] = [
  {
    id: 'default',
    name: 'Google Meet Dark',
    category: 'Classic',
    description: 'Clean modern dark interface with emerald accents',
    palette: ['#202124', '#3c4043', '#8ab4f8', '#00897b'],
  },
  {
    id: 'memphis',
    name: 'Memphis Group 80s',
    category: 'Lobby Showcase',
    description: 'Postmodern squiggles, confetti patterns, bubblegum pink & baby blue',
    badgeText: 'Lobby',
    palette: ['#ff719a', '#74e4c2', '#fff152', '#a78bfa'],
  },
  {
    id: 'claymorphism',
    name: 'Claymorphism',
    category: 'Lobby Showcase',
    description: 'Soft 3D pillowy cloud cards, pastel depth & marshmallow buttons',
    badgeText: 'Lobby',
    palette: ['#eef3f9', '#90cdf4', '#feb2b2', '#faf089'],
  },
  {
    id: 'biophilic',
    name: 'Biophilic Green',
    category: 'Lobby Showcase',
    description: 'Deep forest canopy, gold leaf botanical borders & warm bronze accents',
    badgeText: 'Lobby',
    palette: ['#16251b', '#263d2e', '#c5a059', '#e8dfd0'],
  },
  {
    id: 'digitalgarden',
    name: 'Digital Garden',
    category: 'Call Showcase',
    description: 'Tranquil sage green, botanical constellation line-art & lotus stamps',
    badgeText: 'Call - Grid',
    palette: ['#dbe4db', '#4a6b51', '#729279', '#f3f6f3'],
  },
  {
    id: 'nordic',
    name: 'Nordic Minimalism',
    category: 'Call Showcase',
    description: 'Pure Scandinavian hygge, airy warm white, powder blue & zen serenity',
    badgeText: 'Call - Wide',
    palette: ['#fcfcfb', '#e2e8f0', '#90cdf4', '#2d3748'],
  },
  {
    id: 'bauhaus',
    name: 'Bauhaus Minimalism',
    category: 'Lobby Showcase',
    description: 'Mondrian primary color blocks, stark 5px black framing & cream canvas',
    badgeText: 'Lobby',
    palette: ['#f5f2eb', '#e31c25', '#00458b', '#f4bf23'],
  },
  {
    id: 'ukiyoe',
    name: 'Ukiyo-e Woodblock',
    category: 'Lobby Showcase',
    description: 'Japanese Great Wave indigo, cherry blossoms & aged washi parchment',
    badgeText: 'Lobby',
    palette: ['#f0e8d5', '#1d4670', '#d64028', '#2e4057'],
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave Sunset',
    category: 'Lobby Showcase',
    description: 'Outrun neon magenta & cyan perspective grid under a synthwave sun',
    badgeText: 'Lobby',
    palette: ['#12072b', '#ff2a85', '#00f0ff', '#f39c12'],
  },
  {
    id: 'retrofuturism',
    name: 'Retro-Futurism',
    category: 'Call Showcase',
    description: 'Vintage Braun CRT monitor bezels, graphite casing & phosphor glows',
    badgeText: 'Call - Grid',
    palette: ['#1c2024', '#2a313a', '#ffaa00', '#39ff14'],
  },
  {
    id: 'brutalist',
    name: 'Brutalist Concrete',
    category: 'Call Showcase',
    description: 'Raw architectural drafting table, monospaced stamps & blueprint lines',
    badgeText: 'Call - Draft',
    palette: ['#d1d5db', '#1f2937', '#e5e7eb', '#111827'],
  },
  {
    id: 'gamerrgb',
    name: 'Gamer RGB',
    category: 'Call Showcase',
    description: 'Cyberpunk battlestation, flowing animated chroma borders & neon HUD',
    badgeText: 'Call - Grid',
    palette: ['#0a0a0f', '#00ff88', '#00e5ff', '#bd00ff'],
  },
];

class ThemeStore {
  currentTheme = $state<ThemeId>('default');

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('meet_app_theme') as ThemeId | null;
      if (saved && THEMES.some((t) => t.id === saved)) {
        this.currentTheme = saved;
      }
      this.applyToDOM(this.currentTheme);
    }
  }

  setTheme(id: ThemeId) {
    this.currentTheme = id;
    if (typeof window !== 'undefined') {
      localStorage.setItem('meet_app_theme', id);
      this.applyToDOM(id);
    }
  }

  private applyToDOM(id: ThemeId) {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', id);
      // Remove any existing theme- classes on body and add new one
      document.body.className = document.body.className
        .replace(/theme-[a-z0-9-]+/g, '')
        .trim();
      document.body.classList.add(`theme-${id}`);
    }
  }
}

export const themeStore = new ThemeStore();
