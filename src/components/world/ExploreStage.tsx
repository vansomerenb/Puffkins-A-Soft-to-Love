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
  } = useExploreCamera({ worldW: 1400, worldH: 900 });

  const [movingIds, setMovingIds] = useState<Set<string>>(new Set());
  const moveTimers = useRef<Map<string, number>>(new Map());

  // Cleanup timers
  useEffect(() => {
    return () => {
      moveTimers.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const markMoving = useCallback((id: string, ms = 700) => {
    setMovingIds((prev) => new Set(prev).add(id));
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

  const floorToPercent = useCallback((clientX: number, clientY: number) => {
    const el = viewportRef.current;
    if (!el) return { x: 50, y: 55 };
    const rect = el.getBoundingClientRect();
    // Account for camera transform (center origin)
    const localX = (clientX - rect.left - rect.width / 2 - cam.x) / cam.zoom + rect.width / 2;
    const localY = (clientY - rect.top - rect.height / 2 - cam.y) / cam.zoom + rect.height / 2;
    const x = Math.min(92, Math.max(8, (localX / rect.width) * 100));
    // y: floor band ~35–88% of stage height
    const y = Math.min(88, Math.max(38, (localY / rect.height) * 100));
    return { x, y };
  }, [cam]);

  const handleStageClick = useCallback(
    (e: React.MouseEvent | React.PointerEvent) => {
      if (wasPan()) return;
      // Don't move if clicking a prop button / entity
      const t = e.target as HTMLElement;
      if (t.closest('.room-entity') || t.closest('.env-prop') || t.closest('button')) return;

      const { x, y } = floorToPercent(
        'clientX' in e ? e.clientX : 0,
        'clientY' in e ? e.clientY : 0,
      );

      const targetId = selectedPetId ?? pets[0]?.instanceId;
      if (!targetId) {
        setToast('Hatch a friend to explore!');
        return;
      }
      movePet(targetId, x, y);
      markMoving(targetId, 800);
      spawnParticles('paw', x, y, 4, '#FFB6C1');
      spawnParticles('sparkle', x, y - 5, 3);
      audio.play('soft');
    },
    [wasPan, floorToPercent, selectedPetId, pets, movePet, markMoving, spawnParticles, setToast],
  );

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
            transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.zoom})`,
          }}
        >
          <RoomEnvironment areaId={areaId} onPropInteract={onPropInteract} />

          {/* Soft floor walk target hint zone */}
          <div className="explore-floor-hint" aria-hidden />

          {visiblePets.map((pet) => {
            const needy = needsAttention(pet.needs.hunger, pet.needs.happiness, pet.needs.energy);
            const isMoving = movingIds.has(pet.instanceId);
            const size = pet.stage === 'baby' ? 88 : 118;
            // Depth scale: lower on screen (higher y) = larger
            const depthScale = 0.75 + (pet.y / 100) * 0.35;
            return (
              <motion.div
                key={pet.instanceId}
                className="room-entity explore-entity"
                style={{
                  left: `${pet.x}%`,
                  top: `${pet.y}%`,
                  zIndex: selectedPetId === pet.instanceId ? 20 : Math.round(pet.y),
                }}
                animate={{
                  left: `${pet.x}%`,
                  top: `${pet.y}%`,
                  scale: depthScale,
                }}
                transition={{
                  left: { type: 'spring', stiffness: 80, damping: 18 },
                  top: { type: 'spring', stiffness: 80, damping: 18 },
                  scale: { duration: 0.35 },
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
