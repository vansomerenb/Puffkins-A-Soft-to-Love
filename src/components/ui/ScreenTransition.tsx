/** Soft magical screen enter/exit transitions */
import { AnimatePresence, motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  screenKey: string;
  children: ReactNode;
}

export function ScreenTransition({ screenKey, children }: Props) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={screenKey}
        className="screen-transition"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
        }}
        exit={{
          opacity: 0,
          scale: 1.02,
          y: -8,
          transition: { duration: 0.18, ease: 'easeIn' },
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export default ScreenTransition;
