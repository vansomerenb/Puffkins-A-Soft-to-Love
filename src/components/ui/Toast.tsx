import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { useGameStore } from '../../store/gameStore';

export function Toast() {
  const toast = useGameStore((s) => s.toast);
  const setToast = useGameStore((s) => s.setToast);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast, setToast]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          className="toast"
          initial={{ y: 50, opacity: 0, scale: 0.85, x: '-50%' }}
          animate={{ y: 0, opacity: 1, scale: 1, x: '-50%' }}
          exit={{ y: 24, opacity: 0, scale: 0.95, x: '-50%' }}
          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Toast;
