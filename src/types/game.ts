/** Core game types for Puffkins – A Soft to Love */

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';
export type GrowthStage = 'egg' | 'baby' | 'adult';
export type Screen =
  | 'loading'
  | 'title'
  | 'onboarding'
  | 'main'
  | 'merge'
  | 'fashion'
  | 'collection'
  | 'area'
  | 'minigames'
  | 'care'
  | 'shop';

export type AreaId =
  | 'main-room'
  | 'beach'
  | 'garden'
  | 'toy-shop'
  | 'cafe'
  | 'observatory'
  | 'cat-playground';

export type MiniGameId =
  | 'cookie-hopper'
  | 'balloon-fly'
  | 'ball-toss'
  | 'bubble-pop'
  | 'memory-match'
  | 'rhythm-jam';

export type FashionSlot =
  | 'hat'
  | 'glasses'
  | 'outfit'
  | 'accessory'
  | 'facePaint'
  | 'colorVariant';

export interface Needs {
  hunger: number; // 0–100
  happiness: number;
  energy: number;
}

export interface FashionLoadout {
  hat?: string;
  glasses?: string;
  outfit?: string;
  accessory?: string;
  facePaint?: string;
  colorVariant?: string;
}

export interface CompanionDef {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

/** Species template (catalog entry) */
export interface PuffkinSpecies {
  id: string;
  name: string;
  rarity: Rarity;
  baseColor: string;
  secondaryColor: string;
  accentColor: string;
  earStyle: 'round' | 'pointy' | 'floppy' | 'tuft';
  pattern: 'solid' | 'spots' | 'stripes' | 'hearts' | 'stars';
  eyeColor: string;
  personality: string;
  companionId?: string;
  unlockHint?: string;
}

/** Live instance owned by the player */
export interface PuffkinInstance {
  instanceId: string;
  speciesId: string;
  stage: GrowthStage;
  name: string;
  needs: Needs;
  fashion: FashionLoadout;
  companionId?: string;
  hatchProgress: number; // 0–100 for eggs
  growthPoints: number; // babies → adult
  x: number; // room position 0–100
  y: number;
  bornAt: number;
  lastCaredAt: number;
  isFavorite: boolean;
}

export interface EggInstance {
  instanceId: string;
  speciesId: string; // predetermined result
  color: string;
  pattern: number;
  hatchProgress: number;
  x: number;
  y: number;
  fromMerge: boolean;
}

export interface FashionItem {
  id: string;
  name: string;
  slot: FashionSlot;
  rarity: Rarity;
  cost: number;
  currency: 'coins' | 'stars';
  preview: string; // emoji or color hint
  colors: string[];
  unlocked: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  emoji: string;
  hungerRestore: number;
  happinessBonus: number;
  cost: number;
}

export interface ToyItem {
  id: string;
  name: string;
  emoji: string;
  happinessRestore: number;
  energyCost: number;
  cost: number;
}

export interface AreaDef {
  id: AreaId;
  name: string;
  emoji: string;
  description: string;
  unlockCost: number;
  bgGradient: string;
  accent: string;
}

export interface DailyRewardState {
  lastClaimDate: string; // YYYY-MM-DD
  streak: number;
}

export interface GameSettings {
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  colorBlindMode: boolean;
  reducedMotion: boolean;
}

export interface GameState {
  version: number;
  coins: number;
  stars: number;
  pets: PuffkinInstance[];
  eggs: EggInstance[];
  discoveredSpecies: string[];
  unlockedAreas: AreaId[];
  unlockedFashion: string[];
  savedOutfits: { name: string; loadout: FashionLoadout }[];
  inventory: { food: Record<string, number>; toys: Record<string, number> };
  daily: DailyRewardState;
  settings: GameSettings;
  onboardingComplete: boolean;
  tutorialStep: number;
  selectedPetId: string | null;
  currentArea: AreaId;
  giftBoxReadyAt: number;
  playTimeSeconds: number;
  totalMerges: number;
  totalHatches: number;
}

export interface Particle {
  id: string;
  type: 'heart' | 'sparkle' | 'star' | 'confetti' | 'bubble' | 'coin';
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  rotation: number;
}
