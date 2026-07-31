/** Local save / load with versioning */
import type { GameState } from '../types/game';

const SAVE_KEY = 'puffkins-save-v1';
export const SAVE_VERSION = 1;

export function createDefaultState(): GameState {
  return {
    version: SAVE_VERSION,
    coins: 120,
    stars: 5,
    pets: [],
    eggs: [],
    discoveredSpecies: [],
    unlockedAreas: ['main-room'],
    unlockedFashion: [
      'hat-bow',
      'hat-flower',
      'hat-beanie',
      'glass-round',
      'outfit-tee',
      'outfit-hoodie',
      'acc-scarf',
      'acc-bowtie',
      'acc-bell',
      'face-blush',
      'face-freckles',
      'color-mint',
      'blush-rosy',
      'blush-peach',
      'shadow-pink',
      'shadow-mint',
      'liner-soft',
      'lip-rose',
      'lip-coral',
    ],
    savedOutfits: [],
    inventory: {
      food: {
        'food-cookie': 5,
        'food-berry': 3,
        'food-milk': 2,
        'food-cupcake': 1,
      },
      toys: {
        'toy-ball': 2,
        'toy-yarn': 1,
        'toy-teddy': 1,
      },
    },
    daily: {
      lastClaimDate: '',
      streak: 0,
    },
    settings: {
      musicVolume: 0.45,
      sfxVolume: 0.7,
      muted: false,
      colorBlindMode: false,
      reducedMotion: false,
    },
    onboardingComplete: false,
    tutorialStep: 0,
    selectedPetId: null,
    currentArea: 'main-room',
    giftBoxReadyAt: Date.now() + 60_000,
    playTimeSeconds: 0,
    totalMerges: 0,
    totalHatches: 0,
  };
}

export function loadGame(): GameState {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed || typeof parsed !== 'object') return createDefaultState();
    // Merge with defaults so new fields appear after updates
    const defaults = createDefaultState();
    // Migrate pets: ensure facing + sensible room coords
    const pets = (parsed.pets ?? []).map((p) => ({
      ...p,
      facing: p.facing === -1 || p.facing === 1 ? p.facing : (1 as const),
      x: typeof p.x === 'number' ? p.x : 40 + Math.random() * 20,
      y: typeof p.y === 'number' && p.y >= 30 ? p.y : 55 + Math.random() * 20,
      fashion: p.fashion ?? {},
    }));
    return {
      ...defaults,
      ...parsed,
      pets,
      unlockedFashion: [
        ...new Set([...(defaults.unlockedFashion ?? []), ...(parsed.unlockedFashion ?? [])]),
      ],
      settings: { ...defaults.settings, ...parsed.settings },
      inventory: {
        food: { ...defaults.inventory.food, ...parsed.inventory?.food },
        toys: { ...defaults.inventory.toys, ...parsed.inventory?.toys },
      },
      daily: { ...defaults.daily, ...parsed.daily },
      version: SAVE_VERSION,
    };
  } catch {
    return createDefaultState();
  }
}

export function saveGame(state: GameState): void {
  try {
    const toSave: GameState = {
      ...state,
      version: SAVE_VERSION,
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(toSave));
  } catch (e) {
    console.warn('Puffkins: could not save', e);
  }
}

export function clearSave(): void {
  localStorage.removeItem(SAVE_KEY);
}

export function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
