/** Unlockable themed area with free explore + unique activities */
import { useGameStore } from '../../store/gameStore';
import { CurrencyBar } from '../ui/CurrencyBar';
import { BottomNav } from '../ui/BottomNav';
import { ExploreStage } from '../world/ExploreStage';
import { getArea } from '../../data/items';
import { audio } from '../../systems/audio';
import { motion } from 'framer-motion';

export function AreaView() {
  const currentArea = useGameStore((s) => s.currentArea);
  const selectedPetId = useGameStore((s) => s.selectedPetId);
  const goToArea = useGameStore((s) => s.goToArea);
  const cleanPet = useGameStore((s) => s.cleanPet);
  const addCoins = useGameStore((s) => s.addCoins);
  const spawnParticles = useGameStore((s) => s.spawnParticles);
  const setToast = useGameStore((s) => s.setToast);
  const setMiniGame = useGameStore((s) => s.setMiniGame);

  const area = getArea(currentArea);
  if (!area || currentArea === 'main-room') {
    goToArea('main-room');
    return null;
  }

  const activities: Record<string, { label: string; emoji: string; action: () => void }[]> = {
    beach: [
      {
        label: 'Splash',
        emoji: '🌊',
        action: () => {
          if (selectedPetId) cleanPet(selectedPetId);
          spawnParticles('bubble', 50, 50, 14);
          addCoins(5);
          setToast('Splashy fun! +5 coins');
          audio.play('happy');
        },
      },
      {
        label: 'Sandcastle',
        emoji: '🏰',
        action: () => {
          addCoins(8);
          spawnParticles('sparkle', 50, 45, 10);
          setToast('Cute castle! +8 coins');
          audio.play('success');
        },
      },
    ],
    garden: [
      {
        label: 'Water Flowers',
        emoji: '🌸',
        action: () => {
          addCoins(6);
          spawnParticles('sparkle', 50, 40, 12, '#FFB6C1');
          setToast('Flowers bloom! +6 coins');
          audio.play('sparkle');
        },
      },
      {
        label: 'Butterfly Chase',
        emoji: '🦋',
        action: () => {
          setMiniGame('balloon-fly');
        },
      },
    ],
    'toy-shop': [
      {
        label: 'Play Games',
        emoji: '🎮',
        action: () => {
          useGameStore.getState().setScreen('minigames');
        },
      },
      {
        label: 'Toy Surprise',
        emoji: '🎲',
        action: () => {
          const c = 10 + Math.floor(Math.random() * 20);
          addCoins(c);
          setToast(`Toy surprise! +${c} coins`);
          audio.play('gift');
        },
      },
    ],
    cafe: [
      {
        label: 'Bubble Tea',
        emoji: '🧋',
        action: () => {
          if (selectedPetId) {
            useGameStore.getState().feedPet(selectedPetId, 'food-milk');
          }
          addCoins(4);
          setToast('Sip sip! Delicious');
          audio.play('feed');
        },
      },
      {
        label: 'Cookie Time',
        emoji: '🍪',
        action: () => setMiniGame('cookie-hopper'),
      },
    ],
    observatory: [
      {
        label: 'Wish on Star',
        emoji: '⭐',
        action: () => {
          addCoins(12);
          spawnParticles('star', 50, 30, 16);
          setToast('Star wish granted! +12');
          audio.play('star');
        },
      },
      {
        label: 'Night Peek',
        emoji: '🔭',
        action: () => {
          useGameStore.getState().addStars(Math.random() < 0.3 ? 1 : 0);
          spawnParticles('sparkle', 50, 35, 12, '#FFD93D');
          setToast('Twinkle twinkle…');
          audio.play('soft');
        },
      },
    ],
    'cat-playground': [
      {
        label: 'Climb Tower',
        emoji: '🗼',
        action: () => {
          addCoins(7);
          setToast('Up high! +7 coins');
          audio.play('bounce');
        },
      },
      {
        label: 'Yarn Toss',
        emoji: '🧶',
        action: () => setMiniGame('ball-toss'),
      },
    ],
  };

  const acts = activities[currentArea] ?? [];
  const night = currentArea === 'observatory';

  return (
    <div className="screen area-screen area-explore">
      <header className="room-header">
        <button className="btn btn-ghost btn-sm" onClick={() => goToArea('main-room')}>
          ← Nest
        </button>
        <CurrencyBar />
      </header>

      <motion.h2
        className="screen-title area-title"
        style={{ color: night ? '#F1C40F' : undefined }}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        {area.emoji} {area.name}
      </motion.h2>
      <p className="screen-sub" style={{ color: night ? '#AED6F1' : undefined }}>
        {area.description} · walk around & tap props!
      </p>

      <div className="room-stage explore-host area-explore-stage">
        <ExploreStage areaId={currentArea} showEggs={false} maxPets={6} />
      </div>

      <div className="area-activities">
        {acts.map((a) => (
          <button key={a.label} className="btn btn-soft btn-lg activity-btn" onClick={a.action}>
            {a.emoji} {a.label}
          </button>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}

export default AreaView;
