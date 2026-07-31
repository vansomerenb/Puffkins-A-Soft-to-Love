/** Magical merge machine — swirl, sparkles, egg reveal celebration */
import { useGameStore } from '../../store/gameStore';
import { PuffkinSprite } from '../pet/PuffkinSprite';
import { EggSprite } from '../pet/EggSprite';
import { CurrencyBar } from '../ui/CurrencyBar';
import { BottomNav } from '../ui/BottomNav';
import { motion, AnimatePresence } from 'framer-motion';
import { getSpecies } from '../../data/puffkins';

export function MergeMachine() {
  const pets = useGameStore((s) => s.pets);
  const eggs = useGameStore((s) => s.eggs);
  const mergeSlotA = useGameStore((s) => s.mergeSlotA);
  const mergeSlotB = useGameStore((s) => s.mergeSlotB);
  const placeMergeSlot = useGameStore((s) => s.placeMergeSlot);
  const performMerge = useGameStore((s) => s.performMerge);
  const mergeAnimating = useGameStore((s) => s.mergeAnimating);
  const mergeResultEggId = useGameStore((s) => s.mergeResultEggId);
  const setScreen = useGameStore((s) => s.setScreen);
  const spawnParticles = useGameStore((s) => s.spawnParticles);

  const adults = pets.filter((p) => p.stage === 'adult');
  const petA = pets.find((p) => p.instanceId === mergeSlotA);
  const petB = pets.find((p) => p.instanceId === mergeSlotB);
  const canMerge = petA && petB && petA.instanceId !== petB.instanceId && !mergeAnimating;
  const resultEgg = eggs.find((e) => e.instanceId === mergeResultEggId);

  const pickForSlot = (slot: 'A' | 'B', id: string) => {
    if (slot === 'A' && id === mergeSlotB) return;
    if (slot === 'B' && id === mergeSlotA) return;
    placeMergeSlot(slot, id);
    spawnParticles('sparkle', slot === 'A' ? 30 : 70, 40, 4);
  };

  return (
    <div className="screen merge-screen">
      <header className="room-header">
        <button className="btn btn-ghost btn-sm back-btn" onClick={() => setScreen('main')}>
          ← Home
        </button>
        <CurrencyBar />
      </header>

      <h2 className="screen-title">Merge Machine 🔮</h2>
      <p className="screen-sub">Two grown-ups make a magical new egg!</p>

      <div className="merge-machine">
        <div className="merge-dome">
          <AnimatePresence>
            {mergeAnimating && (
              <>
                <motion.div
                  className="merge-fx"
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{
                    scale: [0.8, 1.4, 1.1],
                    opacity: [0.5, 1, 0.85],
                    rotate: [0, 200, 360],
                  }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  transition={{ duration: 2.2, ease: 'easeInOut' }}
                >
                  ✨💫⭐💖
                </motion.div>
                <motion.div
                  style={{
                    position: 'absolute',
                    inset: '10%',
                    borderRadius: '50%',
                    border: '3px solid rgba(212,176,240,0.5)',
                    pointerEvents: 'none',
                    zIndex: 2,
                  }}
                  animate={{ scale: [0.6, 1.3], opacity: [0.8, 0], rotate: 180 }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </>
            )}
          </AnimatePresence>

          <div className="merge-slots">
            <motion.div
              className={`merge-slot ${petA ? 'filled' : ''}`}
              animate={mergeAnimating ? { x: [0, 30, 0], scale: [1, 0.7, 0] } : {}}
              transition={{ duration: 1.8 }}
            >
              {petA ? (
                <PuffkinSprite
                  speciesId={petA.speciesId}
                  fashion={petA.fashion}
                  size={104}
                  bounce={!mergeAnimating}
                  onClick={() => !mergeAnimating && placeMergeSlot('A', null)}
                />
              ) : (
                <span className="slot-plus">+</span>
              )}
              <span className="slot-label">Puffkin A</span>
            </motion.div>

            <motion.div
              className="merge-heart"
              animate={
                mergeAnimating
                  ? { scale: [1, 1.6, 1.2, 1.8], rotate: [0, 15, -15, 0] }
                  : canMerge
                    ? { scale: [1, 1.15, 1] }
                    : {}
              }
              transition={{ duration: mergeAnimating ? 2 : 1, repeat: mergeAnimating ? 0 : Infinity }}
            >
              💕
            </motion.div>

            <motion.div
              className={`merge-slot ${petB ? 'filled' : ''}`}
              animate={mergeAnimating ? { x: [0, -30, 0], scale: [1, 0.7, 0] } : {}}
              transition={{ duration: 1.8 }}
            >
              {petB ? (
                <PuffkinSprite
                  speciesId={petB.speciesId}
                  fashion={petB.fashion}
                  size={104}
                  bounce={!mergeAnimating}
                  onClick={() => !mergeAnimating && placeMergeSlot('B', null)}
                />
              ) : (
                <span className="slot-plus">+</span>
              )}
              <span className="slot-label">Puffkin B</span>
            </motion.div>
          </div>
        </div>

        <motion.button
          className="btn btn-primary btn-xl merge-btn"
          disabled={!canMerge}
          onClick={performMerge}
          animate={canMerge && !mergeAnimating ? { scale: [1, 1.06, 1] } : {}}
          transition={{ duration: 1.1, repeat: Infinity }}
          whileTap={canMerge ? { scale: 0.94 } : {}}
        >
          {mergeAnimating ? 'Merging magic… ✨' : 'Merge! 🔮'}
        </motion.button>
      </div>

      {/* Egg reveal celebration */}
      <AnimatePresence>
        {resultEgg && (
          <motion.div
            className="merge-result-banner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 16, delay: 0.1 }}
            >
              <EggSprite
                color={resultEgg.color}
                pattern={resultEgg.pattern}
                hatchProgress={resultEgg.hatchProgress}
                size={130}
              />
            </motion.div>
            <h2>New Egg Ready!</h2>
            <p style={{ fontWeight: 700, color: 'var(--ink-soft)', margin: 0 }}>
              Tap it at home to hatch a surprise friend
            </p>
            <button
              className="btn btn-primary btn-lg"
              onClick={() => setScreen('main')}
            >
              Go See! 🏠
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => useGameStore.setState({ mergeResultEggId: null })}
            >
              Merge more
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="merge-picker">
        <h3>Your grown-ups</h3>
        {adults.length === 0 ? (
          <p className="empty-hint">Care for baby Puffkins until they grow up! 🌱</p>
        ) : (
          <div className="picker-row">
            {adults.map((p) => {
              const sp = getSpecies(p.speciesId);
              const used = p.instanceId === mergeSlotA || p.instanceId === mergeSlotB;
              return (
                <motion.button
                  key={p.instanceId}
                  className={`picker-pet ${used ? 'used' : ''}`}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    if (used) {
                      if (p.instanceId === mergeSlotA) placeMergeSlot('A', null);
                      else placeMergeSlot('B', null);
                      return;
                    }
                    if (!mergeSlotA) pickForSlot('A', p.instanceId);
                    else if (!mergeSlotB) pickForSlot('B', p.instanceId);
                    else pickForSlot('A', p.instanceId);
                  }}
                >
                  <PuffkinSprite speciesId={p.speciesId} fashion={p.fashion} size={68} bounce={false} />
                  <span>{sp.name}</span>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}

export default MergeMachine;
