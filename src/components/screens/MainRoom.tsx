/** Cozy hub room — layered scenery, ambient life, premium polish */
import { useGameStore } from '../../store/gameStore';
import { PuffkinSprite } from '../pet/PuffkinSprite';
import { EggSprite } from '../pet/EggSprite';
import { CurrencyBar } from '../ui/CurrencyBar';
import { NeedsBar, moodFromNeeds } from '../ui/NeedsBar';
import { BottomNav } from '../ui/BottomNav';
import { AmbientMotes } from '../ui/AmbientMotes';
import { AREAS } from '../../data/items';
import { motion, AnimatePresence } from 'framer-motion';
import { audio } from '../../systems/audio';

export function MainRoom() {
  const pets = useGameStore((s) => s.pets);
  const eggs = useGameStore((s) => s.eggs);
  const selectedPetId = useGameStore((s) => s.selectedPetId);
  const selectPet = useGameStore((s) => s.selectPet);
  const tapEgg = useGameStore((s) => s.tapEgg);
  const setScreen = useGameStore((s) => s.setScreen);
  const unlockedAreas = useGameStore((s) => s.unlockedAreas);
  const unlockArea = useGameStore((s) => s.unlockArea);
  const goToArea = useGameStore((s) => s.goToArea);
  const petPet = useGameStore((s) => s.petPet);
  const giftBoxReadyAt = useGameStore((s) => s.giftBoxReadyAt);
  const openGiftBox = useGameStore((s) => s.openGiftBox);
  const showGift = useGameStore((s) => s.showGift);
  const showDaily = useGameStore((s) => s.showDaily);
  const claimDaily = useGameStore((s) => s.claimDaily);
  const setShowDaily = useGameStore((s) => s.setShowDaily);
  const daily = useGameStore((s) => s.daily);
  const addStarterEgg = useGameStore((s) => s.addStarterEgg);
  const coins = useGameStore((s) => s.coins);
  const lastReaction = useGameStore((s) => s.lastReaction);
  const spawnParticles = useGameStore((s) => s.spawnParticles);

  const selected = pets.find((p) => p.instanceId === selectedPetId);
  const giftReady = Date.now() >= giftBoxReadyAt || showGift;
  const portals = AREAS.filter((a) => a.id !== 'main-room');

  const needsAttention = (hunger: number, happiness: number, energy: number) =>
    hunger < 35 || happiness < 35 || energy < 30;

  return (
    <div className="screen main-room">
      <div className="room-bg main-bg">
        <div className="room-wall" />
        <div className="room-floor" />
        <div className="room-decor window" />
        <div className="room-decor plant">🪴</div>
        <div className="room-decor plant-right">🌸</div>
        <div className="room-decor shelf">📚🧸🎀</div>
        <div className="room-decor lamp">💡</div>
        <div className="room-decor rug" />
        <div className="room-decor cushion">🪑</div>
        <div className="room-decor pillow">☁️</div>
        <AmbientMotes count={10} />
      </div>

      <header className="room-header">
        <CurrencyBar />
      </header>

      <div className="room-stage">
        {pets.map((pet, i) => {
          const needy = needsAttention(pet.needs.hunger, pet.needs.happiness, pet.needs.energy);
          const col = i % 4;
          const row = Math.floor(i / 4) % 2;
          return (
            <div
              key={pet.instanceId}
              className="room-entity"
              style={{
                left: `${14 + col * 22 + (pet.x % 8)}%`,
                bottom: `${16 + row * 12 + (i % 3) * 3}%`,
                zIndex: selectedPetId === pet.instanceId ? 6 : 2 + row,
              }}
            >
              {needy && <span className="attention-dot" />}
              {selectedPetId === pet.instanceId && lastReaction && (
                <span className="reaction-burst" key={lastReaction + pet.lastCaredAt}>
                  {lastReaction}
                </span>
              )}
              <PuffkinSprite
                speciesId={pet.speciesId}
                stage={pet.stage}
                fashion={pet.fashion}
                companionId={pet.companionId}
                size={pet.stage === 'baby' ? 92 : 118}
                mood={moodFromNeeds(pet.needs)}
                selected={selectedPetId === pet.instanceId}
                showName={selectedPetId === pet.instanceId}
                name={pet.name}
                onClick={() => {
                  selectPet(pet.instanceId);
                  petPet(pet.instanceId);
                  audio.play('bounce');
                  spawnParticles('heart', 20 + col * 22, 55 - row * 8, 5);
                }}
              />
            </div>
          );
        })}

        {eggs.map((egg, i) => (
          <div
            key={egg.instanceId}
            className="room-entity"
            style={{
              left: `${18 + i * 16}%`,
              bottom: `${10 + (i % 2) * 5}%`,
              zIndex: 4,
            }}
          >
            <EggSprite
              color={egg.color}
              pattern={egg.pattern}
              hatchProgress={egg.hatchProgress}
              size={82}
              onTap={() => {
                tapEgg(egg.instanceId);
                spawnParticles('sparkle', 18 + i * 16, 70, 6, egg.color);
              }}
            />
          </div>
        ))}

        {pets.length === 0 && eggs.length === 0 && (
          <div className="empty-room">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ fontSize: 48 }}
            >
              🥚
            </motion.div>
            <p>Your soft nest is waiting…</p>
            <button className="btn btn-primary btn-lg" onClick={() => addStarterEgg()}>
              Get a Soft Egg ✨
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="selected-panel"
            initial={{ y: 28, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
          >
            <NeedsBar needs={selected.needs} compact />
            <div className="selected-actions">
              <button className="btn btn-primary btn-sm" onClick={() => setScreen('care')}>
                Care 💕
              </button>
              <button className="btn btn-soft btn-sm" onClick={() => setScreen('fashion')}>
                Dress 👗
              </button>
              <button className="btn btn-soft btn-sm" onClick={() => setScreen('merge')}>
                Merge 🔮
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="area-strip">
        {portals.map((area) => {
          const unlocked = unlockedAreas.includes(area.id);
          return (
            <motion.button
              key={area.id}
              className={`area-chip ${unlocked ? 'unlocked' : 'locked'}`}
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                if (unlocked) goToArea(area.id);
                else unlockArea(area.id);
              }}
            >
              <span>{area.emoji}</span>
              <span className="area-chip-name">{area.name}</span>
              {!unlocked && <span className="area-cost">🪙{area.unlockCost}</span>}
            </motion.button>
          );
        })}
      </div>

      <motion.button
        className={`gift-box ${giftReady ? 'ready' : ''}`}
        onClick={() => giftReady && openGiftBox()}
        aria-label="Gift box"
        whileTap={{ scale: 0.9 }}
        animate={giftReady ? { scale: [1, 1.08, 1] } : {}}
        transition={giftReady ? { duration: 0.8, repeat: Infinity } : {}}
      >
        🎁
        {giftReady && <span className="gift-pulse" />}
      </motion.button>

      <button
        className="quick-egg-btn"
        onClick={() => {
          if (coins >= 50) {
            useGameStore.getState().spendCoins(50);
            addStarterEgg();
            useGameStore.getState().setToast('Soft egg arrived! 🥚');
            spawnParticles('sparkle', 15, 20, 8);
          } else {
            useGameStore.getState().setToast('Need 50 coins for an egg');
          }
        }}
      >
        🥚 +50
      </button>

      {showDaily && (
        <div className="modal-backdrop" onClick={() => setShowDaily(false)}>
          <motion.div
            className="modal daily-modal"
            initial={{ scale: 0.75, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-emoji">🌞</div>
            <h2>Daily Soft Gift</h2>
            <p style={{ fontWeight: 700, color: 'var(--ink-soft)' }}>
              Streak: Day {daily.streak || 1} 🔥
            </p>
            <button className="btn btn-primary btn-xl" onClick={claimDaily}>
              Claim Rewards ✨
            </button>
          </motion.div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}

export default MainRoom;
