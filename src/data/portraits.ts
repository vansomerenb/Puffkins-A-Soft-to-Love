/** Premium 3D mascot cutouts + pose frames (transparent PNG) */
import nightgleamSit from '../assets/characters/nightgleam.png';
import nightgleamStand from '../assets/characters/nightgleam-stand.png';
import nightgleamWalk1 from '../assets/characters/nightgleam-walk1.png';
import nightgleamWalk2 from '../assets/characters/nightgleam-walk2.png';

import blushcloudSit from '../assets/characters/blushcloud.png';
import blushcloudStand from '../assets/characters/blushcloud-stand.png';
import blushcloudWalk1 from '../assets/characters/blushcloud-walk1.png';
import blushcloudWalk2 from '../assets/characters/blushcloud-walk2.png';

import mintgleamSit from '../assets/characters/mintgleam.png';
import mintgleamStand from '../assets/characters/mintgleam-stand.png';
import mintgleamWalk1 from '../assets/characters/mintgleam-walk1.png';
import mintgleamWalk2 from '../assets/characters/mintgleam-walk2.png';

import roseshadeSit from '../assets/characters/roseshade.png';
import roseshadeStand from '../assets/characters/roseshade-stand.png';
import roseshadeWalk1 from '../assets/characters/roseshade-walk1.png';
import roseshadeWalk2 from '../assets/characters/roseshade-walk2.png';

import skysoftSit from '../assets/characters/skysoft.png';
import skysoftStand from '../assets/characters/skysoft-stand.png';
import skysoftWalk1 from '../assets/characters/skysoft-walk1.png';
import skysoftWalk2 from '../assets/characters/skysoft-walk2.png';

export type MascotId =
  | 'nightgleam'
  | 'blushcloud'
  | 'mintgleam'
  | 'roseshade'
  | 'skysoft';

export type PlushPose = 'sit' | 'stand' | 'walk1' | 'walk2';

export interface PoseSet {
  sit: string;
  stand: string;
  walk1: string;
  walk2: string;
}

export const POSE_SETS: Record<MascotId, PoseSet> = {
  nightgleam: {
    sit: nightgleamSit,
    stand: nightgleamStand,
    walk1: nightgleamWalk1,
    walk2: nightgleamWalk2,
  },
  blushcloud: {
    sit: blushcloudSit,
    stand: blushcloudStand,
    walk1: blushcloudWalk1,
    walk2: blushcloudWalk2,
  },
  mintgleam: {
    sit: mintgleamSit,
    stand: mintgleamStand,
    walk1: mintgleamWalk1,
    walk2: mintgleamWalk2,
  },
  roseshade: {
    sit: roseshadeSit,
    stand: roseshadeStand,
    walk1: roseshadeWalk1,
    walk2: roseshadeWalk2,
  },
  skysoft: {
    sit: skysoftSit,
    stand: skysoftStand,
    walk1: skysoftWalk1,
    walk2: skysoftWalk2,
  },
};

/** Primary portrait (sit) — used by species.portrait */
export const PORTRAITS = {
  nightgleam: nightgleamSit,
  blushcloud: blushcloudSit,
  mintgleam: mintgleamSit,
  roseshade: roseshadeSit,
  skysoft: skysoftSit,
} as const;

export const MASCOT_IDS: MascotId[] = [
  'nightgleam',
  'blushcloud',
  'mintgleam',
  'roseshade',
  'skysoft',
];

/** Map older SVG species → closest premium mascot */
export const SPECIES_PORTRAIT_MAP: Record<string, MascotId> = {
  cloudpuff: 'blushcloud',
  berrywisp: 'blushcloud',
  mintmallow: 'mintgleam',
  sunblob: 'skysoft',
  lavabun: 'nightgleam',
  peachfuzz: 'blushcloud',
  skydrop: 'skysoft',
  rosemallow: 'roseshade',
  honeydrop: 'mintgleam',
  lilacurl: 'nightgleam',
  seafoam: 'skysoft',
  starnibble: 'nightgleam',
  blossomkin: 'blushcloud',
  moonfluff: 'nightgleam',
  rainbowloom: 'roseshade',
  velvetpuff: 'blushcloud',
};

export function getPoseSet(speciesId: string): PoseSet | null {
  if (speciesId in POSE_SETS) return POSE_SETS[speciesId as MascotId];
  const mapped = SPECIES_PORTRAIT_MAP[speciesId];
  return mapped ? POSE_SETS[mapped] : null;
}

export function pickWalkFrame(elapsedSec: number, phase = 0): 'walk1' | 'walk2' {
  // ~5 steps/sec alternating
  const step = Math.floor((elapsedSec + phase) * 5) % 2;
  return step === 0 ? 'walk1' : 'walk2';
}
