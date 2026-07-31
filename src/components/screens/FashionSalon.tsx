/** Premium fashion & makeup salon with live layered preview */
import { useMemo, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { PuffkinSprite } from '../pet/PuffkinSprite';
import { CurrencyBar } from '../ui/CurrencyBar';
import { BottomNav } from '../ui/BottomNav';
import { FASHION_ITEMS } from '../../data/items';
import type { FashionSlot } from '../../types/game';
import { RARITY_COLORS } from '../../data/puffkins';
import { motion, AnimatePresence } from 'framer-motion';

const GROUPS: {
  id: string;
  label: string;
  emoji: string;
  slots: { id: FashionSlot; label: string; emoji: string }[];
}[] = [
  {
    id: 'style',
    label: 'Style',
    emoji: '👗',
    slots: [
      { id: 'hat', label: 'Hats', emoji: '🎩' },
      { id: 'glasses', label: 'Glasses', emoji: '👓' },
      { id: 'outfit', label: 'Outfits', emoji: '👗' },
      { id: 'accessory', label: 'Extras', emoji: '✨' },
    ],
  },
  {
    id: 'makeup',
    label: 'Makeup',
    emoji: '💄',
    slots: [
      { id: 'eyeshadow', label: 'Shadow', emoji: '🌸' },
      { id: 'eyeliner', label: 'Liner', emoji: '✏️' },
      { id: 'blush', label: 'Blush', emoji: '💗' },
      { id: 'lipstick', label: 'Lips', emoji: '💋' },
      { id: 'facePaint', label: 'Paint', emoji: '🦋' },
    ],
  },
  {
    id: 'color',
    label: 'Color',
    emoji: '🎨',
    slots: [{ id: 'colorVariant', label: 'Fur Hue', emoji: '🌈' }],
  },
];

export function FashionSalon() {
  const pets = useGameStore((s) => s.pets);
  const selectedPetId = useGameStore((s) => s.selectedPetId);
  const selectPet = useGameStore((s) => s.selectPet);
  const applyFashion = useGameStore((s) => s.applyFashion);
  const buyFashion = useGameStore((s) => s.buyFashion);
  const unlockedFashion = useGameStore((s) => s.unlockedFashion);
  const saveOutfit = useGameStore((s) => s.saveOutfit);
  const setScreen = useGameStore((s) => s.setScreen);
  const spawnParticles = useGameStore((s) => s.spawnParticles);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);

  const [groupId, setGroupId] = useState('style');
  const group = GROUPS.find((g) => g.id === groupId) ?? GROUPS[0];
  const [slot, setSlot] = useState<FashionSlot>(group.slots[0].id);

  const pet = pets.find((p) => p.instanceId === selectedPetId) ?? pets[0];

  const items = useMemo(
    () => FASHION_ITEMS.filter((i) => i.slot === slot),
    [slot],
  );

  const equippedCount = pet
    ? Object.values(pet.fashion).filter(Boolean).length
    : 0;

  if (!pet) {
    return (
      <div className="screen fashion-screen">
        <header className="room-header">
          <button className="btn btn-ghost btn-sm" onClick={() => setScreen('main')}>
            ← Home
          </button>
          <CurrencyBar />
        </header>
        <div className="empty-room">
          <p>Hatch a Puffkin to dress them up!</p>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="screen fashion-screen salon-v2">
      <header className="room-header">
        <button className="btn btn-ghost btn-sm" onClick={() => setScreen('main')}>
          ← Home
        </button>
        <CurrencyBar />
      </header>

      <h2 className="screen-title">Glam Salon ✨</h2>
      <p className="screen-sub">Makeup · fashion · live preview</p>

      <div className="fashion-preview salon-preview">
        <div className="salon-stage-glow" />
        <div className="care-stage salon-stage">
          <PuffkinSprite
            speciesId={pet.speciesId}
            stage={pet.stage === 'egg' ? 'baby' : pet.stage}
            fashion={pet.fashion}
            companionId={pet.companionId}
            size={180}
            showName
            name={pet.name}
            reducedMotion={reducedMotion}
          />
        </div>
        <div className="fashion-meta">
          <span className="look-chip">{equippedCount} pieces on</span>
        </div>
        <div className="fashion-quick">
          <button
            className="btn btn-soft btn-sm"
            onClick={() => {
              (Object.keys(pet.fashion) as (keyof typeof pet.fashion)[]).forEach((k) =>
                applyFashion(pet.instanceId, k, undefined),
              );
              spawnParticles('sparkle', 50, 45, 8);
            }}
          >
            Clear All
          </button>
          <button
            className="btn btn-mint btn-sm"
            onClick={() => {
              saveOutfit(`Look ${Date.now() % 1000}`, { ...pet.fashion });
              spawnParticles('heart', 50, 45, 10);
              spawnParticles('glow', 50, 40, 6);
            }}
          >
            Save Look 💕
          </button>
        </div>
      </div>

      {pets.length > 1 && (
        <div className="pet-switcher">
          {pets.map((p) => (
            <button
              key={p.instanceId}
              className={`switch-chip ${p.instanceId === pet.instanceId ? 'active' : ''}`}
              onClick={() => selectPet(p.instanceId)}
            >
              <PuffkinSprite
                speciesId={p.speciesId}
                stage={p.stage}
                fashion={p.fashion}
                size={42}
                bounce={false}
                reducedMotion
              />
            </button>
          ))}
        </div>
      )}

      {/* Top-level Style / Makeup / Color */}
      <div className="salon-groups">
        {GROUPS.map((g) => (
          <motion.button
            key={g.id}
            className={`salon-group ${groupId === g.id ? 'active' : ''}`}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              setGroupId(g.id);
              setSlot(g.slots[0].id);
            }}
          >
            <span>{g.emoji}</span>
            <span>{g.label}</span>
          </motion.button>
        ))}
      </div>

      <div className="slot-tabs">
        {group.slots.map((s) => (
          <motion.button
            key={s.id}
            className={`slot-tab ${slot === s.id ? 'active' : ''}`}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSlot(s.id)}
            title={s.label}
          >
            <span className="slot-emoji">{s.emoji}</span>
            <span className="slot-label">{s.label}</span>
          </motion.button>
        ))}
      </div>

      <div className="care-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={slot}
            className="item-grid fashion-grid"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <motion.button
              className="item-card"
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                applyFashion(pet.instanceId, slot, undefined);
                spawnParticles('sparkle', 50, 42, 4);
              }}
            >
              <span className="item-emoji">🚫</span>
              <span className="item-name">None</span>
            </motion.button>
            {items.map((item) => {
              const unlocked = unlockedFashion.includes(item.id);
              const equipped = pet.fashion[slot] === item.id;
              return (
                <motion.button
                  key={item.id}
                  className={`item-card ${equipped ? 'equipped' : ''} ${!unlocked ? 'locked' : ''}`}
                  style={{
                    borderColor: equipped ? undefined : RARITY_COLORS[item.rarity],
                    boxShadow: equipped
                      ? `0 0 0 3px ${RARITY_COLORS[item.rarity]}55, 0 8px 20px rgba(140,100,160,0.2)`
                      : undefined,
                  }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    if (!unlocked) {
                      if (buyFashion(item.id)) {
                        applyFashion(pet.instanceId, slot, item.id);
                        spawnParticles('sparkle', 50, 40, 12);
                        spawnParticles('glow', 50, 42, 6);
                      }
                    } else {
                      applyFashion(pet.instanceId, slot, item.id);
                      spawnParticles('sparkle', 50, 42, 8);
                      if (groupId === 'makeup') {
                        spawnParticles('heart', 48, 40, 4);
                      }
                    }
                  }}
                >
                  <span className="item-emoji">{item.preview}</span>
                  <span className="item-name">{item.name}</span>
                  {item.colors[0] && (
                    <span
                      className="color-swatch"
                      style={{ background: item.colors[0] }}
                      aria-hidden
                    />
                  )}
                  <span className="item-meta">
                    {unlocked
                      ? equipped
                        ? 'On ✨'
                        : 'Try on'
                      : item.currency === 'stars'
                        ? `⭐${item.cost}`
                        : `🪙${item.cost}`}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <BottomNav />
    </div>
  );
}

export default FashionSalon;
