/** Premium fashion salon with live preview */
import { useMemo, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { PuffkinSprite } from '../pet/PuffkinSprite';
import { CurrencyBar } from '../ui/CurrencyBar';
import { BottomNav } from '../ui/BottomNav';
import { FASHION_ITEMS } from '../../data/items';
import type { FashionSlot } from '../../types/game';
import { RARITY_COLORS } from '../../data/puffkins';
import { motion } from 'framer-motion';

const SLOTS: { id: FashionSlot; label: string; emoji: string }[] = [
  { id: 'hat', label: 'Hats', emoji: '🎩' },
  { id: 'glasses', label: 'Glasses', emoji: '👓' },
  { id: 'outfit', label: 'Outfits', emoji: '👗' },
  { id: 'accessory', label: 'Extras', emoji: '✨' },
  { id: 'facePaint', label: 'Face', emoji: '😊' },
  { id: 'colorVariant', label: 'Colors', emoji: '🎨' },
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
  const [slot, setSlot] = useState<FashionSlot>('hat');

  const pet = pets.find((p) => p.instanceId === selectedPetId) ?? pets[0];

  const items = useMemo(
    () => FASHION_ITEMS.filter((i) => i.slot === slot),
    [slot],
  );

  if (!pet) {
    return (
      <div className="screen fashion-screen">
        <header className="room-header">
          <button className="btn btn-ghost btn-sm" onClick={() => setScreen('main')}>← Home</button>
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
    <div className="screen fashion-screen">
      <header className="room-header">
        <button className="btn btn-ghost btn-sm" onClick={() => setScreen('main')}>← Home</button>
        <CurrencyBar />
      </header>

      <h2 className="screen-title">Fashion Salon 👗</h2>
      <p className="screen-sub">Tap items to try them on!</p>

      <div className="fashion-preview">
        <div className="care-stage">
          <PuffkinSprite
            speciesId={pet.speciesId}
            stage={pet.stage === 'egg' ? 'baby' : pet.stage}
            fashion={pet.fashion}
            companionId={pet.companionId}
            size={168}
            showName
            name={pet.name}
          />
        </div>
        <div className="fashion-quick">
          <button
            className="btn btn-soft btn-sm"
            onClick={() => {
              (Object.keys(pet.fashion) as (keyof typeof pet.fashion)[]).forEach((k) =>
                applyFashion(pet.instanceId, k, undefined),
              );
              spawnParticles('sparkle', 50, 45, 6);
            }}
          >
            Clear
          </button>
          <button
            className="btn btn-mint btn-sm"
            onClick={() => {
              saveOutfit(`Look ${Date.now() % 1000}`, { ...pet.fashion });
              spawnParticles('heart', 50, 45, 8);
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
              <PuffkinSprite speciesId={p.speciesId} stage={p.stage} fashion={p.fashion} size={42} bounce={false} />
            </button>
          ))}
        </div>
      )}

      <div className="slot-tabs">
        {SLOTS.map((s) => (
          <motion.button
            key={s.id}
            className={`slot-tab ${slot === s.id ? 'active' : ''}`}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSlot(s.id)}
            title={s.label}
          >
            {s.emoji}
          </motion.button>
        ))}
      </div>

      <div className="care-content">
        <div className="item-grid fashion-grid">
          <motion.button
            className="item-card"
            whileTap={{ scale: 0.92 }}
            onClick={() => applyFashion(pet.instanceId, slot, undefined)}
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
                style={{ borderColor: equipped ? undefined : RARITY_COLORS[item.rarity] }}
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  if (!unlocked) {
                    if (buyFashion(item.id)) {
                      applyFashion(pet.instanceId, slot, item.id);
                      spawnParticles('sparkle', 50, 40, 10);
                    }
                  } else {
                    applyFashion(pet.instanceId, slot, item.id);
                    spawnParticles('sparkle', 50, 42, 6);
                  }
                }}
              >
                <span className="item-emoji">{item.preview}</span>
                <span className="item-name">{item.name}</span>
                <span className="item-meta">
                  {unlocked
                    ? equipped
                      ? 'On ✨'
                      : 'Wear'
                    : item.currency === 'stars'
                      ? `⭐${item.cost}`
                      : `🪙${item.cost}`}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

export default FashionSalon;
