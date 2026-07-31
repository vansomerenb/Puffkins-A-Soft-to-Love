/** Unlockable themed area with unique activities */
import { useGameStore } from '../../store/gameStore';
import { PuffkinSprite } from '../pet/PuffkinSprite';
import { CurrencyBar } from '../ui/CurrencyBar';
import { BottomNav } from '../ui/BottomNav';
import { AmbientMotes } from '../ui/AmbientMotes';
import { getArea } from '../../data/items';
import { moodFromNeeds } from '../ui/NeedsBar';
import { audio } from '../../systems/audio';
import { motion } from 'framer-motion';

export function AreaView() {
  const currentArea = useGameStore((s) => s.currentArea);
  const pets = useGameStore((s) => s.pets);
  const selectedPetId = useGameStore((s) => s.selectedPetId);
  const selectPet = useGameStore((s) => s.selectPet);
  const goToArea = useGameStore((s) => s.goToArea);
  const petPet = useGameStore((s) => s.petPet);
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
          spawnParticles('bubble', 50, 50, 12);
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
          spawnParticles('sparkle', 50, 45, 8);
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
          spawnParticles('sparkle', 50, 40, 10, '#FFB6C1');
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
        action: () => setMiniGame(null),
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
          spawnParticles('star', 50, 30, 14);
          setToast('Star wish granted! +12');
          audio.play('star');
        },
      },
      {
        label: 'Night Peek',
        emoji: '🔭',
        action: () => {
          useGameStore.getState().addStars(Math.random() < 0.3 ? 1 : 0);
          spawnParticles('sparkle', 50, 35, 10, '#FFD93D');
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

  return (
    <div className="screen area-screen" style={{ background: area.bgGradient }}>
      <header className="room-header">
        <button className="btn btn-ghost btn-sm" onClick={() => goToArea('main-room')}>
          ← Nest
        </button>
        <CurrencyBar />
      </header>

      <motion.h2
        className="screen-title area-title"
        style={{ color: currentArea === 'observatory' ? '#F1C40F' : undefined }}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        {area.emoji} {area.name}
      </motion.h2>
      <p
        className="screen-sub"
        style={{ color: currentArea === 'observatory' ? '#AED6F1' : undefined }}
      >
        {area.description}
      </p>

      <div className="area-stage">
        {currentArea === 'beach' && (
          <>
            <div className="area-prop sun">☀️</div>
            <div className="area-prop" style={{ bottom: '18%', left: '8%', fontSize: '1.8rem' }}>🏖️🐚</div>
            <div className="area-prop" style={{ bottom: '20%', right: '12%', fontSize: '1.6rem' }}>🌊</div>
          </>
        )}
        {currentArea === 'garden' && (
          <>
            <div className="area-prop flowers">🌷🌼🌺</div>
            <div className="area-prop" style={{ top: '12%', right: '15%', fontSize: '1.5rem' }}>🦋</div>
            <div className="area-prop plant" style={{ bottom: '28%', right: '10%' }}>🌿</div>
          </>
        )}
        {currentArea === 'cafe' && (
          <>
            <div className="area-prop" style={{ top: '10%', left: '12%', fontSize: '2rem' }}>🧋</div>
            <div className="area-prop" style={{ top: '14%', right: '14%', fontSize: '1.6rem' }}>🍰</div>
          </>
        )}
        {currentArea === 'toy-shop' && (
          <>
            <div className="area-prop" style={{ top: '10%', left: '10%', fontSize: '1.8rem' }}>🎁🧸</div>
            <div className="area-prop" style={{ top: '12%', right: '12%', fontSize: '1.6rem' }}>🎠</div>
          </>
        )}
        {currentArea === 'cat-playground' && (
          <>
            <div className="area-prop" style={{ top: '10%', right: '15%', fontSize: '2rem' }}>🧶</div>
            <div className="area-prop" style={{ bottom: '30%', left: '8%', fontSize: '1.5rem' }}>🐱</div>
          </>
        )}
        {currentArea === 'observatory' && (
          <div className="stars-bg">
            {[...Array(16)].map((_, i) => (
              <motion.span
                key={i}
                style={{
                  position: 'absolute',
                  left: `${8 + (i * 7) % 90}%`,
                  top: `${8 + (i * 11) % 55}%`,
                  fontSize: 10 + (i % 3) * 6,
                }}
                animate={{ opacity: [0.25, 1, 0.25], scale: [0.9, 1.2, 0.9] }}
                transition={{ duration: 1.4 + (i % 4) * 0.4, repeat: Infinity }}
              >
                ✨
              </motion.span>
            ))}
          </div>
        )}
        {currentArea !== 'observatory' && <AmbientMotes count={6} />}

        {pets.slice(0, 4).map((pet, i) => (
          <div
            key={pet.instanceId}
            className="room-entity"
            style={{ left: `${20 + i * 18}%`, bottom: '20%' }}
          >
            <PuffkinSprite
              speciesId={pet.speciesId}
              stage={pet.stage}
              fashion={pet.fashion}
              companionId={pet.companionId}
              size={100}
              mood={moodFromNeeds(pet.needs)}
              selected={selectedPetId === pet.instanceId}
              onClick={() => {
                selectPet(pet.instanceId);
                petPet(pet.instanceId);
              }}
            />
          </div>
        ))}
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
