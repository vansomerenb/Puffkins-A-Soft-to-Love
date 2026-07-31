/**
 * Free-explore stage: pan/zoom camera, tap floor to walk pets, rich world
 */
import { useCallback, useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { PuffkinSprite } from '../pet/PuffkinSprite';
import { EggSprite } from '../pet/EggSprite';
import { RoomEnvironment } from './RoomEnvironment';
import { useExploreCamera } from '../../hooks/useExploreCamera';
import { moodFromNeeds } from '../ui/NeedsBar';
import type { AreaId } from '../../types/game';
import { audio } from '../../systems/audio';

interface Props {
  areaId: AreaId;
  showEggs?: boolean;
  maxPets?: number;
}

export function ExploreStage({ areaId, showEggs = true, maxPets = 12 }: Props) {
  const pets = useGameStore((s) => s.pets);
  const eggs = useGameStore((s) => s.eggs);
  const selectedPetId = useGameStore((s) => s.selectedPetId);
  const selectPet = useGameStore((s) => s.selectPet);
  const petPet = useGameStore((s) => s.petPet);
  const movePet = useGameStore((s) => s.movePet);
  const tapEgg = useGameStore((s) => s.tapEgg);
  const spawnParticles = useGameStore((s) => s.spawnParticles);
  const lastReaction = useGameStore((s) => s.lastReaction);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);
  const setToast = useGameStore((s) => s.setToast);

  const viewportRef = useRef<HTMLDivElement>(null);
  const {
    cam,
    zoomIn,
    zoomOut,
    resetCamera,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    wasPan,
    measure,
    reclamp,
    worldScale,
  } = useExploreCamera({ worldScale: 1.9 });

  // Keep camera bounds in sync with viewport size
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    measure(el);
    reclamp();
    const ro = new ResizeObserver(() => {
      measure(el);
      reclamp();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, reclamp]);

  const [movingIds, setMovingIds] = useState<Set<string>>(new Set());
  const [moveDurations, setMoveDurations] = useState<Record<string, number>>({});
  const moveTimers = useRef<Map<string, number>>(new Map());

  // Cleanup timers
  useEffect(() => {
    return () => {
      moveTimers.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const markMoving = useCallback((id: string, ms = 700) => {
    setMovingIds((prev) => new Set(prev).add(id));
    setMoveDurations((prev) => ({ ...prev, [id]: ms / 1000 }));
    const existing = moveTimers.current.get(id);
    if (existing) clearTimeout(existing);
    const t = window.setTimeout(() => {
      setMovingIds((prev) => {
        const n = new Set(prev);
        n.delete(id);
        return n;
      });
      moveTimers.current.delete(id);
    }, ms);
    moveTimers.current.set(id, t);
  }, []);

  const walkDurationMs = useCallback((fromX: number, fromY: number, toX: number, toY: number) => {
    const dist = Math.hypot(toX - fromX, toY - fromY);
    // ~28ms per unit of room % — feels like a stuffed animal waddle
    return Math.min(2400, Math.max(550, dist * 28));
  }, []);

  const floorToPercent = useCallback((clientX: number, clientY: number) => {
    const el = viewportRef.current;
    if (!el) return { x: 50, y: 70 };
    const rect = el.getBoundingClientRect();
    // World is larger (worldScale) and centered; undo pan + zoom into world %
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const worldW = rect.width * worldScale;
    const worldH = rect.height * worldScale;
    // Point in world coords relative to world center
    const wx = (clientX - cx - cam.x) / cam.zoom + worldW / 2;
    const wy = (clientY - cy - cam.y) / cam.zoom + worldH / 2;
    const x = Math.min(90, Math.max(12, (wx / worldW) * 100));
    // Floor band on painted bedroom
    const y = Math.min(90, Math.max(52, (wy / worldH) * 100));
    return { x, y };
  }, [cam, worldScale]);

  const handleStageClick = useCallback(
    (e: React.MouseEvent | React.PointerEvent) => {
      if (wasPan()) return;
      // Don't move if clicking a prop button / entity
      const t = e.target as HTMLElement;
      if (
        t.closest('.room-entity') ||
        t.closest('.env-prop') ||
        t.closest('.env-hotspot') ||
        t.closest('button')
      )
        return;

      const { x, y } = floorToPercent(
        'clientX' in e ? e.clientX : 0,
        'clientY' in e ? e.clientY : 0,
      );

      const targetId = selectedPetId ?? pets[0]?.instanceId;
      if (!targetId) {
        setToast('Hatch a friend to explore!');
        return;
      }
      const pet = pets.find((p) => p.instanceId === targetId);
      const ms = pet ? walkDurationMs(pet.x, pet.y, x, y) : 900;
      movePet(targetId, x, y);
      markMoving(targetId, ms);
      spawnParticles('paw', x, y, 4, '#FFB6C1');
      spawnParticles('sparkle', x, y - 5, 3);
      audio.play('soft');
    },
    [
      wasPan,
      floorToPercent,
      selectedPetId,
      pets,
      movePet,
      markMoving,
      walkDurationMs,
      spawnParticles,
      setToast,
    ],
  );

  // Idle wander: pets occasionally toddle around the room so they feel alive
  const movingIdsRef = useRef(movingIds);
  movingIdsRef.current = movingIds;
  useEffect(() => {
    if (reducedMotion || pets.length === 0) return;
    const tick = window.setInterval(() => {
      const moving = movingIdsRef.current;
      const livePets = useGameStore.getState().pets;
      const idle = livePets.filter((p) => !moving.has(p.instanceId));
      if (!idle.length) return;
      const sel = useGameStore.getState().selectedPetId;
      const pool =
        idle.length > 1 ? idle.filter((p) => p.instanceId !== sel) : idle;
      const pet = pool[Math.floor(Math.random() * pool.length)] ?? idle[0];
      if (!pet) return;
      const x = Math.min(88, Math.max(14, pet.x + (Math.random() - 0.5) * 22));
      const y = Math.min(88, Math.max(54, pet.y + (Math.random() - 0.5) * 14));
      const ms = walkDurationMs(pet.x, pet.y, x, y);
      movePet(pet.instanceId, x, y);
      markMoving(pet.instanceId, ms);
    }, 5200);
    return () => clearInterval(tick);
  }, [pets.length, reducedMotion, movePet, markMoving, walkDurationMs]);

  const onPropInteract = useCallback(
    (propId: string, x: number, y: number) => {
      spawnParticles('sparkle', x, y, 8);
      spawnParticles('heart', x, y, 3);
      audio.play('sparkle');
      const messages: Record<string, string> = {
        window: 'Sunny vibes! ☀️',
        plant: 'So green and soft 🪴',
        flower: 'Pretty petals! 🌸',
        sun: 'Warm sunshine ☀️',
        shell: 'A shiny shell! 🐚',
        umbrella: 'Beach day! ⛱️',
        flowers: 'Garden magic 🌷',
        tree: 'Rustling leaves 🌳',
        mushroom: 'Tiny toadstool 🍄',
        gift: 'Surprise sparkles! 🎁',
        teddy: 'Hug the teddy! 🧸',
        tea: 'Sip sip 🧋',
        cake: 'Sweet treat 🍰',
        moon: 'Moonbeam soft 🌙',
        scope: 'Stars await 🔭',
        star: 'Make a wish ✨',
        tower: 'Climb climb! 🗼',
        yarn: 'Pounce! 🧶',
      };
      setToast(messages[propId] ?? 'So fun!');
      if (selectedPetId) {
        petPet(selectedPetId);
      }
    },
    [spawnParticles, setToast, selectedPetId, petPet],
  );

  const visiblePets = pets.slice(0, maxPets);
  const needsAttention = (h: number, ha: number, e: number) => h < 35 || ha < 35 || e < 30;

  return (
    <div className="explore-root">
      <div
        ref={viewportRef}
        className="explore-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClick={handleStageClick}
      >
        <div
          className="explore-world"
          style={{
            width: `${worldScale * 100}%`,
            height: `${worldScale * 100}%`,
            left: '50%',
            top: '50%',
            transform: `translate(calc(-50% + ${cam.x}px), calc(-50% + ${cam.y}px)) scale(${cam.zoom})`,
            transformOrigin: 'center center',
          }}
        >
          <RoomEnvironment areaId={areaId} onPropInteract={onPropInteract} />

          {/* Soft floor walk target hint zone */}
          <div className="explore-floor-hint" aria-hidden />

          {visiblePets.map((pet) => {
            const needy = needsAttention(pet.needs.hunger, pet.needs.happiness, pet.needs.energy);
            const isMoving = movingIds.has(pet.instanceId);
            const size = pet.stage === 'baby' ? 92 : 124;
            // Depth scale: lower on screen (higher y) = larger / closer
            const depthScale = 0.72 + (pet.y / 100) * 0.42;
            const travelSec = moveDurations[pet.instanceId] ?? 0.85;
            return (
              <motion.div
                key={pet.instanceId}
                className={`room-entity explore-entity ${isMoving ? 'entity-walking' : 'entity-idle'}`}
                style={{
                  left: `${pet.x}%`,
                  top: `${pet.y}%`,
                  zIndex: selectedPetId === pet.instanceId ? 30 : Math.round(pet.y),
                }}
                animate={{
                  left: `${pet.x}%`,
                  top: `${pet.y}%`,
                  scale: depthScale,
                }}
                transition={{
                  // Waddle travel timed to walk cycle (not floaty spring)
                  left: {
                    type: 'tween',
                    duration: isMoving ? travelSec : 0.35,
                    ease: [0.33, 0.12, 0.25, 1],
                  },
                  top: {
                    type: 'tween',
                    duration: isMoving ? travelSec : 0.35,
                    ease: [0.33, 0.12, 0.25, 1],
                  },
                  scale: { duration: 0.4 },
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  selectPet(pet.instanceId);
                  petPet(pet.instanceId);
                  audio.play('bounce');
                  spawnParticles('heart', pet.x, pet.y - 10, 6);
                }}
              >
                {needy && <span className="attention-dot" />}
                {selectedPetId === pet.instanceId && lastReaction && (
                  <span className="reaction-burst" key={lastReaction + pet.lastCaredAt}>
                    {lastReaction}
                  </span>
                )}
                <PuffkinSprite
                  speciesId={pet.speciesId}
                  stage={pet.stage}
                  fashion={pet.fashion}
                  companionId={pet.companionId}
                  size={size}
                  mood={moodFromNeeds(pet.needs)}
                  selected={selectedPetId === pet.instanceId}
                  showName={selectedPetId === pet.instanceId}
                  name={pet.name}
                  moving={isMoving}
                  facing={pet.facing ?? 1}
                  reducedMotion={reducedMotion}
                  bounce={!isMoving}
                />
              </motion.div>
            );
          })}

          {showEggs &&
            eggs.map((egg, i) => (
              <div
                key={egg.instanceId}
                className="room-entity explore-entity"
                style={{
                  left: `${egg.x || 18 + i * 12}%`,
                  top: `${egg.y || 70}%`,
                  zIndex: 15,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  tapEgg(egg.instanceId);
                  spawnParticles('sparkle', egg.x || 20, (egg.y || 70) - 8, 6, egg.color);
                }}
              >
                <EggSprite
                  color={egg.color}
                  pattern={egg.pattern}
                  hatchProgress={egg.hatchProgress}
                  size={78}
                  onTap={() => {
                    tapEgg(egg.instanceId);
                    spawnParticles('sparkle', egg.x || 20, 70, 6, egg.color);
                  }}
                />
              </div>
            ))}
        </div>
      </div>

      {/* Camera controls */}
      <div className="camera-controls">
        <button type="button" className="cam-btn" onClick={zoomOut} aria-label="Zoom out">
          −
        </button>
        <button type="button" className="cam-btn cam-reset" onClick={resetCamera} aria-label="Reset view">
          ⊙
        </button>
        <button type="button" className="cam-btn" onClick={zoomIn} aria-label="Zoom in">
          +
        </button>
      </div>

      <div className="explore-hint">Tap floor to walk · Pinch to zoom</div>
    </div>
  );
}

export default ExploreStage;
