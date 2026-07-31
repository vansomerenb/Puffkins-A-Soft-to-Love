/** Premium coins + stars HUD with pop animation */
import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';

export function CurrencyBar() {
  const coins = useGameStore((s) => s.coins);
  const stars = useGameStore((s) => s.stars);
  const setShowSettings = useGameStore((s) => s.setShowSettings);

  return (
    <div className="currency-bar">
      <motion.div
        className="currency-pill coins"
        key={`c-${coins}`}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      >
        <span className="currency-icon">🪙</span>
        <span className="currency-value">{coins}</span>
      </motion.div>
      <motion.div
        className="currency-pill stars"
        key={`s-${stars}`}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      >
        <span className="currency-icon">⭐</span>
        <span className="currency-value">{stars}</span>
      </motion.div>
      <button
        className="icon-btn settings-btn"
        onClick={() => setShowSettings(true)}
        aria-label="Settings"
      >
        ⚙️
      </button>
    </div>
  );
}

export default CurrencyBar;
