/**
 * Themed room environments — real bedroom playroom art + interactive hotspots
 */
import { motion } from 'framer-motion';
import type { AreaId } from '../../types/game';
import { AmbientMotes } from '../ui/AmbientMotes';
import { ROOM_BACKGROUNDS } from '../../data/rooms';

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

  if (areaId === 'main-room') return <PlayroomBedroom onClick={click} />;
  if (areaId === 'beach') return <PeachBeach onClick={click} />;
  if (areaId === 'garden') return <MagicalGarden onClick={click} />;
  if (areaId === 'toy-shop') return <CandyShop onClick={click} />;
  if (areaId === 'cafe') return <BubbleCafe onClick={click} />;
  if (areaId === 'observatory') return <StarryNight onClick={click} />;
  if (areaId === 'cat-playground') return <CatPlay onClick={click} />;
  return <PlayroomBedroom onClick={click} />;
}

type ClickFn = (id: string, x: number, y: number) => void;

/** Kids' bedroom / playroom — painted background + grounded hotspots */
function PlayroomBedroom({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-playroom">
      <img
        className="env-bg-art"
        src={ROOM_BACKGROUNDS['main-room']}
        alt=""
        draggable={false}
      />
      {/* Soft vignette so pets read on the floor */}
      <div className="env-playroom-floor-wash" />
      <div className="env-playroom-top-shade" />

      {/* Interactive furniture hotspots (invisible hit areas over painted scene) */}
      <button
        type="button"
        className="env-hotspot hs-window"
        aria-label="Window"
        onClick={(e) => {
          e.stopPropagation();
          onClick('window', 55, 22);
        }}
      />
      <button
        type="button"
        className="env-hotspot hs-bed"
        aria-label="Bed"
        onClick={(e) => {
          e.stopPropagation();
          onClick('teddy', 22, 55);
        }}
      />
      <button
        type="button"
        className="env-hotspot hs-shelf"
        aria-label="Toy shelf"
        onClick={(e) => {
          e.stopPropagation();
          onClick('gift', 82, 48);
        }}
      />
      <button
        type="button"
        className="env-hotspot hs-lamp"
        aria-label="Lamp"
        onClick={(e) => {
          e.stopPropagation();
          onClick('star', 42, 42);
        }}
      />
      <button
        type="button"
        className="env-hotspot hs-beanbag"
        aria-label="Beanbag"
        onClick={(e) => {
          e.stopPropagation();
          onClick('plant', 88, 72);
        }}
      />
      <button
        type="button"
        className="env-hotspot hs-basket"
        aria-label="Toy basket"
        onClick={(e) => {
          e.stopPropagation();
          onClick('yarn', 10, 72);
        }}
      />
      <button
        type="button"
        className="env-hotspot hs-rug"
        aria-label="Rug"
        onClick={(e) => {
          e.stopPropagation();
          onClick('flower', 55, 78);
        }}
      />

      {/* Gentle floating dust in sunbeam */}
      <AmbientMotes count={8} />
      <motion.div
        className="env-sun-sparkle"
        animate={{ opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />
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
      <div className="env-prop candy-lollipop">🍭</div>
      <AmbientMotes count={10} />
    </div>
  );
}

function BubbleCafe({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-cafe">
      <div className="env-sky cafe-sky" />
      <div className="env-floor cafe-floor" />
      <button type="button" className="env-prop cafe-tea" onClick={(e) => { e.stopPropagation(); onClick('tea', 40, 50); }}>🧋</button>
      <button type="button" className="env-prop cafe-cake" onClick={(e) => { e.stopPropagation(); onClick('cake', 65, 55); }}>🍰</button>
      <div className="env-prop cafe-table">🪑</div>
      <AmbientMotes count={8} />
    </div>
  );
}

function StarryNight({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-night">
      <div className="env-sky night-sky" />
      <div className="env-floor night-floor" />
      <motion.button
        type="button"
        className="env-prop night-moon"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        onClick={(e) => { e.stopPropagation(); onClick('moon', 80, 15); }}
      >
        🌙
      </motion.button>
      <button type="button" className="env-prop night-scope" onClick={(e) => { e.stopPropagation(); onClick('scope', 30, 50); }}>🔭</button>
      <button type="button" className="env-prop night-star" onClick={(e) => { e.stopPropagation(); onClick('star', 50, 20); }}>⭐</button>
      <AmbientMotes count={14} />
    </div>
  );
}

function CatPlay({ onClick }: { onClick: ClickFn }) {
  return (
    <div className="env env-catplay">
      <div className="env-sky cat-sky" />
      <div className="env-floor cat-floor" />
      <button type="button" className="env-prop cat-tower" onClick={(e) => { e.stopPropagation(); onClick('tower', 50, 45); }}>🗼</button>
      <button type="button" className="env-prop cat-yarn" onClick={(e) => { e.stopPropagation(); onClick('yarn', 70, 65); }}>🧶</button>
      <AmbientMotes count={8} />
    </div>
  );
}

export default RoomEnvironment;
