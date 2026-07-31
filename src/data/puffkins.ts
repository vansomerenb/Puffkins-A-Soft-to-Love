/** Puffkin species catalog – 16 unique original designs */
import type { CompanionDef, PuffkinSpecies, Rarity } from '../types/game';

export const COMPANIONS: CompanionDef[] = [
  { id: 'pip-panda', name: 'Pip', emoji: '🐼', color: '#f5f5f5' },
  { id: 'chirp-bird', name: 'Chirp', emoji: '🐦', color: '#7ec8e3' },
  { id: 'bun-bunny', name: 'Bun', emoji: '🐰', color: '#ffc0cb' },
  { id: 'nibble-mouse', name: 'Nibble', emoji: '🐭', color: '#e8d5b7' },
  { id: 'wisp-fox', name: 'Wisp', emoji: '🦊', color: '#ffb347' },
  { id: 'dew-frog', name: 'Dew', emoji: '🐸', color: '#90ee90' },
  { id: 'puff-owl', name: 'Hoot', emoji: '🦉', color: '#c4a484' },
  { id: 'spark-cat', name: 'Spark', emoji: '🐱', color: '#dda0dd' },
];

export const PUFFKIN_SPECIES: PuffkinSpecies[] = [
  {
    id: 'cloudpuff',
    name: 'Cloudpuff',
    rarity: 'common',
    baseColor: '#FFF5F8',
    secondaryColor: '#FFE4EC',
    accentColor: '#FFB6C1',
    earStyle: 'round',
    pattern: 'solid',
    eyeColor: '#6B5B95',
    personality: 'Gentle dreamer',
    companionId: 'pip-panda',
  },
  {
    id: 'berrywisp',
    name: 'Berrywisp',
    rarity: 'common',
    baseColor: '#E8B4D4',
    secondaryColor: '#C77DAB',
    accentColor: '#9B4D7A',
    earStyle: 'floppy',
    pattern: 'spots',
    eyeColor: '#4A306D',
    personality: 'Sweet & playful',
    companionId: 'bun-bunny',
  },
  {
    id: 'mintmallow',
    name: 'Mintmallow',
    rarity: 'common',
    baseColor: '#B8E0D2',
    secondaryColor: '#95D5B2',
    accentColor: '#52B788',
    earStyle: 'tuft',
    pattern: 'solid',
    eyeColor: '#1B4332',
    personality: 'Calm helper',
    companionId: 'dew-frog',
  },
  {
    id: 'sunblob',
    name: 'Sunblob',
    rarity: 'common',
    baseColor: '#FFEAA7',
    secondaryColor: '#FDCB6E',
    accentColor: '#E17055',
    earStyle: 'round',
    pattern: 'hearts',
    eyeColor: '#6C5CE7',
    personality: 'Warm sunshine',
    companionId: 'chirp-bird',
  },
  {
    id: 'lavabun',
    name: 'Lavabun',
    rarity: 'common',
    baseColor: '#DDA0DD',
    secondaryColor: '#C39BD3',
    accentColor: '#8E44AD',
    earStyle: 'pointy',
    pattern: 'stripes',
    eyeColor: '#2C3E50',
    personality: 'Curious explorer',
    companionId: 'nibble-mouse',
  },
  {
    id: 'peachfuzz',
    name: 'Peachfuzz',
    rarity: 'common',
    baseColor: '#FFDAB9',
    secondaryColor: '#FFB347',
    accentColor: '#FF7F50',
    earStyle: 'floppy',
    pattern: 'solid',
    eyeColor: '#8B4513',
    personality: 'Soft cuddler',
  },
  {
    id: 'skydrop',
    name: 'Skydrop',
    rarity: 'rare',
    baseColor: '#A8D8EA',
    secondaryColor: '#7EC8E3',
    accentColor: '#4A90A4',
    earStyle: 'round',
    pattern: 'stars',
    eyeColor: '#1A535C',
    personality: 'Floaty thinker',
    companionId: 'puff-owl',
  },
  {
    id: 'rosemallow',
    name: 'Rosemallow',
    rarity: 'rare',
    baseColor: '#FF9AA2',
    secondaryColor: '#FF6B6B',
    accentColor: '#C44569',
    earStyle: 'tuft',
    pattern: 'hearts',
    eyeColor: '#5D2E46',
    personality: 'Loving friend',
    companionId: 'spark-cat',
  },
  {
    id: 'honeydrop',
    name: 'Honeydrop',
    rarity: 'rare',
    baseColor: '#F6E58D',
    secondaryColor: '#F9CA24',
    accentColor: '#F0932B',
    earStyle: 'pointy',
    pattern: 'spots',
    eyeColor: '#6F1E51',
    personality: 'Busy bee',
    companionId: 'wisp-fox',
  },
  {
    id: 'lilacurl',
    name: 'Lilacurl',
    rarity: 'rare',
    baseColor: '#D5A6E6',
    secondaryColor: '#BB8FCE',
    accentColor: '#8E44AD',
    earStyle: 'floppy',
    pattern: 'stripes',
    eyeColor: '#4A235A',
    personality: 'Quiet artist',
  },
  {
    id: 'seafoam',
    name: 'Seafoam',
    rarity: 'epic',
    baseColor: '#7FDBDA',
    secondaryColor: '#48C9B0',
    accentColor: '#148F77',
    earStyle: 'round',
    pattern: 'spots',
    eyeColor: '#0E4D64',
    personality: 'Ocean dreamer',
    companionId: 'dew-frog',
    unlockHint: 'Found near the Beach Zone',
  },
  {
    id: 'starnibble',
    name: 'Starnibble',
    rarity: 'epic',
    baseColor: '#2C3E50',
    secondaryColor: '#5D6D7E',
    accentColor: '#F1C40F',
    earStyle: 'pointy',
    pattern: 'stars',
    eyeColor: '#F7DC6F',
    personality: 'Night wanderer',
    companionId: 'puff-owl',
    unlockHint: 'Unlock the Observatory',
  },
  {
    id: 'blossomkin',
    name: 'Blossomkin',
    rarity: 'epic',
    baseColor: '#FADBD8',
    secondaryColor: '#F5B7B1',
    accentColor: '#E74C3C',
    earStyle: 'tuft',
    pattern: 'hearts',
    eyeColor: '#922B21',
    personality: 'Garden fairy',
    companionId: 'chirp-bird',
    unlockHint: 'Grows in the Flower Garden',
  },
  {
    id: 'moonfluff',
    name: 'Moonfluff',
    rarity: 'legendary',
    baseColor: '#E8DAEF',
    secondaryColor: '#D2B4DE',
    accentColor: '#AF7AC5',
    earStyle: 'round',
    pattern: 'stars',
    eyeColor: '#4A235A',
    personality: 'Celestial softie',
    companionId: 'pip-panda',
    unlockHint: 'Born from special merges',
  },
  {
    id: 'rainbowloom',
    name: 'Rainbowloom',
    rarity: 'legendary',
    baseColor: '#FF9FF3',
    secondaryColor: '#FECA57',
    accentColor: '#54A0FF',
    earStyle: 'floppy',
    pattern: 'stripes',
    eyeColor: '#5F27CD',
    personality: 'Joy spreader',
    companionId: 'spark-cat',
    unlockHint: 'A magical merge surprise',
  },
  {
    id: 'velvetpuff',
    name: 'Velvetpuff',
    rarity: 'legendary',
    baseColor: '#F8E8EE',
    secondaryColor: '#F5C6D0',
    accentColor: '#D4738A',
    earStyle: 'tuft',
    pattern: 'solid',
    eyeColor: '#6B3A5C',
    personality: 'Royal cuddle',
    unlockHint: 'Ultimate care reward',
  },
];

