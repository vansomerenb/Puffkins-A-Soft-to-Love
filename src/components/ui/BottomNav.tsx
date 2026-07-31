/** Premium floating dock navigation */
import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import type { Screen } from '../../types/game';
import { audio } from '../../systems/audio';

const ITEMS: { screen: Screen; emoji: string; label: string }[] = [
  { screen: 'main', emoji: '🏠', label: 'Home' },
  { screen: 'merge', emoji: '🔮', label: 'Merge' },
  { screen: 'care', emoji: '💕', label: 'Care' },
  { screen: 'fashion', emoji: '👗', label: 'Dress' },
  { screen: 'collection', emoji: '📖', label: 'Book' },
  { screen: 'minigames', emoji: '🎮', label: 'Play' },
];

export function BottomNav() {
  const screen = useGameStore((s) => s.screen);
  const setScreen = useGameStore((s) => s.setScreen);
  const setMiniGame = useGameStore((s) => s.setMiniGame);

  return (
    <nav className="bottom-nav" aria-label="Main menu">
      {ITEMS.map((item) => {
        const active =
          screen === item.screen ||
          (item.screen === 'main' && screen === 'area') ||
          (item.screen === 'minigames' && screen === 'minigames');
        return (
          <motion.button
            key={item.screen}
            className={`nav-btn ${active ? 'active' : ''}`}
            whileTap={{ scale: 0.88 }}
            onClick={() => {
              audio.play('tap');
              if (item.screen === 'minigames') {
                setMiniGame(null);
                setScreen('minigames');
              } else {
                setScreen(item.screen);
              }
            }}
          >
            <span className="nav-emoji">{item.emoji}</span>
            <span className="nav-label">{item.label}</span>
          </motion.button>
        );
      })}
    </nav>
  );
}

export default BottomNav;
