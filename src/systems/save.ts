/** Local save / load with versioning */
import type { GameState, PuffkinInstance, EggInstance } from '../types/game';
import { MASCOT_IDS, SPECIES_PORTRAIT_MAP, type MascotId } from '../data/portraits';
import { getSpecies } from '../data/puffkins';

const SAVE_KEY = 'puffkins-save-v1';
/** v2: upgrade pets/eggs to premium 3D mascot portraits */
export const SAVE_VERSION = 2;

function resolveMascotId(speciesId: string, index: number): MascotId {
  if ((MASCOT_IDS as readonly string[]).includes(speciesId)) {
    return speciesId as MascotId;
  }
  return SPECIES_PORTRAIT_MAP[speciesId] ?? MASCOT_IDS[index % MASCOT_IDS.length];
}

/** One-time (and safe re-run) upgrade so room pets show new 3D art */
function migrateToPremiumMascots(state: GameState): GameState {
  let i = 0;
  const pets: PuffkinInstance[] = (state.pets ?? []).map((p) => {
    const sp = getSpecies(p.speciesId);
    if (sp.portrait) return p;
    const next = resolveMascotId(p.speciesId, i++);
    const mascot = getSpecies(next);
    return {
      ...p,
      speciesId: next,
      // Clear SVG-only fashion so the portrait reads cleanly
      fashion: {},
      name: p.name && p.name !== getSpecies(p.speciesId).name ? p.name : mascot.name,
      needs: {
        hunger: Math.max(p.needs?.hunger ?? 50, 70),
        happiness: Math.max(p.needs?.happiness ?? 50, 75),
        energy: Math.max(p.needs?.energy ?? 50, 70),
      },
    };
  });

  const eggs: EggInstance[] = (state.eggs ?? []).map((e, idx) => {
    const sp = getSpecies(e.speciesId);
    if (sp.portrait) return e;
    const next = resolveMascotId(e.speciesId, i + idx);
    const mascot = getSpecies(next);
    return {
      ...e,
      speciesId: next,
      color: mascot.baseColor,
    };
  });

  // If player has pets but none are mascots yet, force conversion already done above.
  // Always mark mascot species discovered so Collection Book shows them.
  const discoveredSpecies = [
    ...new Set([...(state.discoveredSpecies ?? []), ...MASCOT_IDS]),
  ];

  // Ensure at least one mascot pet exists after onboarding so the room isn't empty of new art
  let nextPets = pets;
  if (state.onboardingComplete && nextPets.length === 0) {
    // leave empty — they can hatch eggs
  }

  return {
    ...state,
    pets: nextPets,
    eggs,
    discoveredSpecies,
    version: SAVE_VERSION,
  };
}

export function createDefaultState(): GameState {
  return {
    version: SAVE_VERSION,
    coins: 120,
    stars: 5,
    pets: [],
    eggs: [],
    discoveredSpecies: [...MASCOT_IDS],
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
    const pets = (parsed.pets ?? []).map((p) => {
      // Snap pets onto bedroom floor band (painted room floor ~52–90%)
      let y = typeof p.y === 'number' ? p.y : 62 + Math.random() * 18;
      if (y < 52) y = 58 + Math.random() * 20;
      if (y > 92) y = 88;
      let x = typeof p.x === 'number' ? p.x : 40 + Math.random() * 20;
      x = Math.min(90, Math.max(12, x));
      return {
        ...p,
        facing: p.facing === -1 || p.facing === 1 ? p.facing : (1 as const),
        x,
        y,
        fashion: p.fashion ?? {},
      };
    });
    const merged: GameState = {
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
      version: typeof parsed.version === 'number' ? parsed.version : 1,
    };
    // Upgrade legacy saves so existing Cloudpuffs etc. become 3D mascots
    return migrateToPremiumMascots(merged);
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
