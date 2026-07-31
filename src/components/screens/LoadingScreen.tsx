import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useGameStore } from '../../store/gameStore';

export function LoadingScreen() {
  const hydrate = useGameStore((s) => s.hydrate);
  const onboardingComplete = useGameStore((s) => s.onboardingComplete);
  const setScreen = useGameStore((s) => s.setScreen);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    hydrate();
    let p = 0;
    const id = setInterval(() => {
      p += 4 + Math.random() * 8;
      if (p >= 100) {
        p = 100;
        clearInterval(id);
        setTimeout(() => {
          setScreen(onboardingComplete ? 'title' : 'title');
        }, 400);
      }
      setProgress(Math.min(100, p));
    }, 80);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="screen loading-screen no-nav">
      <div className="loading-bg-orbs">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="orb"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              background: ['#FFB6C1', '#A8E6CF', '#FFEAA7', '#C9A0DC', '#7EC8E3', '#FFDAC1'][i],
            }}
            animate={{ y: [0, -20, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
      <motion.div
        className="loading-logo"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        <div className="logo-emoji">☁️</div>
        <h1 className="logo-title">Puffkins</h1>
        <p className="logo-tagline">A Soft to Love</p>
      </motion.div>
      <div className="loading-bar-wrap">
        <div className="loading-bar">
          <motion.div className="loading-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="loading-hint">Sprinkling soft magic… ✨</p>
      </div>
    </div>
  );
}

export default LoadingScreen;
