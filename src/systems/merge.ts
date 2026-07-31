/** Merge machine logic – two adults → unique egg */
import { getSpecies, rollSpecies, eggColorForSpecies } from '../data/puffkins';
import type { EggInstance, PuffkinInstance, Rarity } from '../types/game';
import { v4 as uuid } from 'uuid';

const RARITY_RANK: Record<Rarity, number> = {
  common: 0,
  rare: 1,
  epic: 2,
  legendary: 3,
};

function bumpRarity(r: Rarity): Rarity {
  if (r === 'common') return Math.random() < 0.45 ? 'rare' : 'common';
  if (r === 'rare') return Math.random() < 0.3 ? 'epic' : 'rare';
  if (r === 'epic') return Math.random() < 0.2 ? 'legendary' : 'epic';
  return 'legendary';
}

/**
 * Merge two adult Puffkins into a new egg.
 * Higher rarity parents increase chance of rarer offspring.
 * Same-species pairs slightly bias toward that species family colors.
 */
export function mergePets(a: PuffkinInstance, b: PuffkinInstance): EggInstance {
  const sa = getSpecies(a.speciesId);
  const sb = getSpecies(b.speciesId);

  const maxRank = Math.max(RARITY_RANK[sa.rarity], RARITY_RANK[sb.rarity]);
  let prefer: Rarity = 'common';
  if (maxRank >= 3) prefer = Math.random() < 0.35 ? 'legendary' : 'epic';
  else if (maxRank >= 2) prefer = bumpRarity('epic');
  else if (maxRank >= 1) prefer = bumpRarity('rare');
  else prefer = bumpRarity('common');

  // 25% chance to inherit one parent's species if rarities align
  let species = rollSpecies(prefer);
  if (Math.random() < 0.25) {
    species = Math.random() < 0.5 ? sa : sb;
  }
  // Legendary parents can produce moonfluff / rainbowloom more often
  if (maxRank >= 2 && Math.random() < 0.12) {
    const specials = ['moonfluff', 'rainbowloom', 'velvetpuff'];
    const id = specials[Math.floor(Math.random() * specials.length)];
    species = getSpecies(id);
  }

  return {
    instanceId: uuid(),
    speciesId: species.id,
    color: eggColorForSpecies(species),
    pattern: Math.floor(Math.random() * 4),
    hatchProgress: 0,
    x: 50 + (Math.random() - 0.5) * 20,
    y: 55 + (Math.random() - 0.5) * 10,
    fromMerge: true,
  };
}

export function createStarterEgg(speciesId?: string): EggInstance {
  const species = speciesId ? getSpecies(speciesId) : rollSpecies('common');
  return {
    instanceId: uuid(),
    speciesId: species.id,
    color: eggColorForSpecies(species),
    pattern: Math.floor(Math.random() * 4),
    hatchProgress: 0,
    x: 30 + Math.random() * 40,
    y: 62 + Math.random() * 18,
    fromMerge: false,
  };
}

export function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}
