/** Zustand game store – single source of truth */
import { create } from 'zustand';
import { v4 as uuid } from 'uuid';
import type {
  AreaId,
  EggInstance,
  FashionLoadout,
  GameSettings,
  GameState,
  PuffkinInstance,
  Screen,
  Particle,
} from '../types/game';
import { createDefaultState, loadGame, saveGame, todayKey } from '../systems/save';
import { createStarterEgg, mergePets, clamp } from '../systems/merge';
import { getSpecies } from '../data/puffkins';
import { FASHION_ITEMS, FOODS, TOYS, getArea, getFashionItem } from '../data/items';
import { audio } from '../systems/audio';

interface UIState {
  screen: Screen;
  activeMiniGame: string | null;
  mergeSlotA: string | null;
  mergeSlotB: string | null;
  mergeAnimating: boolean;
  mergeResultEggId: string | null;
  particles: Particle[];
  toast: string | null;
  celebrateMsg: string | null;
  careTab: 'feed' | 'play' | 'clean' | 'pet';
  lastReaction: string | null;
  showDaily: boolean;
  showGift: boolean;
  showSettings: boolean;
}

interface Actions {
  hydrate: () => void;
  persist: () => void;
  setScreen: (s: Screen) => void;
  setToast: (msg: string | null) => void;
  celebrate: (msg: string) => void;
  clearCelebrate: () => void;
  spawnParticles: (type: Particle['type'], x: number, y: number, count?: number, color?: string) => void;
  tickParticles: (dt: number) => void;
  // Currency
  addCoins: (n: number) => void;
  addStars: (n: number) => void;
  spendCoins: (n: number) => boolean;
  spendStars: (n: number) => boolean;
  // Pets & eggs
  selectPet: (id: string | null) => void;
  addStarterEgg: () => void;
  tapEgg: (eggId: string) => void;
  hatchEgg: (eggId: string) => void;
  placeMergeSlot: (slot: 'A' | 'B', petId: string | null) => void;
  performMerge: () => void;
  // Care
  feedPet: (petId: string, foodId: string) => void;
  playWithPet: (petId: string, toyId: string) => void;
  cleanPet: (petId: string) => void;
  petPet: (petId: string) => void;
  movePet: (petId: string, x: number, y: number) => void;
  tickNeeds: () => void;
  // Fashion
  applyFashion: (petId: string, slot: keyof FashionLoadout, itemId: string | undefined) => void;
  buyFashion: (itemId: string) => boolean;
  saveOutfit: (name: string, loadout: FashionLoadout) => void;
  // Areas
  goToArea: (area: AreaId) => void;
  unlockArea: (area: AreaId) => boolean;
  // Shop inventory
  buyFood: (foodId: string) => boolean;
  buyToy: (toyId: string) => boolean;
  // Progress
  claimDaily: () => void;
  openGiftBox: () => void;
  completeOnboarding: () => void;
  setTutorialStep: (n: number) => void;
  // Mini-games
  setMiniGame: (id: string | null) => void;
  awardMiniGame: (coins: number, stars?: number, eggChance?: number) => void;
  // Settings
  updateSettings: (partial: Partial<GameSettings>) => void;
  resetGame: () => void;
  // UI flags
  setCareTab: (t: UIState['careTab']) => void;
  setShowDaily: (v: boolean) => void;
  setShowGift: (v: boolean) => void;
  setShowSettings: (v: boolean) => void;
  setMergeAnimating: (v: boolean) => void;
}

type Store = GameState & UIState & Actions;

function newParticle(
  type: Particle['type'],
  x: number,
  y: number,
  color: string,
): Particle {
  const angle = Math.random() * Math.PI * 2;
  const speed =
    type === 'bubble'
      ? 15 + Math.random() * 30
      : type === 'confetti'
        ? 50 + Math.random() * 100
        : 35 + Math.random() * 90;
  return {
    id: uuid(),
    type,
    x,
    y,
    vx: Math.cos(angle) * speed * (type === 'bubble' ? 0.4 : 1),
    vy: type === 'bubble' ? -20 - Math.random() * 40 : Math.sin(angle) * speed - 50,
    life: 1,
    maxLife: type === 'confetti' ? 1.2 + Math.random() * 0.6 : 0.75 + Math.random() * 0.7,
    color,
    size: type === 'bubble' ? 12 + Math.random() * 18 : 9 + Math.random() * 16,
    rotation: Math.random() * 360,
  };
}

