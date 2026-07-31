/**
 * Premium animal-like Puffkin character
 * Soft fur volume, expressive blinking eyes, animated tails,
 * ear twitches, breathing idle, full makeup layering
 */
import { motion, useAnimationFrame } from 'framer-motion';
import { useMemo, useId, useState, useRef } from 'react';
import type { FashionLoadout, GrowthStage } from '../../types/game';
import { getSpecies, getCompanion } from '../../data/puffkins';
import { getFashionItem } from '../../data/items';
import {
  PORTRAITS,
  SPECIES_PORTRAIT_MAP,
  getPoseSet,
  pickWalkFrame,
} from '../../data/portraits';

interface Props {
  speciesId: string;
  stage?: GrowthStage;
  fashion?: FashionLoadout;
  companionId?: string;
  size?: number;
  mood?: 'happy' | 'neutral' | 'sad' | 'sleepy';
  bounce?: boolean;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
  showName?: boolean;
  name?: string;
  celebrate?: boolean;
  /** Walking / moving state for locomotion squash */
  moving?: boolean;
  facing?: 1 | -1;
  /** Disable auto-idle when reduced motion preferred */
  reducedMotion?: boolean;
}

function bodyRadii(shape: string, stage: GrowthStage) {
  const baby = stage === 'baby' ? 0.88 : 1;
  switch (shape) {
    case 'oval':
      return { rx: 32 * baby, ry: 36 * baby };
    case 'plush':
      return { rx: 38 * baby, ry: 34 * baby };
    case 'petite':
      return { rx: 30 * baby, ry: 32 * baby };
    case 'fluffy':
      return { rx: 40 * baby, ry: 36 * baby };
    default:
      return { rx: 36 * baby, ry: 34 * baby };
  }
}

