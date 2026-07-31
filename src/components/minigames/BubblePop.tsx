/** Pop floating bubbles against the clock */
import { useEffect, useState, useRef } from 'react';
import { useGameStore } from '../../store/gameStore';
import { audio } from '../../systems/audio';
import { motion } from 'framer-motion';

interface Bubble {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

interface Props {
  onClose: () => void;
}

const COLORS = ['#A8D8EA', '#FFB6C1', '#B8E0D2', '#FFEAA7', '#C9A0DC', '#FFDAC1'];

export function BubblePop({ onClose }: Props) {
  const award = useGameStore((s) => s.awardMiniGame);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(25);
  const [done, setDone] = useState(false);
  const idRef = useRef(0);
  const scoreRef = useRef(0);

  useEffect(() => {
    const spawn = setInterval(() => {
      if (done) return;
      idRef.current++;
      setBubbles((b) => [
        ...b.slice(-14),
        {
          id: idRef.current,
          x: 10 + Math.random() * 80,
          y: 20 + Math.random() * 55,
          size: 40 + Math.random() * 40,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        },
      ]);
    }, 450);
    return () => clearInterval(spawn);
  }, [done]);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => {
      setTime((tm) => {
        if (tm <= 1) {
          setDone(true);
          award(Math.min(90, 10 + scoreRef.current * 2), scoreRef.current > 25 ? 1 : 0);
          return 0;
        }
        return tm - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [done, award]);

  const pop = (id: number) => {
    setBubbles((b) => b.filter((x) => x.id !== id));
    scoreRef.current += 1;
    setScore(scoreRef.current);
    audio.play('pop');
  };

  return (
    <div className="screen minigame-screen bubble-pop">
      <div className="mg-hud">
        <button className="btn btn-ghost btn-sm" onClick={onClose}>✕</button>
        <span className="mg-score">🫧 {score}</span>
        <span className="mg-score">⏱️ {time}s</span>
      </div>
      <div className="mg-stage bubble-stage">
        {bubbles.map((b) => (
          <motion.button
            key={b.id}
            className="bubble"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              width: b.size,
              height: b.size,
              background: b.color,
            }}
            initial={{ scale: 0 }}
            animate={{ scale: 1, y: [0, -8, 0] }}
            transition={{ y: { duration: 2, repeat: Infinity } }}
            onClick={() => pop(b.id)}
          />
        ))}
      </div>
      {done && (
        <div className="mg-end">
          <h2>Popped {score}!</h2>
          <button className="btn btn-primary" onClick={onClose}>Yay!</button>
        </div>
      )}
    </div>
  );
}

export default BubblePop;
