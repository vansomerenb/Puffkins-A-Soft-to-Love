/**
 * Vibrant interactive themed environments
 * Depth layers, particles, clickable props, soft atmosphere
 */
import { motion } from 'framer-motion';
import type { AreaId } from '../../types/game';
import { AmbientMotes } from '../ui/AmbientMotes';

interface Props {
  areaId: AreaId;
  onPropInteract?: (propId: string, x: number, y: number) => void;
  interactive?: boolean;
}

export function RoomEnvironment({ areaId, onPropInteract, interactive = true }: Props) {
  const click = (id: string, x: number, y: number) => {
    if (!interactive || !onPropInteract) return;
    onPropInteract(id, x, y);
  };

  if (areaId === 'main-room') return <CozyNest onClick={click} />;
  if (areaId === 'beach') return <PeachBeach onClick={click} />;
  if (areaId === 'garden') return <MagicalGarden onClick={click} />;
  if (areaId === 'toy-shop') return <CandyShop onClick={click} />;
  if (areaId === 'cafe') return <BubbleCafe onClick={click} />;
  if (areaId === 'observatory') return <StarryNight onClick={click} />;
  if (areaId === 'cat-playground') return <CatPlay onClick={click} />;
  return <CozyNest onClick={click} />;
}

type ClickFn = (id: string, x: number, y: number) => void;