export function PuffkinSprite({
  speciesId,
  stage = 'adult',
  fashion = {},
  companionId,
  size = 120,
  mood = 'happy',
  bounce = true,
  selected = false,
  onClick,
  className = '',
  showName = false,
  name,
  celebrate = false,
  moving = false,
  facing = 1,
  reducedMotion = false,
}: Props) {
  const uid = useId().replace(/:/g, '');
  const species = getSpecies(speciesId);
  const companion = getCompanion(companionId ?? species.companionId);
  const scale = stage === 'baby' ? 0.72 : stage === 'egg' ? 0.5 : 1;

  const bodyColor = fashion.colorVariant
    ? (getFashionItem(fashion.colorVariant)?.colors[0] ?? species.baseColor)
    : species.baseColor;
  const secondary = fashion.colorVariant
    ? (getFashionItem(fashion.colorVariant)?.colors[1] ?? species.secondaryColor)
    : species.secondaryColor;
  const belly = species.bellyColor ?? secondary;

  const hat = fashion.hat ? getFashionItem(fashion.hat) : null;
  const glasses = fashion.glasses ? getFashionItem(fashion.glasses) : null;
  const outfit = fashion.outfit ? getFashionItem(fashion.outfit) : null;
  const accessory = fashion.accessory ? getFashionItem(fashion.accessory) : null;
  const facePaint = fashion.facePaint ? getFashionItem(fashion.facePaint) : null;
  const eyeshadow = fashion.eyeshadow ? getFashionItem(fashion.eyeshadow) : null;
  const eyeliner = fashion.eyeliner ? getFashionItem(fashion.eyeliner) : null;
  const blush = fashion.blush ? getFashionItem(fashion.blush) : null;
  const lipstick = fashion.lipstick ? getFashionItem(fashion.lipstick) : null;

  const bouncePhase = useMemo(() => Math.random() * Math.PI * 2, []);
  const bounceDur = useMemo(() => 2.2 + Math.random() * 0.8, []);
  const blinkSeed = useMemo(() => 2.8 + Math.random() * 2.4, []);
  const earSeed = useMemo(() => Math.random() * 10, []);

  // Throttled clock (~12fps) for blink / breath / tail — light on iPad
  const [t, setT] = useState(0);
  const startRef = useRef(performance.now());
  const lastTick = useRef(0);
  useAnimationFrame((now) => {
    if (reducedMotion) return;
    if (now - lastTick.current < 80) return;
    lastTick.current = now;
    setT((now - startRef.current) / 1000);
  });

  // Blink: closed for ~0.12s every few seconds
  const blinkCycle = (t + blinkSeed) % blinkSeed;
  const eyeOpen = mood === 'sleepy' ? 0.15 : blinkCycle > blinkSeed - 0.14 ? 0.08 : 1;
  const breath = reducedMotion ? 0 : Math.sin(t * (Math.PI * 2) / bounceDur + bouncePhase) * 0.5 + 0.5;
  const tailAngle = reducedMotion ? 0 : Math.sin(t * 1.6 + bouncePhase) * (moving ? 18 : 10);
  const earTwitch = reducedMotion
    ? 0
    : Math.sin(t * 0.7 + earSeed) > 0.92
      ? Math.sin(t * 22) * 6
      : Math.sin(t * 0.9 + earSeed) * 2;
  const headTilt = reducedMotion
    ? 0
    : selected
      ? Math.sin(t * 0.8) * 3.5
      : Math.sin(t * 0.45 + bouncePhase) * 1.8;
  const lookX = reducedMotion ? 0 : Math.sin(t * 0.35 + bouncePhase) * 1.2;

  const { rx, ry } = bodyRadii(species.bodyShape, stage);
  const furId = `fur-${uid}`;
  const fluffId = `fluff-${uid}`;
  const softId = `soft-${uid}`;
  const cheekId = `cheek-${uid}`;
  const grainId = `grain-${uid}`;
  const shineId = `shine-${uid}`;
  const bellyId = `belly-${uid}`;
  const eyeGradId = `eye-${uid}`;

  const mouthPath = lipstick
    ? mood === 'sad'
      ? 'M 42 66 Q 50 62 58 66'
      : 'M 40 62 Q 50 74 60 62'
    : mood === 'sad'
      ? 'M 42 66 Q 50 61 58 66'
      : mood === 'sleepy'
        ? 'M 44 66 Q 50 68 56 66'
        : mood === 'happy'
          ? 'M 40 62 Q 50 74 60 62'
          : 'M 42 64 Q 50 68 58 64';

  const eyeY = 46;
  const eyeRx =
    species.eyeShape === 'almond' ? 7.5 : species.eyeShape === 'doe' ? 8.5 : 9;
  const eyeRy =
    species.eyeShape === 'almond' ? 9.5 : species.eyeShape === 'sparkle' ? 11 : 10.5;

  // Walk bounce override
  const walkY = moving ? Math.abs(Math.sin(t * 10)) * -6 : 0;

  const shellProps = {
    className: `puffkin-sprite premium ${species.portrait ? 'has-portrait' : ''} ${className} ${selected ? 'selected' : ''} ${moving ? 'is-moving' : ''}`,
    style: {
      width: size,
      height: size * 1.22,
      position: 'relative' as const,
      cursor: onClick ? ('pointer' as const) : ('default' as const),
      transform: `scaleX(${facing})`,
    },
    onClick,
    animate: celebrate
      ? { scale: [1, 1.18, 1], rotate: [0, -8, 8, 0] }
      : bounce && !reducedMotion
        ? {
            y: moving ? undefined : [0, -5 - breath * 3, 0],
          }
        : {},
    transition: celebrate
      ? { duration: 0.55 }
      : bounce && !reducedMotion
        ? {
            y: {
              duration: bounceDur,
              repeat: Infinity,
              ease: 'easeInOut' as const,
              delay: bouncePhase * 0.1,
            },
          }
        : {},
    whileTap: onClick ? { scale: 0.92, scaleY: 0.9, scaleX: 1.05 * facing } : undefined,
  };

  /* Premium multi-pose plush: sit / stand / walk with arm swing frames */
  const poseSet = getPoseSet(speciesId);
  const portraitSrc =
    species.portrait ??
    (SPECIES_PORTRAIT_MAP[speciesId]
      ? PORTRAITS[SPECIES_PORTRAIT_MAP[speciesId]]
      : undefined);

  if ((poseSet || portraitSrc) && stage !== 'egg') {
    const portraitScale = stage === 'baby' ? 0.78 : 1;
    const w = size * portraitScale;
    const isUpright = Boolean(moving || selected || celebrate);
    const h = size * portraitScale * (isUpright ? 1.22 : 1.1);
    const blinkPhase = (t + blinkSeed) % blinkSeed;
    const lidsClosed =
      !reducedMotion && mood !== 'sleepy'
        ? blinkPhase > blinkSeed - 0.16
        : mood === 'sleepy';
    const lookSwing = reducedMotion ? 0 : Math.sin(t * 0.55 + bouncePhase) * 3;

    let poseKey: 'sit' | 'stand' | 'walk1' | 'walk2' = 'sit';
    if (moving && poseSet) {
      poseKey = pickWalkFrame(t, bouncePhase);
    } else if (celebrate && poseSet) {
      poseKey = 'stand';
    } else if (selected && poseSet && mood !== 'sleepy') {
      poseKey = 'stand';
    } else if (mood === 'happy' && poseSet && !reducedMotion) {
      const cycle = (t + bouncePhase) % 6;
      poseKey = cycle > 4.2 ? 'stand' : 'sit';
    } else if (mood === 'sleepy') {
      poseKey = 'sit';
    }

    const frameSrc = poseSet ? poseSet[poseKey] : (portraitSrc as string);

    const gestureEmoji =
      mood === 'sad'
        ? '💧'
        : mood === 'sleepy'
          ? '💤'
          : mood === 'happy'
            ? selected
              ? '💕'
              : '✨'
            : null;
    const showGesture =
      !reducedMotion &&
      !moving &&
      (selected || mood !== 'neutral') &&
      Math.sin(t * 0.7 + bouncePhase) > 0.35;

    const baseShadow = 'drop-shadow(0 14px 10px rgba(40, 20, 50, 0.32))';
    const moodFilter =
      mood === 'sad'
        ? `${baseShadow} saturate(0.82) brightness(0.95)`
        : mood === 'sleepy'
          ? `${baseShadow} saturate(0.9) brightness(0.97)`
          : mood === 'happy'
            ? `${baseShadow} saturate(1.06) brightness(1.04)`
            : baseShadow;

    const puppetClass = moving
      ? 'is-walk'
      : poseKey === 'stand'
        ? 'is-stand'
        : 'is-idle';

    return (
      <motion.div
        className={`puffkin-sprite premium has-portrait live-plush free-cutout pose-${poseKey} ${className} ${selected ? 'selected' : ''} ${moving ? 'is-moving' : ''} mood-${mood}`}
        style={{
          width: w,
          height: h * 1.05,
          position: 'relative',
          cursor: onClick ? 'pointer' : 'default',
          background: 'transparent',
          overflow: 'visible',
        }}
        onClick={onClick}
        animate={
          celebrate
            ? { scale: [1, 1.18, 1], rotate: [0, -12, 12, 0] }
            : {}
        }
        transition={celebrate ? { duration: 0.6 } : {}}
        whileTap={onClick ? { scale: 0.93, y: 4 } : undefined}
      >
        <div
          className={`plush-shadow ${moving ? 'walk' : 'idle'}`}
          style={{
            width: w * (moving ? 0.48 : 0.58),
            height: Math.max(10, w * 0.12),
            animationDuration: reducedMotion ? '0s' : moving ? '0.2s' : `${bounceDur}s`,
            animationDelay: `${bouncePhase * 0.08}s`,
          }}
        />

        <div
          className="plush-facing"
          style={{
            width: w,
            height: h,
            transform: `scaleX(${facing}) scale(${scale})`,
            transformOrigin: '50% 100%',
          }}
        >
          <div
            className={`plush-puppet ${puppetClass} ${reducedMotion ? 'no-motion' : ''}`}
            style={{
              width: '100%',
              height: '100%',
              animationDuration: reducedMotion
                ? '0s'
                : moving
                  ? '0.2s'
                  : poseKey === 'stand'
                    ? '1.4s'
                    : `${bounceDur}s`,
              animationDelay: `${bouncePhase * 0.08}s`,
            }}
          >
            <div
              className="plush-body"
              style={{
                transform: reducedMotion
                  ? undefined
                  : `rotate(${lookSwing * (moving ? 0.35 : 1)}deg)`,
              }}
            >
              <img
                className="puffkin-portrait free-plush-img"
                src={frameSrc}
                alt={species.name}
                draggable={false}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  objectPosition: 'center bottom',
                  background: 'transparent',
                  border: 'none',
                  borderRadius: 0,
                  filter: moodFilter,
                }}
              />
              <div
                className={`plush-eyelids ${lidsClosed ? 'closed' : ''} ${mood === 'sleepy' ? 'drowsy' : ''}`}
                aria-hidden
              />
              {(mood === 'happy' || selected) && <div className="plush-cheeks" aria-hidden />}
            </div>
          </div>
        </div>

        {showGesture && gestureEmoji && (
          <span className="plush-gesture" style={{ transform: `scaleX(${facing})` }}>
            {gestureEmoji}
          </span>
        )}

        {companion && size >= 90 && (
          <motion.div
            className="companion companion-bubble"
            style={{ fontSize: Math.max(14, size * 0.18) }}
            animate={
              reducedMotion ? {} : { y: [0, -5, 0], rotate: [-4, 4, -4] }
            }
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {companion.emoji}
          </motion.div>
        )}

        {showName && (
          <div className="puffkin-name free-name" style={{ transform: `scaleX(${facing})` }}>
            {name ?? species.name}
          </div>
        )}
        {selected && <div className="plush-select-glow" aria-hidden />}
      </motion.div>
    );
  }

  return (
    <motion.div {...shellProps}>
      <svg
        viewBox="0 0 100 118"
        width={size}
        height={size * 1.18}
        style={{
          overflow: 'visible',
          transform: `translateY(${walkY}px)`,
        }}
      >
        <defs>
          <radialGradient id={furId} cx="36%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="22%" stopColor={bodyColor} stopOpacity="1" />
            <stop offset="68%" stopColor={bodyColor} stopOpacity="1" />
            <stop offset="100%" stopColor={secondary} stopOpacity="1" />
          </radialGradient>
          <radialGradient id={fluffId} cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor={bodyColor} stopOpacity="0" />
            <stop offset="100%" stopColor={secondary} stopOpacity="0.4" />
          </radialGradient>
          <radialGradient id={cheekId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={blush?.colors[0] ?? '#FF9AA2'} stopOpacity="0.65" />
            <stop offset="100%" stopColor={blush?.colors[0] ?? '#FF9AA2'} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={bellyId} cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="55%" stopColor={belly} stopOpacity="0.95" />
            <stop offset="100%" stopColor={belly} stopOpacity="0.2" />
          </radialGradient>
          <radialGradient id={eyeGradId} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor={lighten(species.eyeColor, 35)} />
            <stop offset="55%" stopColor={species.eyeColor} />
            <stop offset="100%" stopColor={darken(species.eyeColor, 25)} />
          </radialGradient>
          <linearGradient id={shineId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <filter id={softId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="blur" />
            <feOffset in="blur" dy="2.8" result="off" />
            <feComponentTransfer in="off" result="shadow">
              <feFuncA type="linear" slope="0.2" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Fur grain / soft volume texture */}
          <filter id={grainId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="3" seed="7" result="n" />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.07 0"
              result="grain"
            />
            <feBlend in="SourceGraphic" in2="grain" mode="soft-light" />
          </filter>
          <clipPath id={`body-clip-${uid}`}>
            <ellipse cx="50" cy="60" rx={rx} ry={ry} />
          </clipPath>
        </defs>

        {/* Soft ground shadow — stretches when walking */}
        <ellipse
          cx="50"
          cy="108"
          rx={moving ? 26 : 28 + breath * 2}
          ry={moving ? 4.5 : 6.2}
          fill="rgba(90,60,110,0.16)"
        />

        <g
          transform={`translate(50,58) scale(${scale}) rotate(${headTilt}) translate(-50,-58)`}
          filter={`url(#${softId})`}
        >
          {/* Tail — behind body, animated sway */}
          <g
            transform={`translate(78,72) rotate(${tailAngle})`}
            style={{ transformOrigin: '0 0' }}
          >
            {renderTail(species.tailStyle, bodyColor, secondary, species.accentColor)}
          </g>

          {/* Outer fluff halo */}
          <ellipse cx="50" cy="60" rx={rx + 6} ry={ry + 5} fill={`url(#${fluffId})`} />

          {/* Ears with twitch */}
          <g transform={`translate(0, ${-earTwitch * 0.15})`}>
            {renderEars(
              species.earStyle,
              bodyColor,
              species.accentColor,
              earTwitch,
              species.animal,
            )}
          </g>

          {/* Body base layers for volume */}
          <ellipse cx="50" cy="62" rx={rx + 2} ry={ry + 1} fill={secondary} opacity="0.55" />
          <ellipse
            cx="50"
            cy="60"
            rx={rx}
            ry={ry * (1 + breath * 0.018)}
            fill={`url(#${furId})`}
            filter={`url(#${grainId})`}
          />

          {/* Fur tuft silhouette bumps */}
          <ellipse cx={50 - rx + 2} cy="56" rx="9" ry="13" fill={bodyColor} opacity="0.88" />
          <ellipse cx={50 + rx - 2} cy="56" rx="9" ry="13" fill={bodyColor} opacity="0.88" />
          <ellipse cx="30" cy={60 + ry - 8} rx="11" ry="9" fill={bodyColor} opacity="0.75" />
          <ellipse cx="70" cy={60 + ry - 8} rx="11" ry="9" fill={bodyColor} opacity="0.75" />
          <ellipse cx="50" cy={60 + ry - 2} rx="15" ry="8" fill={secondary} opacity="0.45" />

          {/* Soft belly patch */}
          <ellipse cx="50" cy="68" rx={rx * 0.55} ry={ry * 0.48} fill={`url(#${bellyId})`} />

          {/* Shine / light catch */}
          <ellipse cx="38" cy="48" rx="15" ry="11" fill={`url(#${shineId})`} />
          <ellipse cx="34" cy="45" rx="5" ry="3.5" fill="#fff" opacity="0.45" />

          {/* Patterns / markings */}
          {renderPattern(species.pattern, species.accentColor, species.markingColor)}

          {/* Outfit layer */}
          {outfit && (
            <g>
              <ellipse cx="50" cy="82" rx={rx * 0.88} ry="17" fill={outfit.colors[0]} opacity="0.92" />
              <ellipse cx="50" cy="76" rx={rx * 0.78} ry="5" fill="#fff" opacity="0.22" />
              {outfit.colors[1] && (
                <ellipse cx="50" cy="88" rx="16" ry="5" fill={outfit.colors[1]} opacity="0.55" />
              )}
              {outfit.id === 'outfit-tutu' && (
                <>
                  <ellipse cx="35" cy="86" rx="10" ry="8" fill={outfit.colors[0]} opacity="0.7" />
                  <ellipse cx="65" cy="86" rx="10" ry="8" fill={outfit.colors[0]} opacity="0.7" />
                </>
              )}
              {outfit.id === 'outfit-cape' && (
                <path
                  d="M28 70 Q20 90 30 100 Q50 92 70 100 Q80 90 72 70"
                  fill={outfit.colors[0]}
                  opacity="0.75"
                />
              )}
            </g>
          )}

          {/* —— Face —— */}
          {/* Eyeshadow lids */}
          {eyeshadow && (
            <>
              <ellipse
                cx={38 + lookX}
                cy={eyeY - 2}
                rx={eyeRx + 3}
                ry={5}
                fill={eyeshadow.colors[0]}
                opacity={eyeshadow.intensity ?? 0.55}
              />
              <ellipse
                cx={62 + lookX}
                cy={eyeY - 2}
                rx={eyeRx + 3}
                ry={5}
                fill={eyeshadow.colors[0]}
                opacity={eyeshadow.intensity ?? 0.55}
              />
              {eyeshadow.colors[1] && (
                <>
                  <ellipse cx={38 + lookX} cy={eyeY - 3.5} rx={eyeRx} ry={2.5} fill={eyeshadow.colors[1]} opacity="0.45" />
                  <ellipse cx={62 + lookX} cy={eyeY - 3.5} rx={eyeRx} ry={2.5} fill={eyeshadow.colors[1]} opacity="0.45" />
                </>
              )}
            </>
          )}

          {/* Blush cheeks */}
          {(blush || mood === 'happy' || facePaint?.id === 'face-blush') && (
            <>
              <ellipse
                cx="26"
                cy="60"
                rx="8"
                ry="5.5"
                fill={blush ? `url(#${cheekId})` : `url(#${cheekId})`}
                opacity={blush ? (blush.intensity ?? 0.5) + 0.2 : 0.85}
              />
              <ellipse
                cx="74"
                cy="60"
                rx="8"
                ry="5.5"
                fill={`url(#${cheekId})`}
                opacity={blush ? (blush.intensity ?? 0.5) + 0.2 : 0.85}
              />
            </>
          )}

          {/* Face paint extras */}
          {renderFacePaint(facePaint ?? undefined)}

          {/* Eyes with eyelids + lashes + blink */}
          {mood === 'sleepy' && eyeOpen < 0.3 ? (
            <>
              <path
                d={`M${30 + lookX} ${eyeY} Q${38 + lookX} ${eyeY + 5} ${46 + lookX} ${eyeY}`}
                stroke={species.eyeColor}
                strokeWidth="2.8"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d={`M${54 + lookX} ${eyeY} Q${62 + lookX} ${eyeY + 5} ${70 + lookX} ${eyeY}`}
                stroke={species.eyeColor}
                strokeWidth="2.8"
                fill="none"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              {/* White + iris clipped by blink scale */}
              {[38, 62].map((cx, i) => (
                <g key={i} transform={`translate(${cx + lookX},${eyeY}) scale(1, ${eyeOpen}) translate(${-cx}, ${-eyeY})`}>
                  <ellipse cx={cx} cy={eyeY} rx={eyeRx} ry={eyeRy} fill="#fff" />
                  {/* Soft eyelid crease top */}
                  <path
                    d={`M${cx - eyeRx} ${eyeY - 1} Q${cx} ${eyeY - eyeRy - 1} ${cx + eyeRx} ${eyeY - 1}`}
                    fill={bodyColor}
                    opacity="0.15"
                  />
                  <ellipse
                    cx={cx + 1 + lookX * 0.3}
                    cy={eyeY + 1.2}
                    rx={eyeRx * 0.58}
                    ry={eyeRy * 0.6}
                    fill={`url(#${eyeGradId})`}
                  />
                  <ellipse
                    cx={cx + 1.2 + lookX * 0.3}
                    cy={eyeY + 1.5}
                    rx={eyeRx * 0.3}
                    ry={eyeRy * 0.34}
                    fill="#1a1028"
                  />
                  {/* Specular highlights */}
                  <circle cx={cx + 3} cy={eyeY - 2.5} r="2.3" fill="#fff" />
                  <circle cx={cx - 2} cy={eyeY + 3} r="1" fill="#fff" opacity="0.65" />
                  {species.eyeShape === 'sparkle' && (
                    <path
                      d={`M${cx + 4} ${eyeY - 5} L${cx + 4.8} ${eyeY - 3} L${cx + 6.5} ${eyeY - 3} L${cx + 5.2} ${eyeY - 1.8} L${cx + 5.8} ${eyeY} L${cx + 4} ${eyeY - 1} L${cx + 2.2} ${eyeY} L${cx + 2.8} ${eyeY - 1.8} L${cx + 1.5} ${eyeY - 3} L${cx + 3.2} ${eyeY - 3} Z`}
                      fill="#fff"
                      opacity="0.85"
                    />
                  )}
                </g>
              ))}

              {/* Eyelashes */}
              <g opacity={0.75}>
                <path d={`M${28 + lookX} ${eyeY - 6} Q${30 + lookX} ${eyeY - 11} ${33 + lookX} ${eyeY - 8}`} stroke={species.eyeColor} strokeWidth="1.4" fill="none" strokeLinecap="round" />
                <path d={`M${32 + lookX} ${eyeY - 8} Q${34 + lookX} ${eyeY - 12} ${37 + lookX} ${eyeY - 8.5}`} stroke={species.eyeColor} strokeWidth="1.3" fill="none" strokeLinecap="round" />
                <path d={`M${67 + lookX} ${eyeY - 8} Q${70 + lookX} ${eyeY - 12} ${72 + lookX} ${eyeY - 8.5}`} stroke={species.eyeColor} strokeWidth="1.3" fill="none" strokeLinecap="round" />
                <path d={`M${71 + lookX} ${eyeY - 6} Q${74 + lookX} ${eyeY - 11} ${76 + lookX} ${eyeY - 8}`} stroke={species.eyeColor} strokeWidth="1.4" fill="none" strokeLinecap="round" />
              </g>

              {/* Eyeliner wings */}
              {eyeliner && (
                <g opacity={eyeliner.intensity ?? 0.8}>
                  <path
                    d={`M${29 + lookX} ${eyeY + 1} Q${24 + lookX} ${eyeY - 2} ${20 + lookX} ${eyeY - 4}`}
                    stroke={eyeliner.colors[0]}
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M${71 + lookX} ${eyeY + 1} Q${76 + lookX} ${eyeY - 2} ${80 + lookX} ${eyeY - 4}`}
                    stroke={eyeliner.colors[0]}
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {eyeliner.id === 'liner-heart' && (
                    <>
                      <path d={`M${18 + lookX} ${eyeY - 6} Q${16 + lookX} ${eyeY - 9} ${20 + lookX} ${eyeY - 8} Q${22 + lookX} ${eyeY - 9} ${20 + lookX} ${eyeY - 5}`} fill={eyeliner.colors[0]} opacity="0.85" />
                      <path d={`M${82 + lookX} ${eyeY - 6} Q${84 + lookX} ${eyeY - 9} ${80 + lookX} ${eyeY - 8} Q${78 + lookX} ${eyeY - 9} ${80 + lookX} ${eyeY - 5}`} fill={eyeliner.colors[0]} opacity="0.85" />
                    </>
                  )}
                  {eyeliner.id === 'liner-sparkle' && (
                    <>
                      <circle cx={22 + lookX} cy={eyeY - 5} r="1.4" fill={eyeliner.colors[0]} />
                      <circle cx={78 + lookX} cy={eyeY - 5} r="1.4" fill={eyeliner.colors[0]} />
                    </>
                  )}
                </g>
              )}

              {/* Brow expression */}
              {mood === 'happy' && (
                <>
                  <path d={`M${30 + lookX} ${eyeY - 12} Q${38 + lookX} ${eyeY - 15} ${46 + lookX} ${eyeY - 12}`} stroke={species.eyeColor} strokeWidth="1.3" fill="none" opacity="0.28" strokeLinecap="round" />
                  <path d={`M${54 + lookX} ${eyeY - 12} Q${62 + lookX} ${eyeY - 15} ${70 + lookX} ${eyeY - 12}`} stroke={species.eyeColor} strokeWidth="1.3" fill="none" opacity="0.28" strokeLinecap="round" />
                </>
              )}
              {mood === 'sad' && (
                <>
                  <path d={`M${30 + lookX} ${eyeY - 10} Q${38 + lookX} ${eyeY - 7} ${46 + lookX} ${eyeY - 10}`} stroke={species.eyeColor} strokeWidth="1.5" fill="none" opacity="0.35" strokeLinecap="round" />
                  <path d={`M${54 + lookX} ${eyeY - 10} Q${62 + lookX} ${eyeY - 7} ${70 + lookX} ${eyeY - 10}`} stroke={species.eyeColor} strokeWidth="1.5" fill="none" opacity="0.35" strokeLinecap="round" />
                </>
              )}
            </>
          )}

          {/* Soft nose — animal-tinted */}
          {species.animal === 'cat' || species.animal === 'fox' ? (
            <path
              d="M46 58 L50 62 L54 58 Q50 56 46 58"
              fill={species.accentColor}
              opacity="0.85"
            />
          ) : (
            <>
              <ellipse cx="50" cy="59" rx="3.8" ry="2.8" fill={species.accentColor} opacity="0.8" />
              <ellipse cx="49" cy="58" rx="1.3" ry="0.9" fill="#fff" opacity="0.5" />
            </>
          )}

          {/* Mouth / lipstick */}
          {lipstick ? (
            <g>
              <path
                d={mouthPath}
                stroke={lipstick.colors[0]}
                strokeWidth="3.2"
                fill="none"
                strokeLinecap="round"
                opacity={lipstick.intensity ?? 0.85}
              />
              <ellipse cx="50" cy="66" rx="4" ry="2" fill={lipstick.colors[0]} opacity="0.35" />
            </g>
          ) : (
            <path
              d={mouthPath}
              stroke={species.eyeColor}
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
              opacity="0.62"
            />
          )}

          {/* Tiny whiskers for cat/fox/raccoon */}
          {(species.animal === 'cat' || species.animal === 'fox' || species.animal === 'raccoon') && (
            <g opacity="0.35" stroke={species.eyeColor} strokeWidth="1" strokeLinecap="round">
              <line x1="18" y1="58" x2="30" y2="60" />
              <line x1="18" y1="62" x2="30" y2="63" />
              <line x1="70" y1="60" x2="82" y2="58" />
              <line x1="70" y1="63" x2="82" y2="62" />
            </g>
          )}

          {/* Glasses */}
          {glasses && (
            <g opacity="0.95">
              {glasses.id === 'glass-heart' ? (
                <>
                  <path d="M30 46 Q38 40 46 48 Q38 58 30 48 Q28 46 30 46" fill={glasses.colors[0]} opacity="0.35" stroke={glasses.colors[0]} strokeWidth="2" />
                  <path d="M54 46 Q62 40 70 48 Q62 58 54 48 Q52 46 54 46" fill={glasses.colors[0]} opacity="0.35" stroke={glasses.colors[0]} strokeWidth="2" />
                </>
              ) : (
                <>
                  <circle cx="38" cy="48" r="10.5" fill="rgba(255,255,255,0.18)" stroke={glasses.colors[0]} strokeWidth="2.6" />
                  <circle cx="62" cy="48" r="10.5" fill="rgba(255,255,255,0.18)" stroke={glasses.colors[0]} strokeWidth="2.6" />
                </>
              )}
              <line x1="48.5" y1="49" x2="51.5" y2="49" stroke={glasses.colors[0]} strokeWidth="2.4" strokeLinecap="round" />
              <line x1="27.5" y1="48" x2="20" y2="45" stroke={glasses.colors[0]} strokeWidth="2" strokeLinecap="round" />
              <line x1="72.5" y1="48" x2="80" y2="45" stroke={glasses.colors[0]} strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {/* Hats */}
          {hat && renderHat(hat.id, hat.colors)}

          {/* Accessories */}
          {renderAccessory(accessory ?? undefined)}
        </g>
      </svg>

      {/* Companion bubble */}
      {companion && stage !== 'egg' && (
        <motion.div
          className="companion companion-bubble"
          style={{ fontSize: Math.max(18, size * 0.24) }}
          animate={
            reducedMotion
              ? {}
              : { y: [0, -7, 0], rotate: [-5, 5, -5], scale: [1, 1.05, 1] }
          }
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.25,
          }}
        >
          {companion.emoji}
        </motion.div>
      )}

      {showName && (
        <div className="puffkin-name" style={{ transform: `scaleX(${facing})` }}>
          {name ?? species.name}
        </div>
      )}
      {selected && <div className="select-ring" />}
    </motion.div>
  );
}

function lighten(hex: string, pct: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  if (Number.isNaN(n)) return hex;
  const r = Math.min(255, ((n >> 16) & 0xff) + pct);
  const g = Math.min(255, ((n >> 8) & 0xff) + pct);
  const b = Math.min(255, (n & 0xff) + pct);
  return `rgb(${r},${g},${b})`;
}

function darken(hex: string, pct: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  if (Number.isNaN(n)) return hex;
  const r = Math.max(0, ((n >> 16) & 0xff) - pct);
  const g = Math.max(0, ((n >> 8) & 0xff) - pct);
  const b = Math.max(0, (n & 0xff) - pct);
  return `rgb(${r},${g},${b})`;
}

function renderTail(
  style: string,
  body: string,
  secondary: string,
  accent: string,
) {
  switch (style) {
    case 'bunny':
      return (
        <g>
          <ellipse cx="6" cy="2" rx="10" ry="9" fill={body} />
          <ellipse cx="4" cy="0" rx="5" ry="4" fill="#fff" opacity="0.45" />
        </g>
      );
    case 'cat':
      return (
        <g>
          <path
            d="M0 0 Q18 -22 28 -8 Q32 4 22 10"
            stroke={body}
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M0 0 Q18 -22 28 -8 Q32 4 22 10"
            stroke={accent}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            opacity="0.35"
          />
          <ellipse cx="24" cy="8" rx="5" ry="4" fill={body} />
        </g>
      );
    case 'fox':
      return (
        <g>
          <path
            d="M0 2 Q16 -18 30 -6 Q36 6 20 12"
            fill={body}
            opacity="0.95"
          />
          <path
            d="M8 0 Q18 -12 28 -2 Q30 6 18 8"
            fill={secondary}
            opacity="0.5"
          />
          <ellipse cx="30" cy="-4" rx="7" ry="6" fill="#fff" opacity="0.7" />
        </g>
      );
    case 'puff':
      return (
        <g>
          <ellipse cx="10" cy="4" rx="12" ry="10" fill={body} />
          <ellipse cx="14" cy="2" rx="7" ry="6" fill={secondary} opacity="0.5" />
          <ellipse cx="8" cy="0" rx="4" ry="3" fill="#fff" opacity="0.4" />
        </g>
      );
    case 'short':
      return <ellipse cx="4" cy="2" rx="7" ry="6" fill={body} />;
    case 'none':
      return null;
    default: // fluffball
      return (
        <g>
          <ellipse cx="8" cy="4" rx="11" ry="10" fill={body} />
          <ellipse cx="10" cy="2" rx="6" ry="5" fill="#fff" opacity="0.35" />
          <ellipse cx="4" cy="6" rx="4" ry="3.5" fill={secondary} opacity="0.5" />
        </g>
      );
  }
}

function renderEars(
  style: string,
  body: string,
  accent: string,
  twitch: number,
  animal: string,
) {
  const tw = twitch;
  switch (style) {
    case 'pointy':
    case 'fox':
      return (
        <g>
          <g transform={`rotate(${-8 + tw} 28 30)`}>
            <path d="M18 44 Q14 4 42 26" fill={body} />
            <path d="M22 38 Q20 14 36 28" fill={accent} opacity="0.4" />
          </g>
          <g transform={`rotate(${8 - tw} 72 30)`}>
            <path d="M82 44 Q86 4 58 26" fill={body} />
            <path d="M78 38 Q80 14 64 28" fill={accent} opacity="0.4" />
          </g>
        </g>
      );
    case 'cat':
      return (
        <g>
          <g transform={`rotate(${-4 + tw} 28 28)`}>
            <path d="M20 42 L22 12 L42 32 Z" fill={body} />
            <path d="M24 36 L26 18 L38 30 Z" fill={accent} opacity="0.45" />
          </g>
          <g transform={`rotate(${4 - tw} 72 28)`}>
            <path d="M80 42 L78 12 L58 32 Z" fill={body} />
            <path d="M76 36 L74 18 L62 30 Z" fill={accent} opacity="0.45" />
          </g>
        </g>
      );
    case 'tall':
      return (
        <g>
          <g transform={`rotate(${-6 + tw} 30 30)`}>
            <ellipse cx="28" cy="14" rx="9" ry="22" fill={body} />
            <ellipse cx="28" cy="16" rx="5" ry="14" fill={accent} opacity="0.4" />
          </g>
          <g transform={`rotate(${6 - tw} 70 30)`}>
            <ellipse cx="72" cy="14" rx="9" ry="22" fill={body} />
            <ellipse cx="72" cy="16" rx="5" ry="14" fill={accent} opacity="0.4" />
          </g>
        </g>
      );
    case 'floppy':
      return (
        <g>
          <g transform={`rotate(${-28 + tw * 0.5} 20 40)`}>
            <ellipse cx="18" cy="48" rx="12" ry="22" fill={body} />
            <ellipse cx="17" cy="50" rx="7" ry="14" fill={accent} opacity="0.38" />
          </g>
          <g transform={`rotate(${28 - tw * 0.5} 80 40)`}>
            <ellipse cx="82" cy="48" rx="12" ry="22" fill={body} />
            <ellipse cx="83" cy="50" rx="7" ry="14" fill={accent} opacity="0.38" />
          </g>
        </g>
      );
    case 'bear':
      return (
        <g>
          <ellipse cx="26" cy="28" rx="14" ry="13" fill={body} />
          <ellipse cx="74" cy="28" rx="14" ry="13" fill={body} />
          <ellipse cx="26" cy="29" rx="8" ry="7" fill={accent} opacity="0.4" />
          <ellipse cx="74" cy="29" rx="8" ry="7" fill={accent} opacity="0.4" />
        </g>
      );
    case 'tuft':
      return (
        <g>
          <ellipse cx="30" cy="24" rx="11" ry="15" fill={body} />
          <ellipse cx="70" cy="24" rx="11" ry="15" fill={body} />
          <path d="M46 16 Q50 2 54 16 Q50 11 46 16" fill={accent} />
          <path d="M48 14 Q50 7 52 14" fill={body} />
          {animal === 'owl' && (
            <>
              <ellipse cx="30" cy="26" rx="6" ry="8" fill={accent} opacity="0.3" />
              <ellipse cx="70" cy="26" rx="6" ry="8" fill={accent} opacity="0.3" />
            </>
          )}
        </g>
      );
    default: // round
      return (
        <g>
          <g transform={`rotate(${tw * 0.4} 26 26)`}>
            <ellipse cx="26" cy="26" rx="15" ry="17" fill={body} />
            <ellipse cx="26" cy="28" rx="9" ry="10" fill={accent} opacity="0.42" />
            <ellipse cx="24" cy="22" rx="5" ry="4" fill="#fff" opacity="0.35" />
          </g>
          <g transform={`rotate(${-tw * 0.4} 74 26)`}>
            <ellipse cx="74" cy="26" rx="15" ry="17" fill={body} />
            <ellipse cx="74" cy="28" rx="9" ry="10" fill={accent} opacity="0.42" />
            <ellipse cx="72" cy="22" rx="5" ry="4" fill="#fff" opacity="0.35" />
          </g>
        </g>
      );
  }
}

function renderPattern(pattern: string, accent: string, marking?: string) {
  const m = marking ?? accent;
  switch (pattern) {
    case 'spots':
      return (
        <>
          <circle cx="30" cy="56" r="5.5" fill={accent} opacity="0.32" />
          <circle cx="70" cy="64" r="4.5" fill={accent} opacity="0.32" />
          <circle cx="54" cy="78" r="4" fill={accent} opacity="0.28" />
          <circle cx="38" cy="72" r="3" fill={accent} opacity="0.25" />
          <circle cx="62" cy="52" r="3.5" fill={accent} opacity="0.22" />
        </>
      );
    case 'stripes':
      return (
        <>
          <path d="M18 48 Q50 42 82 48" stroke={accent} strokeWidth="3.5" fill="none" opacity="0.28" strokeLinecap="round" />
          <path d="M20 62 Q50 56 80 62" stroke={accent} strokeWidth="3.5" fill="none" opacity="0.24" strokeLinecap="round" />
          <path d="M24 74 Q50 70 76 74" stroke={accent} strokeWidth="2.5" fill="none" opacity="0.2" strokeLinecap="round" />
        </>
      );
    case 'hearts':
      return (
        <path
          d="M58 46 C58 42 64 40 68 44 C72 40 78 42 78 46 C78 54 68 60 68 60 C68 60 58 54 58 46"
          fill={accent}
          opacity="0.42"
        />
      );
    case 'stars':
      return (
        <path
          d="M70 48 L72.5 54.5 L79 54.5 L74 58.5 L76 65 L70 61 L64 65 L66 58.5 L61 54.5 L67.5 54.5 Z"
          fill={accent}
          opacity="0.55"
        />
      );
    case 'patches':
      return (
        <>
          <ellipse cx="32" cy="58" rx="12" ry="10" fill={m} opacity="0.28" />
          <ellipse cx="68" cy="70" rx="10" ry="8" fill={accent} opacity="0.25" />
        </>
      );
    case 'mask':
      return (
        <ellipse cx="50" cy="48" rx="28" ry="12" fill={m} opacity="0.22" />
      );
    case 'freckles':
      return (
        <>
          {[
            [28, 58],
            [32, 62],
            [26, 63],
            [72, 58],
            [68, 62],
            [74, 63],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.3" fill={accent} opacity="0.45" />
          ))}
        </>
      );
    default:
      return null;
  }
}

function renderFacePaint(item: ReturnType<typeof getFashionItem>) {
  if (!item) return null;
  const c = item.colors[0];
  switch (item.id) {
    case 'face-freckles':
      return (
        <>
          <circle cx="26" cy="58" r="1.3" fill={c} opacity="0.65" />
          <circle cx="32" cy="62" r="1.1" fill={c} opacity="0.55" />
          <circle cx="28" cy="64" r="1" fill={c} opacity="0.5" />
          <circle cx="74" cy="58" r="1.3" fill={c} opacity="0.65" />
          <circle cx="68" cy="62" r="1.1" fill={c} opacity="0.55" />
          <circle cx="72" cy="64" r="1" fill={c} opacity="0.5" />
        </>
      );
    case 'face-star':
      return (
        <path d="M72 56 L73 59 L76 59 L74 61 L75 64 L72 62 L69 64 L70 61 L68 59 L71 59 Z" fill={c} />
      );
    case 'face-heart':
      return (
        <>
          <path d="M28 66 Q34 72 40 66" stroke={c} strokeWidth="1.6" fill="none" opacity="0.75" />
          <path d="M60 66 Q66 72 72 66" stroke={c} strokeWidth="1.6" fill="none" opacity="0.75" />
        </>
      );
    case 'face-butterfly':
      return (
        <>
          <ellipse cx="28" cy="56" rx="8" ry="5" fill={c} opacity="0.45" transform="rotate(-20 28 56)" />
          <ellipse cx="72" cy="56" rx="8" ry="5" fill={item.colors[1] ?? c} opacity="0.45" transform="rotate(20 72 56)" />
        </>
      );
    case 'face-paw':
      return (
        <g opacity="0.5" fill={c}>
          <ellipse cx="72" cy="70" rx="4" ry="3.5" />
          <circle cx="68" cy="65" r="1.5" />
          <circle cx="72" cy="63.5" r="1.5" />
          <circle cx="76" cy="65" r="1.5" />
        </g>
      );
    case 'face-sparkles':
      return (
        <>
          <circle cx="24" cy="52" r="1.5" fill={c} />
          <circle cx="76" cy="54" r="1.2" fill={c} />
          <circle cx="30" cy="72" r="1" fill={item.colors[1] ?? '#fff'} />
          <circle cx="70" cy="74" r="1.1" fill={c} />
        </>
      );
    case 'face-hearts-scatter':
      return (
        <path
          d="M24 70 C24 68 27 67 28 69 C29 67 32 68 32 70 C32 73 28 75 28 75 C28 75 24 73 24 70"
          fill={c}
          opacity="0.7"
        />
      );
    default:
      return null;
  }
}

function renderAccessory(accessory: ReturnType<typeof getFashionItem>) {
  if (!accessory) return null;
  switch (accessory.id) {
    case 'acc-scarf':
      return (
        <>
          <path d="M28 74 Q50 90 72 74" stroke={accessory.colors[0]} strokeWidth="7.5" fill="none" strokeLinecap="round" />
          <path d="M62 82 L70 98" stroke={accessory.colors[0]} strokeWidth="5.5" strokeLinecap="round" />
        </>
      );
    case 'acc-bowtie':
      return (
        <g>
          <path d="M38 76 L50 82 L62 76 L50 88 Z" fill={accessory.colors[0]} />
          <circle cx="50" cy="80" r="3.2" fill={accessory.colors[1] ?? '#fff'} />
        </g>
      );
    case 'acc-wings':
      return (
        <>
          <ellipse cx="12" cy="58" rx="15" ry="22" fill={accessory.colors[0]} opacity="0.55" />
          <ellipse cx="88" cy="58" rx="15" ry="22" fill={accessory.colors[0]} opacity="0.55" />
          <ellipse cx="12" cy="58" rx="8" ry="12" fill="#fff" opacity="0.28" />
          <ellipse cx="88" cy="58" rx="8" ry="12" fill="#fff" opacity="0.28" />
        </>
      );
    case 'acc-bell':
      return (
        <>
          <circle cx="50" cy="92" r="6.5" fill={accessory.colors[0]} />
          <circle cx="50" cy="92" r="2.2" fill="#fff" opacity="0.5" />
          <line x1="50" y1="85.5" x2="50" y2="80" stroke={accessory.colors[0]} strokeWidth="2" />
        </>
      );
    case 'acc-backpack':
      return <rect x="66" y="66" width="16" height="18" rx="4" fill={accessory.colors[0]} opacity="0.92" />;
    case 'acc-necklace':
      return <path d="M32 72 Q50 86 68 72" stroke={accessory.colors[0]} strokeWidth="2.5" fill="none" />;
    case 'acc-flower':
      return <circle cx="22" cy="68" r="5.5" fill={accessory.colors[0]} opacity="0.9" />;
    case 'acc-collar':
      return (
        <>
          <path d="M30 76 Q50 86 70 76" stroke={accessory.colors[0]} strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="84" r="3.5" fill={accessory.colors[1] ?? '#fff'} />
        </>
      );
    case 'acc-wand':
      return (
        <g>
          <line x1="78" y1="90" x2="88" y2="50" stroke={accessory.colors[0]} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M88 46 L90 52 L96 52 L91 56 L93 62 L88 58 L83 62 L85 56 L80 52 L86 52 Z" fill={accessory.colors[1] ?? '#FFD93D'} />
        </g>
      );
    default:
      return null;
  }
}

function renderHat(id: string, colors: string[]) {
  if (id === 'hat-bow' || id === 'hat-ribbon') {
    return (
      <g>
        <ellipse cx="42" cy="16" rx="10" ry="7" fill={colors[0]} />
        <ellipse cx="58" cy="16" rx="10" ry="7" fill={colors[0]} />
        <circle cx="50" cy="16" r="5" fill={colors[1] ?? '#fff'} />
      </g>
    );
  }
  if (id === 'hat-crown') {
    return (
      <g>
        <path d="M28 26 L34 8 L42 18 L50 4 L58 18 L66 8 L72 26 Z" fill={colors[0]} stroke={colors[1] ?? '#E8B800'} strokeWidth="1" />
        <circle cx="50" cy="12" r="2.5" fill="#fff" opacity="0.75" />
      </g>
    );
  }
  if (id === 'hat-flower') {
    return (
      <g>
        {[0, 72, 144, 216, 288].map((a, i) => (
          <ellipse
            key={i}
            cx={50 + Math.cos((a * Math.PI) / 180) * 9}
            cy={14 + Math.sin((a * Math.PI) / 180) * 9}
            rx="5.5"
            ry="5.5"
            fill={colors[i % colors.length]}
            opacity="0.92"
          />
        ))}
        <circle cx="50" cy="14" r="4.5" fill="#FFE566" />
      </g>
    );
  }
  if (id === 'hat-beanie') {
    return (
      <g>
        <path d="M26 32 Q50 2 74 32" fill={colors[0]} />
        <ellipse cx="50" cy="30" rx="24" ry="6" fill={colors[0]} />
        <circle cx="50" cy="6" r="5.5" fill={colors[1] ?? '#fff'} />
      </g>
    );
  }
  if (id === 'hat-star') {
    return (
      <path
        d="M50 0 L54 12 L66 12 L56 20 L60 32 L50 24 L40 32 L44 20 L34 12 L46 12 Z"
        fill={colors[0]}
        opacity="0.95"
      />
    );
  }
  if (id === 'hat-chef') {
    return (
      <g>
        <ellipse cx="50" cy="12" rx="20" ry="11" fill="#fff" />
        <rect x="36" y="16" width="28" height="12" rx="2" fill="#fff" />
        <ellipse cx="38" cy="10" rx="7" ry="6" fill="#fff" />
        <ellipse cx="62" cy="10" rx="7" ry="6" fill="#fff" />
      </g>
    );
  }
  if (id === 'hat-party') {
    return (
      <g>
        <path d="M50 2 L66 28 L34 28 Z" fill={colors[0]} />
        <circle cx="50" cy="2" r="3.5" fill={colors[1] ?? '#FFE566'} />
      </g>
    );
  }
  if (id === 'hat-cap') {
    return (
      <g>
        <ellipse cx="50" cy="22" rx="22" ry="10" fill={colors[0]} />
        <path d="M50 12 Q72 16 78 26 L50 26 Z" fill={colors[0]} />
      </g>
    );
  }
  if (id === 'hat-ears') {
    return (
      <g>
        <path d="M28 28 L30 8 L44 24" fill={colors[0]} />
        <path d="M72 28 L70 8 L56 24" fill={colors[0]} />
        <path d="M30 24 L32 12 L40 22" fill={colors[1] ?? '#fff'} opacity="0.5" />
        <path d="M70 24 L68 12 L60 22" fill={colors[1] ?? '#fff'} opacity="0.5" />
      </g>
    );
  }
  if (id === 'hat-beret') {
    return (
      <g>
        <ellipse cx="48" cy="18" rx="22" ry="12" fill={colors[0]} />
        <ellipse cx="42" cy="14" rx="8" ry="4" fill="#fff" opacity="0.2" />
        <circle cx="62" cy="10" r="3" fill={colors[1] ?? '#F1C40F'} />
      </g>
    );
  }
  return null;
}

export default PuffkinSprite;
