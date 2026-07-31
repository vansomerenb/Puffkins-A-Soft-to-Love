/** Premium care interface with big feedback */
import { useGameStore } from '../../store/gameStore';
import { PuffkinSprite } from '../pet/PuffkinSprite';
import { NeedsBar, moodFromNeeds } from '../ui/NeedsBar';
import { CurrencyBar } from '../ui/CurrencyBar';
import { BottomNav } from '../ui/BottomNav';
import { FOODS, TOYS } from '../../data/items';
import { getSpecies } from '../../data/puffkins';
import { motion } from 'framer-motion';

export function CarePanel() {
  const pets = useGameStore((s) => s.pets);
  const selectedPetId = useGameStore((s) => s.selectedPetId);
  const selectPet = useGameStore((s) => s.selectPet);
  const careTab = useGameStore((s) => s.careTab);
  const setCareTab = useGameStore((s) => s.setCareTab);
  const feedPet = useGameStore((s) => s.feedPet);
  const playWithPet = useGameStore((s) => s.playWithPet);
  const cleanPet = useGameStore((s) => s.cleanPet);
  const petPet = useGameStore((s) => s.petPet);
  const inventory = useGameStore((s) => s.inventory);
  const buyFood = useGameStore((s) => s.buyFood);
  const buyToy = useGameStore((s) => s.buyToy);
  const setScreen = useGameStore((s) => s.setScreen);
  const lastReaction = useGameStore((s) => s.lastReaction);

  const pet = pets.find((p) => p.instanceId === selectedPetId) ?? pets[0];

  if (!pet) {
    return (
      <div className="screen care-screen">
        <header className="room-header">
          <button className="btn btn-ghost btn-sm" onClick={() => setScreen('main')}>← Home</button>
          <CurrencyBar />
        </header>
        <div className="empty-room">
          <p>Hatch a Puffkin first to care for them!</p>
          <button className="btn btn-primary" onClick={() => setScreen('main')}>Go Home</button>
        </div>
        <BottomNav />
      </div>
    );
  }

  if (selectedPetId !== pet.instanceId) {
    selectPet(pet.instanceId);
  }

  const species = getSpecies(pet.speciesId);
  const mood = moodFromNeeds(pet.needs);

  return (
    <div className="screen care-screen">
      <header className="room-header">
        <button className="btn btn-ghost btn-sm" onClick={() => setScreen('main')}>← Home</button>
        <CurrencyBar />
      </header>

      <div className="care-hero">
        <div className="care-stage">
          {lastReaction && (
            <span className="reaction-burst" key={String(pet.lastCaredAt) + lastReaction}>
              {lastReaction}
            </span>
          )}
          <PuffkinSprite
            speciesId={pet.speciesId}
            stage={pet.stage}
            fashion={pet.fashion}
            companionId={pet.companionId}
            size={160}
            mood={mood}
            onClick={() => petPet(pet.instanceId)}
            showName
            name={pet.name}
            celebrate={mood === 'happy'}
          />
        </div>
        <NeedsBar needs={pet.needs} />
        {pet.stage === 'baby' && (
          <div className="growth-bar">
            <span>🌱 Growing up… {Math.round(pet.growthPoints)}%</span>
            <div className="need-track">
              <div
                className="need-fill"
                style={{
                  width: `${pet.growthPoints}%`,
                  background: 'linear-gradient(90deg, #C9A0DC, #FFB6C8, #FFE566)',
                }}
              />
            </div>
          </div>
        )}
        {pet.stage === 'adult' && (
          <p className="personality">✨ Grown-up · ready to merge!</p>
        )}
        <p className="personality">{species.personality}</p>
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

      <div className="care-tabs">
        {(['feed', 'play', 'clean', 'pet'] as const).map((tab) => (
          <motion.button
            key={tab}
            className={`care-tab ${careTab === tab ? 'active' : ''}`}
            whileTap={{ scale: 0.92 }}
            onClick={() => setCareTab(tab)}
          >
            {tab === 'feed' && '🍪 Feed'}
            {tab === 'play' && '🎾 Play'}
            {tab === 'clean' && '🛁 Clean'}
            {tab === 'pet' && '🤚 Pet'}
          </motion.button>
        ))}
      </div>

      <div className="care-content">
        {careTab === 'feed' && (
          <div className="item-grid">
            {FOODS.map((f) => {
              const count = inventory.food[f.id] ?? 0;
              return (
                <motion.button
                  key={f.id}
                  className="item-card"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    if (count > 0) feedPet(pet.instanceId, f.id);
                    else buyFood(f.id);
                  }}
                >
                  <span className="item-emoji">{f.emoji}</span>
                  <span className="item-name">{f.name}</span>
                  <span className="item-meta">
                    {count > 0 ? `×${count} · Feed!` : `🪙${f.cost}`}
                  </span>
                </motion.button>
              );
            })}
          </div>
        )}

        {careTab === 'play' && (
          <div className="item-grid">
            {TOYS.map((t) => {
              const count = inventory.toys[t.id] ?? 0;
              return (
                <motion.button
                  key={t.id}
                  className="item-card"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    if (count > 0) playWithPet(pet.instanceId, t.id);
                    else buyToy(t.id);
                  }}
                >
                  <span className="item-emoji">{t.emoji}</span>
                  <span className="item-name">{t.name}</span>
                  <span className="item-meta">
                    {count > 0 ? 'Play!' : `🪙${t.cost}`}
                  </span>
                </motion.button>
              );
            })}
          </div>
        )}

        {careTab === 'clean' && (
          <div className="care-action-big">
            <motion.button
              className="btn btn-primary btn-xl"
              whileTap={{ scale: 0.94 }}
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              onClick={() => cleanPet(pet.instanceId)}
            >
              🛁 Bubble Bath!
            </motion.button>
            <p>Soft bubbles make Puffkins sparkle with joy.</p>
          </div>
        )}

        {careTab === 'pet' && (
          <div className="care-action-big">
            <motion.button
              className="btn btn-primary btn-xl"
              whileTap={{ scale: 0.94 }}
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 1.3, repeat: Infinity }}
              onClick={() => petPet(pet.instanceId)}
            >
              🤚 Give Snuggles
            </motion.button>
            <p>Tap your friend for endless soft pets!</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}

export default CarePanel;