function CozyNest({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-cozy">
      <div className="env-sky cozy-sky" />
      <div className="env-wall cozy-wall" />
      <div className="env-floor cozy-floor" />
      <div className="env-depth-shade" />

      {/* Window with soft light rays */}
      <button
        type="button"
        className="env-prop env-window"
        onClick={(e) => {
          e.stopPropagation();
          onClick('window', 80, 20);
        }}
        aria-label="Window"
      >
        <div className="window-frame">
          <div className="window-pane" />
          <span className="window-sun">☀️</span>
        </div>
        <div className="light-rays" />
      </button>

      <div className="env-prop env-shelf">📚🧸🎀</div>
      <motion.div
        className="env-prop env-lamp"
        animate={{ filter: ['drop-shadow(0 0 6px rgba(255,220,100,0.4))', 'drop-shadow(0 0 16px rgba(255,220,100,0.85))', 'drop-shadow(0 0 6px rgba(255,220,100,0.4))'] }}
        transition={{ duration: 3.2, repeat: Infinity }}
      >
        💡
      </motion.div>

      <motion.button
        type="button"
        className="env-prop env-plant left"
        animate={{ rotate: [-3, 4, -3] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        onClick={(e) => {
          e.stopPropagation();
          onClick('plant', 8, 55);
        }}
      >
        🪴
      </motion.button>
      <motion.button
        type="button"
        className="env-prop env-plant right"
        animate={{ rotate: [3, -4, 3] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        onClick={(e) => {
          e.stopPropagation();
          onClick('flower', 92, 52);
        }}
      >
        🌸
      </motion.button>

      <div className="env-rug" />
      <div className="env-prop env-cushion">🪑</div>
      <div className="env-prop env-pillow">☁️</div>
      <div className="env-prop env-bed">🛏️</div>
      <AmbientMotes count={12} />
    </div>
  );
}

function PeachBeach({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-beach">
      <div className="env-sky beach-sky" />
      <div className="env-ocean">
        <div className="wave wave-1" />
        <div className="wave wave-2" />
        <div className="wave wave-3" />
      </div>
      <div className="env-sand" />
      <motion.button
        type="button"
        className="env-prop beach-sun"
        animate={{ scale: [1, 1.06, 1], rotate: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        onClick={(e) => {
          e.stopPropagation();
          onClick('sun', 85, 12);
        }}
      >
        ☀️
      </motion.button>
      <div className="env-prop beach-cloud c1">☁️</div>
      <div className="env-prop beach-cloud c2">☁️</div>
      <button type="button" className="env-prop beach-shell" onClick={(e) => { e.stopPropagation(); onClick('shell', 20, 70); }}>🐚</button>
      <button type="button" className="env-prop beach-umbrella" onClick={(e) => { e.stopPropagation(); onClick('umbrella', 70, 55); }}>⛱️</button>
      <div className="env-prop beach-palm">🌴</div>
      {/* Floating bubbles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="env-bubble"
          style={{ left: `${12 + i * 14}%`, bottom: `${18 + (i % 3) * 8}%` }}
          animate={{ y: [0, -40 - i * 8, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
      <AmbientMotes count={8} />
    </div>
  );
}

function MagicalGarden({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-garden">
      <div className="env-sky garden-sky" />
      <div className="env-hill" />
      <div className="env-grass" />
      <motion.button
        type="button"
        className="env-prop garden-flowers"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        onClick={(e) => { e.stopPropagation(); onClick('flowers', 50, 60); }}
      >
        🌷🌼🌺🌸
      </motion.button>
      <motion.div
        className="env-prop garden-butterfly"
        animate={{ x: [0, 40, 10, 50, 0], y: [0, -20, -10, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      >
        🦋
      </motion.div>
      <motion.div
        className="env-prop garden-butterfly b2"
        animate={{ x: [0, -30, 20, -10, 0], y: [0, -15, -25, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        🦋
      </motion.div>
      <button type="button" className="env-prop garden-tree" onClick={(e) => { e.stopPropagation(); onClick('tree', 15, 45); }}>🌳</button>
      <button type="button" className="env-prop garden-mushroom" onClick={(e) => { e.stopPropagation(); onClick('mushroom', 78, 65); }}>🍄</button>
      <div className="env-prop garden-fence">🌿</div>
      {/* Sparkle petals */}
      {[...Array(8)].map((_, i) => (
        <motion.span
          key={i}
          className="env-petal"
          style={{ left: `${10 + i * 11}%`, top: `${30 + (i % 4) * 12}%` }}
          animate={{ y: [0, 30, 60], opacity: [0, 1, 0], rotate: [0, 180] }}
          transition={{ duration: 5 + i * 0.5, repeat: Infinity, delay: i * 0.6 }}
        >
          🌸
        </motion.span>
      ))}
      <AmbientMotes count={10} />
    </div>
  );
}

function CandyShop({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-candy">
      <div className="env-sky candy-sky" />
      <div className="env-floor candy-floor" />
      <div className="candy-stripes" />
      <button type="button" className="env-prop candy-gift" onClick={(e) => { e.stopPropagation(); onClick('gift', 25, 40); }}>🎁</button>
      <button type="button" className="env-prop candy-teddy" onClick={(e) => { e.stopPropagation(); onClick('teddy', 70, 50); }}>🧸</button>
      <div className="env-prop candy-carousel">🎠</div>
      <div className="env-prop candy-lolli">🍭</div>
      <div className="env-prop candy-balloon">🎈</div>
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="env-confetti-bit"
          style={{
            left: `${8 + i * 9}%`,
            top: `${10 + (i % 5) * 8}%`,
            background: ['#FF9AA2', '#A8E6CF', '#FFE566', '#C9A0DC', '#8FD3F4'][i % 5],
          }}
          animate={{ y: [0, 12, 0], rotate: [0, 40, 0] }}
          transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
      <AmbientMotes count={8} />
    </div>
  );
}

function BubbleCafe({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-cafe">
      <div className="env-sky cafe-sky" />
      <div className="env-floor cafe-floor" />
      <div className="cafe-counter" />
      <button type="button" className="env-prop cafe-tea" onClick={(e) => { e.stopPropagation(); onClick('tea', 40, 45); }}>🧋</button>
      <button type="button" className="env-prop cafe-cake" onClick={(e) => { e.stopPropagation(); onClick('cake', 65, 48); }}>🍰</button>
      <div className="env-prop cafe-menu">📋</div>
      <div className="env-prop cafe-plant">🪴</div>
      {/* Steam puffs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="env-steam"
          style={{ left: `${35 + i * 6}%`, bottom: '48%' }}
          animate={{ y: [0, -40], opacity: [0.5, 0], scale: [0.6, 1.4] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.45 }}
        />
      ))}
      {/* Floating boba bubbles */}
      {[...Array(7)].map((_, i) => (
        <motion.div
          key={`b${i}`}
          className="env-boba"
          style={{ left: `${15 + i * 12}%`, bottom: `${20 + (i % 3) * 10}%` }}
          animate={{ y: [0, -25, 0] }}
          transition={{ duration: 3 + i * 0.3, repeat: Infinity }}
        />
      ))}
      <AmbientMotes count={6} />
    </div>
  );
}

function StarryNight({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-night">
      <div className="env-sky night-sky" />
      <div className="night-horizon" />
      <div className="env-floor night-floor" />
      <motion.button
        type="button"
        className="env-prop night-moon"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
        onClick={(e) => { e.stopPropagation(); onClick('moon', 78, 15); }}
      >
        🌙
      </motion.button>
      <button type="button" className="env-prop night-scope" onClick={(e) => { e.stopPropagation(); onClick('scope', 30, 55); }}>🔭</button>
      {[...Array(20)].map((_, i) => (
        <motion.span
          key={i}
          className="env-star"
          style={{
            left: `${5 + (i * 13) % 90}%`,
            top: `${5 + (i * 17) % 50}%`,
            fontSize: 8 + (i % 4) * 5,
          }}
          animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1.2, 0.85] }}
          transition={{ duration: 1.2 + (i % 5) * 0.4, repeat: Infinity }}
          onClick={(e) => {
            e.stopPropagation();
            onClick('star', 50, 20);
          }}
        >
          ✨
        </motion.span>
      ))}
      {/* Shooting star */}
      <motion.div
        className="shooting-star"
        animate={{ x: ['-10%', '120%'], y: ['10%', '40%'], opacity: [0, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 5 }}
      />
      <AmbientMotes count={4} />
    </div>
  );
}

function CatPlay({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-play">
      <div className="env-sky play-sky" />
      <div className="env-floor play-floor" />
      <button type="button" className="env-prop play-tower" onClick={(e) => { e.stopPropagation(); onClick('tower', 75, 40); }}>🗼</button>
      <button type="button" className="env-prop play-yarn" onClick={(e) => { e.stopPropagation(); onClick('yarn', 25, 60); }}>🧶</button>
      <div className="env-prop play-mouse">🐭</div>
      <div className="env-prop play-cushion">🟪</div>
      <motion.div
        className="env-prop play-feather"
        animate={{ rotate: [-10, 15, -10], y: [0, -8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🪶
      </motion.div>
      <AmbientMotes count={8} />
    </div>
  );
}

export default RoomEnvironment;