export const RARITY_COLORS: Record<Rarity, string> = {
  common: '#A8E6CF',
  rare: '#7EC8E3',
  epic: '#C9A0DC',
  legendary: '#FFD93D',
};

export const RARITY_LABELS: Record<Rarity, string> = {
  common: 'Common',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
};

export function getSpecies(id: string): PuffkinSpecies {
  return PUFFKIN_SPECIES.find((s) => s.id === id) ?? PUFFKIN_SPECIES[0];
}

export function getCompanion(id?: string): CompanionDef | undefined {
  if (!id) return undefined;
  return COMPANIONS.find((c) => c.id === id);
}

export function speciesByRarity(rarity: Rarity): PuffkinSpecies[] {
  return PUFFKIN_SPECIES.filter((s) => s.rarity === rarity);
}

/** Weight-based random species for eggs / merge results */
export function rollSpecies(preferRarity?: Rarity): PuffkinSpecies {
  const weights: Record<Rarity, number> = {
    common: 55,
    rare: 28,
    epic: 12,
    legendary: 5,
  };
  if (preferRarity) {
    weights[preferRarity] += 40;
  }
  const pool = PUFFKIN_SPECIES.flatMap((s) =>
    Array(Math.max(1, Math.floor(weights[s.rarity] / 5))).fill(s),
  );
  return pool[Math.floor(Math.random() * pool.length)];
}

export function eggColorForSpecies(species: PuffkinSpecies): string {
  return species.baseColor;
}
