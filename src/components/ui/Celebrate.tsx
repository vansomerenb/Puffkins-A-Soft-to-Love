/** Full-screen celebration burst text */
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { useEffect } from 'react';

export function Celebrate() {
  const celebrateMsg = useGameStore((s) => s.celebrateMsg);
  const clearCelebrate = useGameStore((s) => s.clearCelebrate);

  useEffect(() => {
    if (!celebrateMsg) return;
    const t = setTimeout(() => clearCelebrate(), 1500);
    return () => clearTimeout(t);
  }, [celebrateMsg, clearCelebrate]);

  return (
    <AnimatePresence>
      {celebrateMsg && (
        <div className="celebrate-overlay">
          <motion.div
            className="celebrate-text"
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0, y: -24, scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 300, damping: 14 }}
          >
            {celebrateMsg}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default Celebrate;