function growPet(pet: PuffkinInstance): PuffkinInstance {
  if (pet.stage === 'baby' && pet.growthPoints >= 80) {
    return { ...pet, stage: 'adult', growthPoints: 100 };
  }
  return pet;
}

export const useGameStore = create<Store>((set, get) => ({
  ...createDefaultState(),
  screen: 'loading',
  activeMiniGame: null,
  mergeSlotA: null,
  mergeSlotB: null,
  mergeAnimating: false,
  mergeResultEggId: null,
  particles: [],
  toast: null,
  celebrateMsg: null,
  careTab: 'feed',
  lastReaction: null,
  showDaily: false,
  showGift: false,
  showSettings: false,

  hydrate: () => {
    const loaded = loadGame();
    set({ ...loaded });
    // Soft needs decay based on time away
    const now = Date.now();
    set((s) => ({
      pets: s.pets.map((p) => {
        const hoursAway = Math.min(8, (now - p.lastCaredAt) / 3_600_000);
        if (hoursAway < 0.1) return p;
        return {
          ...p,
          needs: {
            hunger: clamp(p.needs.hunger - hoursAway * 8),
            happiness: clamp(p.needs.happiness - hoursAway * 5),
            energy: clamp(p.needs.energy - hoursAway * 4),
          },
        };
      }),
    }));
    // Celebrate premium art upgrade when pets now use 3D portraits
    const hasPortraitPet = get().pets.some((p) => Boolean(getSpecies(p.speciesId).portrait));
    if (hasPortraitPet && loaded.onboardingComplete) {
      set({ toast: '✨ Premium Puffkins unlocked! Your pals got a makeover.' });
    }
    // Persist migrated mascot species so reload stays upgraded
    get().persist();
    // Daily reward prompt
    if (loaded.daily.lastClaimDate !== todayKey() && loaded.onboardingComplete) {
      set({ showDaily: true });
    }
    if (Date.now() >= loaded.giftBoxReadyAt && loaded.onboardingComplete) {
      set({ showGift: true });
    }
  },

  persist: () => {
    const s = get();
    const {
      screen: _sc,
      activeMiniGame: _mg,
      mergeSlotA: _a,
      mergeSlotB: _b,
      mergeAnimating: _ma,
      mergeResultEggId: _mre,
      particles: _p,
      toast: _t,
      celebrateMsg: _cm,
      careTab: _c,
      lastReaction: _lr,
      showDaily: _d,
      showGift: _g,
      showSettings: _set,
      ...game
    } = s;
    saveGame(game as GameState);
  },

  setScreen: (screen) => {
    set({ screen, mergeResultEggId: null });
    audio.play('whoosh');
    if (screen === 'main' || screen === 'area') {
      audio.setAreaTheme(get().currentArea);
    }
    get().persist();
  },

  setToast: (toast) => set({ toast }),

  celebrate: (msg) => {
    set({ celebrateMsg: msg });
    get().spawnParticles('confetti', 50, 40, 22);
    get().spawnParticles('star', 50, 35, 10);
    audio.play('success');
  },

  clearCelebrate: () => set({ celebrateMsg: null }),

  spawnParticles: (type, x, y, count = 8, color = '#FF9AA2') => {
    const colors =
      type === 'coin'
        ? ['#FFD93D', '#F9CA24', '#FFEAA7', '#FFC107']
        : type === 'star'
          ? ['#FFD93D', '#FFF8DC', '#F1C40F', '#FFE566']
          : type === 'heart'
            ? ['#FF9AA2', '#FF6B6B', '#FFB6C1', '#FF8FAB']
            : type === 'bubble'
              ? ['#A8D8EA', '#B8E0D2', '#E8F4FD', '#D4F1F9']
              : type === 'confetti'
                ? ['#FF9AA2', '#A8E6CF', '#FFEAA7', '#C9A0DC', '#7EC8E3', '#FFDAC1', '#FF8FAB']
                : type === 'paw'
                  ? ['#FFB6C1', '#E8B4D4', '#FFDAC1', '#FFF']
                  : type === 'glow'
                    ? ['#FFF8DC', '#FFE566', '#FFD93D', '#FFF']
                    : [color, '#FFF', '#FFE4EC', '#E8DAEF'];
    const parts = Array.from({ length: count }, () =>
      newParticle(type, x + (Math.random() - 0.5) * 8, y + (Math.random() - 0.5) * 6, colors[Math.floor(Math.random() * colors.length)]),
    );
    set((s) => ({ particles: [...s.particles, ...parts].slice(-100) }));
  },

  tickParticles: (dt) => {
    set((s) => ({
      particles: s.particles
        .map((p) => ({
          ...p,
          x: p.x + p.vx * dt,
          y: p.y + p.vy * dt,
          vy: p.vy + 60 * dt,
          life: p.life - dt / p.maxLife,
          rotation: p.rotation + 90 * dt,
        }))
        .filter((p) => p.life > 0),
    }));
  },

  addCoins: (n) => {
    set((s) => ({ coins: s.coins + n }));
    if (n > 0) audio.play('coin');
    get().persist();
  },

  addStars: (n) => {
    set((s) => ({ stars: s.stars + n }));
    if (n > 0) audio.play('star');
    get().persist();
  },

  spendCoins: (n) => {
    if (get().coins < n) return false;
    set((s) => ({ coins: s.coins - n }));
    get().persist();
    return true;
  },

  spendStars: (n) => {
    if (get().stars < n) return false;
    set((s) => ({ stars: s.stars - n }));
    get().persist();
    return true;
  },

  selectPet: (id) => set({ selectedPetId: id }),

  addStarterEgg: () => {
    const mascotStarters = [
      'blushcloud',
      'mintgleam',
      'skysoft',
      'nightgleam',
      'roseshade',
    ] as const;
    const starterId =
      mascotStarters[Math.floor(Math.random() * mascotStarters.length)];
    const egg = createStarterEgg(starterId);
    set((s) => ({ eggs: [...s.eggs, egg] }));
    audio.play('pop');
    get().persist();
  },

  tapEgg: (eggId) => {
    const { eggs, spawnParticles } = get();
    const egg = eggs.find((e) => e.instanceId === eggId);
    if (!egg) return;
    const next = clamp(egg.hatchProgress + 12 + Math.random() * 10);
    audio.play('tap');
    spawnParticles('sparkle', egg.x, egg.y - 5, 5, egg.color);
    if (next >= 100) {
      get().hatchEgg(eggId);
      return;
    }
    set((s) => ({
      eggs: s.eggs.map((e) =>
        e.instanceId === eggId ? { ...e, hatchProgress: next } : e,
      ),
    }));
    get().persist();
  },

  hatchEgg: (eggId) => {
    const { eggs } = get();
    const egg = eggs.find((e) => e.instanceId === eggId);
    if (!egg) return;
    const species = getSpecies(egg.speciesId);
    const isNew = !get().discoveredSpecies.includes(species.id);
    const pet: PuffkinInstance = {
      instanceId: uuid(),
      speciesId: species.id,
      stage: 'baby',
      name: species.name,
      needs: { hunger: 80, happiness: 90, energy: 90 },
      fashion: {},
      companionId: species.companionId,
      hatchProgress: 100,
      growthPoints: 0,
      x: egg.x || 30 + Math.random() * 40,
      y: egg.y && egg.y >= 52 ? egg.y : 62 + Math.random() * 16,
      facing: 1,
      bornAt: Date.now(),
      lastCaredAt: Date.now(),
      isFavorite: false,
    };
    set((s) => ({
      eggs: s.eggs.filter((e) => e.instanceId !== eggId),
      pets: [...s.pets, pet],
      discoveredSpecies: isNew
        ? [...s.discoveredSpecies, species.id]
        : s.discoveredSpecies,
      totalHatches: s.totalHatches + 1,
      selectedPetId: pet.instanceId,
      toast: `${species.name} hatched! 🎉`,
      lastReaction: '✨',
      coins: s.coins + (isNew ? 15 : 5),
    }));
    audio.play('hatch');
    get().spawnParticles('confetti', egg.x, egg.y, 22);
    get().spawnParticles('heart', egg.x, egg.y, 10);
    get().spawnParticles('star', egg.x, egg.y, 8);
    if (isNew) get().celebrate(`New friend! ${species.name}`);
    get().persist();
  },

  placeMergeSlot: (slot, petId) => {
    if (slot === 'A') set({ mergeSlotA: petId });
    else set({ mergeSlotB: petId });
    audio.play('tap');
  },

  performMerge: () => {
    const { mergeSlotA, mergeSlotB, pets, mergeAnimating } = get();
    if (mergeAnimating || !mergeSlotA || !mergeSlotB || mergeSlotA === mergeSlotB) return;
    const a = pets.find((p) => p.instanceId === mergeSlotA);
    const b = pets.find((p) => p.instanceId === mergeSlotB);
    if (!a || !b || a.stage !== 'adult' || b.stage !== 'adult') {
      set({ toast: 'Need two grown-up Puffkins!' });
      return;
    }
    set({ mergeAnimating: true, mergeResultEggId: null });
    audio.play('merge');
    // Magical multi-stage merge: swirl → reveal egg → celebrate
    setTimeout(() => {
      get().spawnParticles('sparkle', 50, 45, 16);
      get().spawnParticles('star', 50, 40, 12);
    }, 600);
    setTimeout(() => {
      get().spawnParticles('heart', 50, 45, 10);
      get().spawnParticles('confetti', 50, 42, 18);
    }, 1400);
    setTimeout(() => {
      const egg = mergePets(a, b);
      const species = getSpecies(egg.speciesId);
      set((s) => ({
        eggs: [...s.eggs, egg],
        totalMerges: s.totalMerges + 1,
        mergeSlotA: null,
        mergeSlotB: null,
        mergeAnimating: false,
        mergeResultEggId: egg.instanceId,
        toast: `Magic egg ready! ✨`,
        coins: s.coins + 10,
      }));
      get().spawnParticles('star', 50, 40, 18, '#FFD93D');
      get().spawnParticles('sparkle', 50, 45, 14);
      get().spawnParticles('confetti', 50, 40, 24);
      audio.play('success');
      get().celebrate(`${species.rarity === 'legendary' ? '🌟 Legendary egg!' : 'A magical new egg!'}`);
      get().persist();
    }, 2400);
  },

  feedPet: (petId, foodId) => {
    const food = FOODS.find((f) => f.id === foodId);
    if (!food) return;
    const inv = get().inventory.food[foodId] ?? 0;
    if (inv <= 0) {
      set({ toast: 'No more of that food!' });
      return;
    }
    let grewUp = false;
    set((s) => ({
      inventory: {
        ...s.inventory,
        food: { ...s.inventory.food, [foodId]: inv - 1 },
      },
      pets: s.pets.map((p) => {
        if (p.instanceId !== petId) return p;
        const updated = {
          ...p,
          needs: {
            ...p.needs,
            hunger: clamp(p.needs.hunger + food.hungerRestore),
            happiness: clamp(p.needs.happiness + food.happinessBonus),
          },
          growthPoints: clamp(p.growthPoints + (p.stage === 'baby' ? 18 : 0)),
          lastCaredAt: Date.now(),
        };
        const grown = growPet(updated);
        if (p.stage === 'baby' && grown.stage === 'adult') grewUp = true;
        return grown;
      }),
      toast: grewUp ? `${food.emoji} All grown up! 🎉` : `Yum! ${food.emoji}`,
      lastReaction: food.emoji,
    }));
    audio.play(grewUp ? 'success' : 'feed');
    get().spawnParticles('heart', 50, 48, 8);
    get().spawnParticles('sparkle', 50, 45, 5);
    if (grewUp) {
      get().spawnParticles('confetti', 50, 45, 18);
      get().celebrate('All grown up! 🌈');
    }
    get().persist();
  },

  playWithPet: (petId, toyId) => {
    const toy = TOYS.find((t) => t.id === toyId);
    if (!toy) return;
    const inv = get().inventory.toys[toyId] ?? 0;
    if (inv <= 0) {
      set({ toast: 'Get this toy from the shop!' });
      return;
    }
    let grewUp = false;
    set((s) => ({
      pets: s.pets.map((p) => {
        if (p.instanceId !== petId) return p;
        const updated = {
          ...p,
          needs: {
            hunger: p.needs.hunger,
            happiness: clamp(p.needs.happiness + toy.happinessRestore),
            energy: clamp(p.needs.energy - toy.energyCost),
          },
          growthPoints: clamp(p.growthPoints + (p.stage === 'baby' ? 20 : 0)),
          lastCaredAt: Date.now(),
        };
        const grown = growPet(updated);
        if (p.stage === 'baby' && grown.stage === 'adult') grewUp = true;
        return grown;
      }),
      toast: grewUp ? `${toy.emoji} All grown up! 🎉` : `So fun! ${toy.emoji}`,
      lastReaction: toy.emoji,
    }));
    audio.play(grewUp ? 'success' : 'happy');
    get().spawnParticles('sparkle', 50, 45, 12);
    get().spawnParticles('star', 50, 40, 4);
    if (grewUp) {
      get().spawnParticles('confetti', 50, 45, 18);
      get().celebrate('All grown up! 🌈');
    }
    get().persist();
  },

  cleanPet: (petId) => {
    set((s) => ({
      pets: s.pets.map((p) => {
        if (p.instanceId !== petId) return p;
        return {
          ...p,
          needs: {
            ...p.needs,
            happiness: clamp(p.needs.happiness + 15),
            energy: clamp(p.needs.energy + 8),
          },
          growthPoints: clamp(p.growthPoints + (p.stage === 'baby' ? 10 : 0)),
          lastCaredAt: Date.now(),
        };
      }),
      toast: 'Sparkly clean! ✨',
      lastReaction: '🛁',
    }));
    audio.play('sparkle');
    get().spawnParticles('bubble', 50, 50, 16, '#A8D8EA');
    get().spawnParticles('sparkle', 50, 45, 8);
    get().persist();
  },

  petPet: (petId) => {
    const reactions = ['💕', '🥰', '✨', '🌸', '⭐'];
    set((s) => ({
      pets: s.pets.map((p) => {
        if (p.instanceId !== petId) return p;
        const updated = {
          ...p,
          needs: {
            ...p.needs,
            happiness: clamp(p.needs.happiness + 10),
          },
          growthPoints: clamp(p.growthPoints + (p.stage === 'baby' ? 6 : 0)),
          lastCaredAt: Date.now(),
        };
        return growPet(updated);
      }),
      lastReaction: reactions[Math.floor(Math.random() * reactions.length)],
    }));
    audio.play('soft');
    get().spawnParticles('heart', 50, 40, 7);
    get().spawnParticles('sparkle', 48, 38, 4);
    get().persist();
  },

  movePet: (petId, x, y) => {
    // Keep pets on the painted bedroom floor (not floating mid-wall)
    const cx = clamp(x, 12, 90);
    const cy = clamp(y, 52, 90);
    set((s) => ({
      pets: s.pets.map((p) => {
        if (p.instanceId !== petId) return p;
        const facing: 1 | -1 = cx >= p.x ? 1 : -1;
        return {
          ...p,
          x: cx,
          y: cy,
          facing,
          needs: {
            ...p.needs,
            happiness: clamp(p.needs.happiness + 2),
            energy: clamp(p.needs.energy - 0.5),
          },
        };
      }),
      selectedPetId: petId,
    }));
    get().persist();
  },

  tickNeeds: () => {
    set((s) => ({
      pets: s.pets.map((p) => ({
        ...p,
        needs: {
          hunger: clamp(p.needs.hunger - 0.15),
          happiness: clamp(p.needs.happiness - 0.1),
          energy: clamp(p.needs.energy - 0.08 + (p.needs.happiness > 70 ? 0.05 : 0)),
        },
      })),
      playTimeSeconds: s.playTimeSeconds + 2,
    }));
  },

  applyFashion: (petId, slot, itemId) => {
    set((s) => ({
      pets: s.pets.map((p) => {
        if (p.instanceId !== petId) return p;
        const fashion = { ...p.fashion };
        if (!itemId) delete fashion[slot];
        else fashion[slot] = itemId;
        return { ...p, fashion };
      }),
    }));
    audio.play('dress');
    get().spawnParticles('sparkle', 50, 45, 6);
    get().persist();
  },

  buyFashion: (itemId) => {
    const item = getFashionItem(itemId);
    if (!item) return false;
    if (get().unlockedFashion.includes(itemId)) return true;
    const ok =
      item.currency === 'coins' ? get().spendCoins(item.cost) : get().spendStars(item.cost);
    if (!ok) {
      set({ toast: 'Need more coins or stars!' });
      return false;
    }
    set((s) => ({
      unlockedFashion: [...s.unlockedFashion, itemId],
      toast: `Unlocked ${item.name}! ${item.preview}`,
    }));
    audio.play('success');
    get().persist();
    return true;
  },

  saveOutfit: (name, loadout) => {
    set((s) => ({
      savedOutfits: [...s.savedOutfits, { name, loadout }].slice(-12),
      toast: 'Outfit saved! 💕',
    }));
    audio.play('pop');
    get().persist();
  },

  goToArea: (area) => {
    const unlocked = get().unlockedAreas.includes(area);
    if (!unlocked && area !== 'main-room') {
      set({ toast: 'Unlock this place first!' });
      return;
    }
    set({ currentArea: area, screen: area === 'main-room' ? 'main' : 'area' });
    audio.setAreaTheme(area);
    audio.play('whoosh');
    get().persist();
  },

  unlockArea: (areaId) => {
    if (get().unlockedAreas.includes(areaId)) return true;
    const area = getArea(areaId);
    if (!area) return false;
    if (!get().spendCoins(area.unlockCost)) {
      set({ toast: `Need ${area.unlockCost} coins!` });
      return false;
    }
    set((s) => ({
      unlockedAreas: [...s.unlockedAreas, areaId],
      toast: `${area.name} unlocked! ${area.emoji}`,
    }));
    if (areaId === 'beach' || areaId === 'garden' || areaId === 'observatory') {
      const special =
        areaId === 'beach' ? 'seafoam' : areaId === 'garden' ? 'blossomkin' : 'starnibble';
      const egg = createStarterEgg(special);
      set((s) => ({ eggs: [...s.eggs, egg] }));
    }
    audio.play('success');
    get().spawnParticles('confetti', 50, 40, 24);
    get().spawnParticles('star', 50, 35, 12);
    get().celebrate(`${area.emoji} ${area.name}!`);
    get().persist();
    return true;
  },

  buyFood: (foodId) => {
    const food = FOODS.find((f) => f.id === foodId);
    if (!food || !get().spendCoins(food.cost)) {
      set({ toast: 'Not enough coins!' });
      return false;
    }
    set((s) => ({
      inventory: {
        ...s.inventory,
        food: {
          ...s.inventory.food,
          [foodId]: (s.inventory.food[foodId] ?? 0) + 1,
        },
      },
      toast: `Got ${food.name}! ${food.emoji}`,
    }));
    audio.play('coin');
    get().persist();
    return true;
  },

  buyToy: (toyId) => {
    const toy = TOYS.find((t) => t.id === toyId);
    if (!toy || !get().spendCoins(toy.cost)) {
      set({ toast: 'Not enough coins!' });
      return false;
    }
    set((s) => ({
      inventory: {
        ...s.inventory,
        toys: {
          ...s.inventory.toys,
          [toyId]: (s.inventory.toys[toyId] ?? 0) + 1,
        },
      },
      toast: `Got ${toy.name}! ${toy.emoji}`,
    }));
    audio.play('coin');
    get().persist();
    return true;
  },

  claimDaily: () => {
    const today = todayKey();
    if (get().daily.lastClaimDate === today) return;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
    const streak = get().daily.lastClaimDate === yKey ? get().daily.streak + 1 : 1;
    const coins = 20 + streak * 5;
    const stars = streak % 7 === 0 ? 2 : streak % 3 === 0 ? 1 : 0;
    set((s) => ({
      daily: { lastClaimDate: today, streak },
      coins: s.coins + coins,
      stars: s.stars + stars,
      showDaily: false,
      toast: `Day ${streak}! +${coins} coins${stars ? ` +${stars}⭐` : ''}`,
    }));
    audio.play('gift');
    get().spawnParticles('coin', 50, 40, 12);
    get().persist();
  },

  openGiftBox: () => {
    if (Date.now() < get().giftBoxReadyAt) return;
    const roll = Math.random();
    let toast = '';
    let bigWin = false;
    if (roll < 0.18) {
      const mascotEggs = [
        'blushcloud',
        'mintgleam',
        'skysoft',
        'nightgleam',
        'roseshade',
      ] as const;
      const speciesId =
        Math.random() < 0.45
          ? mascotEggs[Math.floor(Math.random() * mascotEggs.length)]
          : undefined;
      const egg = createStarterEgg(speciesId);
      set((s) => ({ eggs: [...s.eggs, egg] }));
      toast = speciesId ? `Mascot egg! ✨🥚` : 'Mystery egg! 🥚';
      bigWin = true;
    } else if (roll < 0.42) {
      set((s) => ({ stars: s.stars + 1 }));
      toast = '+1 Star! ⭐';
      bigWin = true;
    } else {
      const coins = 30 + Math.floor(Math.random() * 50);
      set((s) => ({ coins: s.coins + coins }));
      toast = `+${coins} coins! 💰`;
    }
    if (Math.random() < 0.3) {
      const locked = FASHION_ITEMS.filter((i) => !get().unlockedFashion.includes(i.id));
      if (locked.length) {
        const item = locked[Math.floor(Math.random() * locked.length)];
        set((s) => ({ unlockedFashion: [...s.unlockedFashion, item.id] }));
        toast += ` + ${item.preview}`;
        bigWin = true;
      }
    }
    set({
      giftBoxReadyAt: Date.now() + 4 * 60_000,
      showGift: false,
      toast,
    });
    audio.play('gift');
    get().spawnParticles('confetti', 50, 45, 26);
    get().spawnParticles('star', 50, 40, 10);
    get().spawnParticles('coin', 50, 48, 8);
    if (bigWin) get().celebrate(toast);
    get().persist();
  },

  completeOnboarding: () => {
    // Give first egg if none
    if (get().eggs.length === 0 && get().pets.length === 0) {
      get().addStarterEgg();
    }
    set({ onboardingComplete: true, tutorialStep: 99, screen: 'main' });
    audio.startMusic('main');
    get().persist();
  },

  setTutorialStep: (tutorialStep) => set({ tutorialStep }),

  setMiniGame: (activeMiniGame) => set({ activeMiniGame, screen: activeMiniGame ? 'minigames' : 'main' }),

  awardMiniGame: (coins, stars = 0, eggChance = 0) => {
    set((s) => ({ coins: s.coins + coins, stars: s.stars + stars }));
    let msg = `You won ${coins} coins!${stars ? ` +${stars}⭐` : ''}`;
    if (eggChance > 0 && Math.random() < eggChance) {
      const egg = createStarterEgg();
      set((s) => ({ eggs: [...s.eggs, egg] }));
      msg = `Won ${coins} coins + a surprise egg! 🥚`;
    }
    set({ toast: msg });
    audio.play('success');
    get().spawnParticles('coin', 50, 40, 14);
    get().spawnParticles('confetti', 50, 42, 16);
    get().spawnParticles('star', 50, 35, 6);
    if (coins >= 40 || stars > 0) get().celebrate(msg);
    get().persist();
  },

  updateSettings: (partial) => {
    set((s) => {
      const settings = { ...s.settings, ...partial };
      audio.setMuted(settings.muted);
      audio.setMusicVolume(settings.musicVolume);
      audio.setSfxVolume(settings.sfxVolume);
      return { settings };
    });
    get().persist();
  },

  resetGame: () => {
    const fresh = createDefaultState();
    set({
      ...fresh,
      screen: 'title',
      particles: [],
      toast: null,
      activeMiniGame: null,
      mergeSlotA: null,
      mergeSlotB: null,
    });
    saveGame(fresh);
  },

  setCareTab: (careTab) => set({ careTab }),
  setShowDaily: (showDaily) => set({ showDaily }),
  setShowGift: (showGift) => set({ showGift }),
  setShowSettings: (showSettings) => set({ showSettings }),
  setMergeAnimating: (mergeAnimating) => set({ mergeAnimating }),
}));

// Auto-persist periodically
if (typeof window !== 'undefined') {
  setInterval(() => {
    const s = useGameStore.getState();
    if (s.onboardingComplete && s.screen !== 'loading' && s.screen !== 'title') {
      s.persist();
    }
  }, 15_000);
}

// Re-export eggs type for consumers
export type { EggInstance };
