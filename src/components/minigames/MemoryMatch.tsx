/** Simple memory matching for kids */
import { useMemo, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { audio } from '../../systems/audio';

interface Props {
  onClose: () => void;
}

interface Card {
  id: number;
  emoji: string;
  flipped: boolean;
  matched: boolean;
}

const EMOJIS = ['☁️', '🌸', '🍪', '⭐', '🎈', '🐰'];

function shuffleDeck(): Card[] {
  const pairs = [...EMOJIS, ...EMOJIS].map((emoji, i) => ({
    id: i,
    emoji,
    flipped: false,
    matched: false,
  }));
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs;
}

export function MemoryMatch({ onClose }: Props) {
  const award = useGameStore((s) => s.awardMiniGame);
  const initial = useMemo(() => shuffleDeck(), []);
  const [cards, setCards] = useState<Card[]>(initial);
  const [open, setOpen] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [lock, setLock] = useState(false);

  const flip = (id: number) => {
    if (lock || won) return;
    const card = cards.find((c) => c.id === id);
    if (!card || card.flipped || card.matched) return;
    if (open.length >= 2) return;

    audio.play('tap');
    const nextOpen = [...open, id];
    setCards((cs) => cs.map((c) => (c.id === id ? { ...c, flipped: true } : c)));
    setOpen(nextOpen);

    if (nextOpen.length < 2) return;

    setLock(true);
    setMoves((m) => m + 1);
    const [aId, bId] = nextOpen;

    setTimeout(() => {
      setCards((cs) => {
        const a = cs.find((c) => c.id === aId);
        const b = cs.find((c) => c.id === bId);
        if (!a || !b) return cs;

        if (a.emoji === b.emoji) {
          audio.play('happy');
          const updated = cs.map((c) =>
            c.id === aId || c.id === bId ? { ...c, matched: true, flipped: true } : c,
          );
          if (updated.every((c) => c.matched)) {
            setWon(true);
            const coins = Math.max(20, 60 - moves * 2);
            award(coins, moves < 12 ? 1 : 0, 0.08);
            audio.play('success');
          }
          return updated;
        }

        audio.play('soft');
        return cs.map((c) =>
          c.id === aId || c.id === bId ? { ...c, flipped: false } : c,
        );
      });
      setOpen([]);
      setLock(false);
    }, 650);
  };

  return (
    <div className="screen minigame-screen memory-match">
      <div className="mg-hud">
        <button className="btn btn-ghost btn-sm" onClick={onClose}>
          ✕
        </button>
        <span className="mg-score">Moves: {moves}</span>
      </div>
      <div className="memory-grid">
        {cards.map((c) => (
          <button
            key={c.id}
            className={`memory-card ${c.flipped || c.matched ? 'open' : ''} ${c.matched ? 'matched' : ''}`}
            onClick={() => flip(c.id)}
          >
            {c.flipped || c.matched ? c.emoji : '❓'}
          </button>
        ))}
      </div>
      {won && (
        <div className="mg-end">
          <h2>You matched them all! 🎉</h2>
          <button className="btn btn-primary" onClick={onClose}>
            Collect
          </button>
        </div>
      )}
    </div>
  );
}

export default MemoryMatch;
