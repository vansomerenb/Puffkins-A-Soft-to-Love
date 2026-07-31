/** Tap to throw ball into hoop */
import { useState, useCallback } from 'react';
import { useGameStore } from '../../store/gameStore';
import { audio } from '../../systems/audio';
import { motion } from 'framer-motion';

interface Props {
  onClose: () => void;
}

export function BallToss({ onClose }: Props) {
  const award = useGameStore((s) => s.awardMiniGame);
  const [score, setScore] = useState(0);
  const [shots, setShots] = useState(0);
  const [throwing, setThrowing] = useState(false);
  const [result, setResult] = useState<'hit' | 'miss' | null>(null);
  const maxShots = 10;

  const throwBall = useCallback(() => {
    if (throwing || shots >= maxShots) return;
    setThrowing(true);
    setResult(null);
    audio.play('whoosh');
    const hit = Math.random() < 0.55;
    setTimeout(() => {
      setResult(hit ? 'hit' : 'miss');
      if (hit) {
        setScore((s) => s + 1);
        audio.play('success');
      } else {
        audio.play('pop');
      }
      setShots((s) => s + 1);
      setThrowing(false);
    }, 600);
  }, [throwing, shots]);

  const finished = shots >= maxShots;

  const finish = () => {
    award(score * 8 + 5, score >= 7 ? 1 : 0, score >= 8 ? 0.12 : 0);
    onClose();
  };

  return (
    <div className="screen minigame-screen ball-toss">
      <div className="mg-hud">
        <button className="btn btn-ghost btn-sm" onClick={onClose}>✕</button>
        <span className="mg-score">🏀 {score}/{shots}</span>
      </div>
      <div className="mg-stage toss-stage">
        <div className="hoop">⭕</div>
        <motion.div
          className="ball"
          animate={
            throwing
              ? { y: [0, -180, -40], x: [0, 20, 40], scale: [1, 0.8, 0.6] }
              : { y: 0, x: 0, scale: 1 }
          }
          transition={{ duration: 0.6 }}
        >
          🏀
        </motion.div>
        {result && (
          <div className={`toss-result ${result}`}>
            {result === 'hit' ? 'Score! 🎉' : 'Almost!'}
          </div>
        )}
      </div>
      {!finished ? (
        <button className="btn btn-primary btn-xl" onClick={throwBall} disabled={throwing}>
          Toss! ({maxShots - shots} left)
        </button>
      ) : (
        <div className="mg-end">
          <h2>Baskets: {score}</h2>
          <button className="btn btn-primary" onClick={finish}>Collect Rewards</button>
        </div>
      )}
    </div>
  );
}

export default BallToss;
