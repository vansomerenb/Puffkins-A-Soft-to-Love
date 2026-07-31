/** Premium collection album */
import { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { PuffkinSprite } from '../pet/PuffkinSprite';
import { CurrencyBar } from '../ui/CurrencyBar';
import { BottomNav } from '../ui/BottomNav';
import {
  PUFFKIN_SPECIES,
  RARITY_COLORS,
  RARITY_LABELS,
  getCompanion,
} from '../../data/puffkins';
import type { Rarity } from '../../types/game';
import { motion, AnimatePresence } from 'framer-motion';

const RARITIES: Rarity[] = ['common', 'rare', 'epic', 'legendary'];

export function CollectionBook() {
  const discovered = useGameStore((s) => s.discoveredSpecies);
  const pets = useGameStore((s) => s.pets);
  const totalHatches = useGameStore((s) => s.totalHatches);
  const totalMerges = useGameStore((s) => s.totalMerges);
  const setScreen = useGameStore((s) => s.setScreen);
  const [filter, setFilter] = useState<Rarity | 'all'>('all');
  const [selected, setSelected] = useState<string | null>(null);

  const list =
    filter === 'all'
      ? PUFFKIN_SPECIES
      : PUFFKIN_SPECIES.filter((s) => s.rarity === filter);

  const owned = discovered.length;
  const total = PUFFKIN_SPECIES.length;
  const detail = selected ? PUFFKIN_SPECIES.find((s) => s.id === selected) : null;
  const companion = detail ? getCompanion(detail.companionId) : null;
  const liveCount = detail
    ? pets.filter((p) => p.speciesId === detail.id).length
    : 0;
  const pct = Math.round((owned / total) * 100);

  return (
    <div className="screen collection-screen">
      <header className="room-header">
        <button className="btn btn-ghost btn-sm" onClick={() => setScreen('main')}>← Home</button>
        <CurrencyBar />
      </header>

      <h2 className="screen-title">Collection Book 📖</h2>
      <div className="collection-stats">
        <span className="stat-pill">Found {owned}/{total} · {pct}%</span>
        <span className="stat-pill">Hatched {totalHatches}</span>
        <span className="stat-pill">Merges {totalMerges}</span>
      </div>

      <div className="rarity-filters">
        <button
          className={`filter-chip ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        {RARITIES.map((r) => (
          <button
            key={r}
            className={`filter-chip ${filter === r ? 'active' : ''}`}
            style={{ ['--rc' as string]: RARITY_COLORS[r] }}
            onClick={() => setFilter(r)}
          >
            {RARITY_LABELS[r]}
          </button>
        ))}
      </div>

      <div className="collection-grid">
        {list.map((sp, i) => {
          const found = discovered.includes(sp.id);
          return (
            <motion.button
              key={sp.id}
              className={`collection-card ${found ? 'found' : 'unknown'}`}
              style={{ borderColor: RARITY_COLORS[sp.rarity] }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.4) }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setSelected(sp.id)}
            >
              {found ? (
                <PuffkinSprite speciesId={sp.id} size={76} bounce={false} />
              ) : (
                <div className="silhouette">❓</div>
              )}
              <span className="card-name">{found ? sp.name : '???'}</span>
              <span
                className="card-rarity"
                style={{ background: RARITY_COLORS[sp.rarity] }}
              >
                {RARITY_LABELS[sp.rarity]}
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {detail && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="modal detail-modal"
              initial={{ scale: 0.85, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              {discovered.includes(detail.id) ? (
                <>
                  <PuffkinSprite speciesId={detail.id} size={148} companionId={detail.companionId} />
                  <h2>{detail.name}</h2>
                  <p
                    className="rarity-badge"
                    style={{ background: RARITY_COLORS[detail.rarity] }}
                  >
                    {RARITY_LABELS[detail.rarity]}
                  </p>
                  <p style={{ fontWeight: 700 }}>{detail.personality}</p>
                  <p style={{ fontWeight: 800, color: 'var(--ink-soft)', textTransform: 'capitalize' }}>
                    Soft {detail.animal}-like · {detail.bodyShape} body · {detail.earStyle} ears
                  </p>
                  {companion && (
                    <p style={{ fontWeight: 800 }}>
                      Companion: {companion.emoji} {companion.name}
                    </p>
                  )}
                  <p className="muted">You have {liveCount} right now</p>
                </>
              ) : (
                <>
                  <div className="silhouette big">❓</div>
                  <h2>Mystery Puffkin</h2>
                  <p style={{ fontWeight: 700 }}>{detail.unlockHint ?? 'Keep merging and exploring!'}</p>
                  <p
                    className="rarity-badge"
                    style={{ background: RARITY_COLORS[detail.rarity] }}
                  >
                    {RARITY_LABELS[detail.rarity]}
                  </p>
                </>
              )}
              <button className="btn btn-primary" onClick={() => setSelected(null)}>
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}

export default CollectionBook;
