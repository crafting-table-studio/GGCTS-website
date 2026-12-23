export type GameCategory = 'all' | 'puzzle' | 'exploration' | 'journey';

export type GameId = 'chill-block-blast' | 'pools' | 'chill-drive' | 'quiet-rail';

export interface GameEntry {
  id: GameId;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<GameCategory, 'all'>;
  categoryLabel: string;
  pace: string;
  perspective: string;
  description: string;
  atmosphereNote: string;
  controls: string[];
  playUrl: string;
  accentColor: string;
  ambientGradient: string;
  highlights: string[];
  wide?: boolean;
}

export interface UpcomingConcept {
  id: string;
  title: string;
  genre: string;
  summary: string;
}

export const STUDIO_INFO = {
  brandName: 'Ghost Game',
  studioName: 'Crafting Table Studio',
  portalUrl: 'https://crafting-table-studio.github.io/GHOSTGAME/',
  repoUrl: 'https://github.com/crafting-table-studio/GHOSTGAME',
  logoPath: '/assets/aistudio/101906cc-3484-4bf7-9b06-81c35b985c30_0cc3aefb.jpg',
  tagline: 'All games are free and ad-free.',
} as const;

export const GAMES: GameEntry[] = [
  {
    id: 'chill-block-blast',
    index: '01',
    title: 'Chill Block Blast',
    subtitle: 'A calm little room to think',
    category: 'puzzle',
    categoryLabel: 'Puzzle',
    pace: 'No timer',
    perspective: '2D Grid',
    description:
      'A calm block puzzle built for unhurried flow. Place soft pastel shapes at your own rhythm, clear lines cleanly, and unwind without countdowns or interruptions.',
    atmosphereNote: 'Soft sage, peach, mauve, and coral tiles paired with optional gentle music and tactile sound effects.',
    controls: [
      'Drag or tap shapes onto the open board',
      'Toggle ambient music and sound effects from the top bar',
      'No timers, no ads, no forced streaks',
    ],
    playUrl: 'https://crafting-table-studio.github.io/GHOSTGAME/Chillblockblast/',
    accentColor: '#6e9d91',
    ambientGradient: 'radial-gradient(circle at 25% 20%, rgba(110, 157, 145, 0.28), rgba(196, 154, 194, 0.14) 55%, transparent 80%)',
    highlights: ['Endless calm flow', 'Toggleable music & SFX', 'Ad-free'],
    wide: true,
  },
  {
    id: 'pools',
    index: '02',
    title: 'Pools',
    subtitle: 'Chill Pools · 3D Liminal Walk',
    category: 'exploration',
    categoryLabel: '3D Exploration',
    pace: 'Unhurried',
    perspective: 'First-Person 3D',
    description:
      'An unhurried walk through quiet tiled spaces — a peaceful 3D first-person liminal poolrooms exploration experience filled with drifting mist and stillness.',
    atmosphereNote: 'Soft diffused skylights, echoing tile geometry, cool mist-teal corridors, and zero jump scares or pressure.',
    controls: [
      'Walk calmly through interconnected tiled rooms',
      'Look around to follow reflections and sunlit archways',
      'Designed for desktop and mobile browsers',
    ],
    playUrl: 'https://crafting-table-studio.github.io/GHOSTGAME/Pool/',
    accentColor: '#7eb2b0',
    ambientGradient: 'radial-gradient(circle at 50% 15%, rgba(126, 178, 176, 0.3), rgba(45, 84, 92, 0.14) 55%, transparent 82%)',
    highlights: ['Liminal tiled spaces', 'First-person 3D', 'Zero hazards'],
  },
  {
    id: 'chill-drive',
    index: '03',
    title: 'Chill Drive',
    subtitle: 'Endless changing landscapes',
    category: 'journey',
    categoryLabel: 'Ambient Journey',
    pace: 'Auto-cruising',
    perspective: 'HTML5 Canvas',
    description:
      'A quiet, endless drive across pine forests, autumn ridges, desert flats, and snow drifts. Pick a fork whenever you feel like steering — or simply let the car choose.',
    atmosphereNote: 'Illustrated seasonal horizons with shifting weather, optional sound, offline support, and a fading ambient clock when idle.',
    controls: [
      'Tap left or right half of the screen at forks',
      'Swipe horizontally or use on-screen branch buttons',
      'Idle mode fades in a calm clock after four seconds',
    ],
    playUrl: 'https://crafting-table-studio.github.io/GHOSTGAME/chill%20drive/',
    accentColor: '#d37f67',
    ambientGradient: 'radial-gradient(circle at 65% 25%, rgba(211, 127, 103, 0.25), rgba(114, 150, 124, 0.18) 58%, transparent 84%)',
    highlights: ['4 seasonal biomes', 'Ambient idle clock', 'Offline PWA ready'],
  },
  {
    id: 'quiet-rail',
    index: '04',
    title: 'Quiet Rail',
    subtitle: '1st AC Quiet Rail · Deccan Express',
    category: 'exploration',
    categoryLabel: '3D Exploration',
    pace: 'Continuous journey',
    perspective: 'First-Person 3D',
    description:
      'Step inside an Indian Railways First Class AC coupe with a walkable corridor and vestibule, procedural audio crossfades, and shifting Deccan landscapes outside the glass.',
    atmosphereNote: 'Warm brass trim, deep burgundy berth curtains, timber paneling, and evening terrain sliding quietly past the carriage window.',
    controls: [
      'Move between coupe, corridor, and open vestibule',
      'Listen to procedural interior-to-exterior sound crossfades',
      'Watch changing dusk and dawn landscapes from the berth',
    ],
    playUrl: 'https://crafting-table-studio.github.io/GHOSTGAME/quite-rail/game.html',
    accentColor: '#d5a96b',
    ambientGradient: 'radial-gradient(circle at 75% 30%, rgba(213, 169, 107, 0.26), rgba(110, 38, 43, 0.24) 55%, transparent 82%)',
    highlights: ['Walkable 1st AC coupe', 'Procedural audio', 'Shifting Deccan views'],
    wide: true,
  },
];

export const CATEGORY_FILTERS: { id: GameCategory; label: string }[] = [
  { id: 'all', label: 'All Games' },
  { id: 'puzzle', label: 'Puzzle' },
  { id: 'exploration', label: '3D Exploration' },
  { id: 'journey', label: 'Ambient Journey' },
];

export const UPCOMING_CONCEPTS: UpcomingConcept[] = [
  {
    id: 'night-ferry',
    title: 'Night Ferry',
    genre: 'Waterfront Drift',
    summary: 'A still harbour crossing under fog lights with gentle deck sway and distant horns.',
  },
  {
    id: 'rain-balcony',
    title: 'Rain Balcony',
    genre: 'Ambient Room',
    summary: 'A quiet fourth-floor balcony during monsoon drizzle with soft lamp glow and city hum.',
  },
  {
    id: 'paper-glider',
    title: 'Paper Glider',
    genre: 'Slow Arcade',
    summary: 'Drift a folded paper plane across golden thermals and rooftops with no fail screen.',
  },
];
