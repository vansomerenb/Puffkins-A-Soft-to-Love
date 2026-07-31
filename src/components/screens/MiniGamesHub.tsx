import { useGameStore } from '../../store/gameStore';
import { CurrencyBar } from '../ui/CurrencyBar';
import { BottomNav } from '../ui/BottomNav';
import { CookieHopper } from '../minigames/CookieHopper';
import { BalloonFly } from '../minigames/BalloonFly';
import { BallToss } from '../minigames/BallToss';
import { BubblePop } from '../minigames/BubblePop';
import { MemoryMatch } from '../minigames/MemoryMatch';
import { RhythmJam } from '../minigames/RhythmJam';

const GAMES = [
  { id: 'cookie-hopper', name: 'Cookie Hopper', emoji: '🍪', desc: 'Jump the cookies!' },
  { id: 'balloon-fly', name: 'Balloon Fly', emoji: '🎈', desc: 'Float and collect stars' },
  { id: 'ball-toss', name: 'Ball Toss', emoji: '🏀', desc: 'Score soft hoops' },
  { id: 'bubble-pop', name: 'Bubble Pop', emoji: '🫧', desc: 'Pop all the bubbles' },
  { id: 'memory-match', name: 'Memory Match', emoji: '🃏', desc: 'Find the pairs' },
  { id: 'rhythm-jam', name: 'Rhythm Jam', emoji: '🎵', desc: 'Tap to the beat' },
];

export function MiniGamesHub() {
  const active = useGameStore((s) => s.activeMiniGame);
  const setMiniGame = useGameStore((s) => s.setMiniGame);
  const setScreen = useGameStore((s) => s.setScreen);

  if (active === 'cookie-hopper') return <CookieHopper onClose={() => setMiniGame(null)} />;
  if (active === 'balloon-fly') return <BalloonFly onClose={() => setMiniGame(null)} />;
  if (active === 'ball-toss') return <BallToss onClose={() => setMiniGame(null)} />;
  if (active === 'bubble-pop') return <BubblePop onClose={() => setMiniGame(null)} />;
  if (active === 'memory-match') return <MemoryMatch onClose={() => setMiniGame(null)} />;
  if (active === 'rhythm-jam') return <RhythmJam onClose={() => setMiniGame(null)} />;

  return (
    <div className="screen minigames-screen">
      <header className="room-header">
        <button className="btn btn-ghost btn-sm" onClick={() => setScreen('main')}>← Home</button>
        <CurrencyBar />
      </header>
      <h2 className="screen-title">Play Zone 🎮</h2>
      <p className="screen-sub">Win coins, stars & surprise eggs!</p>
      <div className="games-grid">
        {GAMES.map((g) => (
          <button
            key={g.id}
            className="game-card"
            onClick={() => {
              setMiniGame(g.id);
              useGameStore.getState().spawnParticles('sparkle', 50, 40, 8);
            }}
          >
            <span className="game-emoji">{g.emoji}</span>
            <span className="game-name">{g.name}</span>
            <span className="game-desc">{g.desc}</span>
          </button>
        ))}
      </div>
      <BottomNav />
    </div>
  );
}

export default MiniGamesHub;
