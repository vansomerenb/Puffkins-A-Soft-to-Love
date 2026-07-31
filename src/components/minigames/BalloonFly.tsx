/** Hold / tap to float, collect stars */
import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { audio } from '../../systems/audio';

interface Props {
  onClose: () => void;
}

export function BalloonFly({ onClose }: Props) {
  const award = useGameStore((s) => s.awardMiniGame);
  const [y, setY] = useState(50);
  const [stars, setStars] = useState<{ id: number; x: number; y: number }[]>([]);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [done, setDone] = useState(false);
  const lifting = useRef(false);
  const scoreRef = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    const spawn = setInterval(() => {
      if (done) return;
      idRef.current++;
      setStars((s) => [
        ...s.slice(-8),
        { id: idRef.current, x: 100, y: 15 + Math.random() * 70 },
      ]);
    }, 700);
    return () => clearInterval(spawn);
  }, [done]);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => {
      setTime((tm) => {
        if (tm <= 1) {
          setDone(true);
          award(Math.min(100, 15 + scoreRef.current * 3), scoreRef.current > 12 ? 1 : 0, 0.1);
          return 0;
        }
        return tm - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [done, award]);

  useEffect(() => {
    if (done) return;
    let raf = 0;
    const loop = () => {
      setY((yy) => {
        const next = yy + (lifting.current ? -1.1 : 0.7);
        return Math.max(5, Math.min(90, next));
      });
      setStars((list) => {
        const moved = list.map((s) => ({ ...s, x: s.x - 1.2 }));
        const kept: typeof list = [];
        for (const s of moved) {
          if (s.x < 12 && s.x > 5 && Math.abs(s.y - y) < 10) {
            scoreRef.current += 1;
            setScore(scoreRef.current);
            audio.play('sparkle');
            continue;
          }
          if (s.x > -5) kept.push(s);
        }
        return kept;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [done, y]);

  return (
    <div
      className="screen minigame-screen balloon-fly"
      onPointerDown={() => { lifting.current = true; audio.play('soft'); }}
      onPointerUp={() => { lifting.current = false; }}
      onPointerLeave={() => { lifting.current = false; }}
    >
      <div className="mg-hud">
        <button className="btn btn-ghost btn-sm" onClick={onClose}>✕</button>
        <span className="mg-score">⭐ {score}</span>
        <span className="mg-score">⏱️ {time}s</span>
      </div>
      <p className="mg-hint">Hold to float up!</p>
      <div className="mg-stage sky">
        {stars.map((s) => (
          <div key={s.id} className="fly-star" style={{ left: `${s.x}%`, top: `${s.y}%` }}>⭐</div>
        ))}
        <div className="balloon-player" style={{ left: '10%', top: `${y}%` }}>🎈</div>
      </div>
      {done && (
        <div className="mg-end">
          <h2>Stars: {score}</h2>
          <button className="btn btn-primary" onClick={onClose}>Done</button>
        </div>
      )}
    </div>
  );
}

export default BalloonFly;
