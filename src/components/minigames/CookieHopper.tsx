/** Jump across floating cookies – tap to hop */
import { useEffect, useRef, useState, useCallback } from 'react';
import { useGameStore } from '../../store/gameStore';
import { audio } from '../../systems/audio';

interface Props {
  onClose: () => void;
}

interface Plat {
  x: number;
  y: number;
  id: number;
}

export function CookieHopper({ onClose }: Props) {
  const award = useGameStore((s) => s.awardMiniGame);
  const [score, setScore] = useState(0);
  const [alive, setAlive] = useState(true);
  const [y, setY] = useState(55);
  const [platforms, setPlatforms] = useState<Plat[]>(() =>
    Array.from({ length: 6 }, (_, i) => ({
      x: 20 + i * 28,
      y: 50 + Math.sin(i) * 15,
      id: i,
    })),
  );
  const vy = useRef(0);
  const yRef = useRef(55);
  const platsRef = useRef(platforms);
  const scoreRef = useRef(0);
  const aliveRef = useRef(true);
  const awarded = useRef(false);

  useEffect(() => {
    platsRef.current = platforms;
  }, [platforms]);

  const jump = useCallback(() => {
    if (!aliveRef.current) return;
    vy.current = -2.6;
    audio.play('bounce');
  }, []);

  useEffect(() => {
    if (!alive) return;
    let raf = 0;
    let lastScoreTick = 0;

    const loop = (t: number) => {
      if (!aliveRef.current) return;

      vy.current += 0.11;
      yRef.current += vy.current;

      // Move platforms
      const moved = platsRef.current.map((p) => ({ ...p, x: p.x - 0.42 }));
      const maxX = Math.max(...moved.map((p) => p.x));
      platsRef.current = moved.map((p) =>
        p.x < -8
          ? { ...p, x: maxX + 22 + Math.random() * 10, y: 38 + Math.random() * 35 }
          : p,
      );
      setPlatforms([...platsRef.current]);

      // Collision
      const playerX = 25;
      for (const p of platsRef.current) {
        if (Math.abs(p.x - playerX) < 9 && Math.abs(yRef.current - p.y) < 7 && vy.current >= 0) {
          yRef.current = p.y - 5;
          vy.current = 0.05;
          if (t - lastScoreTick > 280) {
            lastScoreTick = t;
            scoreRef.current += 1;
            setScore(scoreRef.current);
          }
        }
      }

      setY(yRef.current);

      if (yRef.current > 96 || yRef.current < 2) {
        aliveRef.current = false;
        setAlive(false);
        if (!awarded.current) {
          awarded.current = true;
          const coins = Math.min(80, 10 + scoreRef.current * 2);
          award(coins, scoreRef.current > 20 ? 1 : 0, scoreRef.current > 30 ? 0.15 : 0);
          audio.play(scoreRef.current > 10 ? 'success' : 'soft');
        }
        return;
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [alive, award]);

  const restart = () => {
    scoreRef.current = 0;
    setScore(0);
    yRef.current = 55;
    vy.current = 0;
    setY(55);
    awarded.current = false;
    aliveRef.current = true;
    const fresh = Array.from({ length: 6 }, (_, i) => ({
      x: 20 + i * 28,
      y: 50 + Math.sin(i) * 15,
      id: i,
    }));
    platsRef.current = fresh;
    setPlatforms(fresh);
    setAlive(true);
  };

  return (
    <div className="screen minigame-screen cookie-hopper" onClick={jump} onTouchStart={jump}>
      <div className="mg-hud">
        <button
          className="btn btn-ghost btn-sm"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          ✕
        </button>
        <span className="mg-score">🍪 {score}</span>
      </div>
      <p className="mg-hint">{alive ? 'Tap to hop!' : 'Nice try!'}</p>
      <div className="mg-stage">
        {platforms.map((p) => (
          <div key={p.id} className="cookie-plat" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            🍪
          </div>
        ))}
        <div className="hopper-player" style={{ left: '25%', top: `${y}%` }}>
          ☁️
        </div>
      </div>
      {!alive && (
        <div className="mg-end">
          <h2>Score: {score}</h2>
          <button className="btn btn-primary" onClick={onClose}>
            Back
          </button>
          <button className="btn btn-soft" onClick={restart}>
            Again!
          </button>
        </div>
      )}
    </div>
  );
}

export default CookieHopper;
