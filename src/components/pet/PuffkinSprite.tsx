/**
 * Premium fluffy Puffkin SVG character
 * Soft fur layers, big expressive eyes, squash-bounce, fashion overlays
 */
import { motion } from 'framer-motion';
import { useMemo, useId } from 'react';
import type { FashionLoadout, GrowthStage } from '../../types/game';
import { getSpecies, getCompanion } from '../../data/puffkins';
import { getFashionItem } from '../../data/items';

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
  /** Extra joy reaction scale pop */
  celebrate?: boolean;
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
}: Props) {
  const uid = useId().replace(/:/g, '');
  const species = getSpecies(speciesId);
  const companion = getCompanion(companionId ?? species.companionId);
  const scale = stage === 'baby' ? 0.7 : stage === 'egg' ? 0.5 : 1;

  const bodyColor = fashion.colorVariant
    ? (getFashionItem(fashion.colorVariant)?.colors[0] ?? species.baseColor)
    : species.baseColor;
  const secondary = fashion.colorVariant
    ? (getFashionItem(fashion.colorVariant)?.colors[1] ?? species.secondaryColor)
    : species.secondaryColor;

  const hat = fashion.hat ? getFashionItem(fashion.hat) : null;
  const glasses = fashion.glasses ? getFashionItem(fashion.glasses) : null;
  const outfit = fashion.outfit ? getFashionItem(fashion.outfit) : null;
  const accessory = fashion.accessory ? getFashionItem(fashion.accessory) : null;
  const facePaint = fashion.facePaint ? getFashionItem(fashion.facePaint) : null;

  const bouncePhase = useMemo(() => 0.15 + Math.random() * 0.35, []);
  const bounceDur = useMemo(() => 1.35 + Math.random() * 0.5, []);

  const mouthPath =
    mood === 'sad'
      ? 'M 42 64 Q 50 59 58 64'
      : mood === 'sleepy'
        ? 'M 44 64 Q 50 66 56 64'
        : mood === 'happy'
          ? 'M 40 60 Q 50 72 60 60'
          : 'M 42 62 Q 50 66 58 62';

  const furId = `fur-${uid}`;
  const fluffId = `fluff-${uid}`;
  const softId = `soft-${uid}`;
  const cheekId = `cheek-${uid}`;

  return (
    <motion.div
      className={`puffkin-sprite ${className} ${selected ? 'selected' : ''}`}
      style={{
        width: size,
        height: size * 1.18,
        position: 'relative',
        cursor: onClick ? 'pointer' : 'default',
      }}
      onClick={onClick}
      animate={
        bounce
          ? {
              y: [0, -8, 0],
              scaleX: [1, 1.04, 1],
              scaleY: [1, 0.96, 1],
              rotate: selected ? [0, -2.5, 2.5, 0] : [0, 1.2, -1.2, 0],
            }
          : celebrate
            ? { scale: [1, 1.15, 1], rotate: [0, -5, 5, 0] }
            : {}
      }
      transition={
        bounce
          ? {
              y: { duration: bounceDur, repeat: Infinity, ease: 'easeInOut', delay: bouncePhase },
              scaleX: { duration: bounceDur, repeat: Infinity, ease: 'easeInOut', delay: bouncePhase },
              scaleY: { duration: bounceDur, repeat: Infinity, ease: 'easeInOut', delay: bouncePhase },
              rotate: { duration: bounceDur * 1.3, repeat: Infinity, ease: 'easeInOut', delay: bouncePhase },
            }
          : celebrate
            ? { duration: 0.5 }
            : {}
      }
      whileTap={onClick ? { scale: 0.9, scaleY: 0.88, scaleX: 1.06 } : undefined}
    >
      <svg
        viewBox="0 0 100 112"
        width={size}
        height={size * 1.12}
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Soft multi-stop fur gradient */}
          <radialGradient id={furId} cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="28%" stopColor={bodyColor} stopOpacity="1" />
            <stop offset="70%" stopColor={bodyColor} stopOpacity="1" />
            <stop offset="100%" stopColor={secondary} stopOpacity="1" />
          </radialGradient>
          {/* Fluff rim glow */}
          <radialGradient id={fluffId} cx="50%" cy="50%" r="50%">
            <stop offset="70%" stopColor={bodyColor} stopOpacity="0" />
            <stop offset="100%" stopColor={secondary} stopOpacity="0.35" />
          </radialGradient>
          <radialGradient id={cheekId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF9AA2" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FF9AA2" stopOpacity="0" />
          </radialGradient>
          <filter id={softId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="blur" />
            <feOffset in="blur" dy="2.5" result="off" />
            <feComponentTransfer in="off" result="shadow">
              <feFuncA type="linear" slope="0.22" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Subtle fur grain */}
          <filter id={`grain-${uid}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="noise" seed="3" />
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.04 0" />
          </filter>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="50" cy="104" rx="30" ry="6.5" fill="rgba(100,70,120,0.14)" />

        <g
          transform={`translate(50,56) scale(${scale}) translate(-50,-56)`}
          filter={`url(#${softId})`}
        >
          {/* Outer fluff halo */}
          <ellipse cx="50" cy="58" rx="40" ry="38" fill={`url(#${fluffId})`} />

          {/* Ears */}
          {species.earStyle === 'round' && (
            <>
              <ellipse cx="26" cy="26" rx="15" ry="17" fill={bodyColor} />
              <ellipse cx="74" cy="26" rx="15" ry="17" fill={bodyColor} />
              <ellipse cx="26" cy="28" rx="9" ry="10" fill={species.accentColor} opacity="0.4" />
              <ellipse cx="74" cy="28" rx="9" ry="10" fill={species.accentColor} opacity="0.4" />
              <ellipse cx="24" cy="22" rx="5" ry="4" fill="#fff" opacity="0.35" />
              <ellipse cx="72" cy="22" rx="5" ry="4" fill="#fff" opacity="0.35" />
            </>
          )}
          {species.earStyle === 'pointy' && (
            <>
              <path d="M20 42 Q16 6 40 26" fill={bodyColor} />
              <path d="M80 42 Q84 6 60 26" fill={bodyColor} />
              <path d="M24 36 Q22 16 36 28" fill={species.accentColor} opacity="0.35" />
              <path d="M76 36 Q78 16 64 28" fill={species.accentColor} opacity="0.35" />
            </>
          )}
          {species.earStyle === 'floppy' && (
            <>
              <ellipse cx="20" cy="44" rx="13" ry="20" fill={bodyColor} transform="rotate(-32 20 44)" />
              <ellipse cx="80" cy="44" rx="13" ry="20" fill={bodyColor} transform="rotate(32 80 44)" />
              <ellipse cx="18" cy="46" rx="7" ry="12" fill={species.accentColor} opacity="0.35" transform="rotate(-32 18 46)" />
              <ellipse cx="82" cy="46" rx="7" ry="12" fill={species.accentColor} opacity="0.35" transform="rotate(32 82 46)" />
            </>
          )}
          {species.earStyle === 'tuft' && (
            <>
              <ellipse cx="30" cy="24" rx="11" ry="15" fill={bodyColor} />
              <ellipse cx="70" cy="24" rx="11" ry="15" fill={bodyColor} />
              <path d="M46 16 Q50 4 54 16 Q50 12 46 16" fill={species.accentColor} />
              <path d="M48 14 Q50 8 52 14" fill={bodyColor} />
            </>
          )}

          {/* Main fluffy body — layered ellipses for volume */}
          <ellipse cx="50" cy="60" rx="38" ry="36" fill={secondary} opacity="0.5" />
          <ellipse cx="50" cy="58" rx="36" ry="34" fill={`url(#${furId})`} />
          {/* Fur tuft bumps around silhouette */}
          <ellipse cx="18" cy="55" rx="8" ry="12" fill={bodyColor} opacity="0.85" />
          <ellipse cx="82" cy="55" rx="8" ry="12" fill={bodyColor} opacity="0.85" />
          <ellipse cx="28" cy="82" rx="10" ry="8" fill={bodyColor} opacity="0.7" />
          <ellipse cx="72" cy="82" rx="10" ry="8" fill={bodyColor} opacity="0.7" />
          <ellipse cx="50" cy="88" rx="14" ry="7" fill={secondary} opacity="0.5" />

          {/* Soft highlight shine */}
          <ellipse cx="40" cy="46" rx="16" ry="12" fill="#fff" opacity="0.42" />
          <ellipse cx="36" cy="44" rx="6" ry="4" fill="#fff" opacity="0.5" />

          {/* Patterns */}
          {species.pattern === 'spots' && (
            <>
              <circle cx="30" cy="56" r="5.5" fill={species.accentColor} opacity="0.32" />
              <circle cx="70" cy="64" r="4.5" fill={species.accentColor} opacity="0.32" />
              <circle cx="54" cy="78" r="4" fill={species.accentColor} opacity="0.28" />
              <circle cx="38" cy="72" r="3" fill={species.accentColor} opacity="0.25" />
            </>
          )}
          {species.pattern === 'stripes' && (
            <>
              <path d="M18 48 Q50 42 82 48" stroke={species.accentColor} strokeWidth="3.5" fill="none" opacity="0.28" strokeLinecap="round" />
              <path d="M20 62 Q50 56 80 62" stroke={species.accentColor} strokeWidth="3.5" fill="none" opacity="0.24" strokeLinecap="round" />
              <path d="M24 74 Q50 70 76 74" stroke={species.accentColor} strokeWidth="2.5" fill="none" opacity="0.2" strokeLinecap="round" />
            </>
          )}
          {species.pattern === 'hearts' && (
            <path
              d="M58 46 C58 42 64 40 68 44 C72 40 78 42 78 46 C78 54 68 60 68 60 C68 60 58 54 58 46"
              fill={species.accentColor}
              opacity="0.42"
            />
          )}
          {species.pattern === 'stars' && (
            <path
              d="M70 48 L72.5 54.5 L79 54.5 L74 58.5 L76 65 L70 61 L64 65 L66 58.5 L61 54.5 L67.5 54.5 Z"
              fill={species.accentColor}
              opacity="0.55"
            />
          )}

          {/* Outfit */}
          {outfit && (
            <>
              <ellipse cx="50" cy="80" rx="32" ry="18" fill={outfit.colors[0]} opacity="0.9" />
              <ellipse cx="50" cy="76" rx="28" ry="6" fill="#fff" opacity="0.2" />
              {outfit.colors[1] && (
                <ellipse cx="50" cy="86" rx="18" ry="6" fill={outfit.colors[1]} opacity="0.5" />
              )}
            </>
          )}

          {/* Cheeks / face paint */}
          {(facePaint || mood === 'happy') && (
            <>
              <ellipse
                cx="28"
                cy="60"
                rx="7"
                ry="5"
                fill={facePaint ? facePaint.colors[0] : `url(#${cheekId})`}
                opacity={facePaint ? 0.5 : 1}
              />
              <ellipse
                cx="72"
                cy="60"
                rx="7"
                ry="5"
                fill={facePaint ? facePaint.colors[0] : `url(#${cheekId})`}
                opacity={facePaint ? 0.5 : 1}
              />
            </>
          )}
          {facePaint?.id === 'face-freckles' && (
            <>
              <circle cx="26" cy="58" r="1.2" fill={facePaint.colors[0]} opacity="0.6" />
              <circle cx="32" cy="62" r="1" fill={facePaint.colors[0]} opacity="0.55" />
              <circle cx="74" cy="58" r="1.2" fill={facePaint.colors[0]} opacity="0.6" />
              <circle cx="68" cy="62" r="1" fill={facePaint.colors[0]} opacity="0.55" />
            </>
          )}
          {facePaint?.id === 'face-star' && (
            <path d="M72 56 L73 59 L76 59 L74 61 L75 64 L72 62 L69 64 L70 61 L68 59 L71 59 Z" fill={facePaint.colors[0]} />
          )}
          {facePaint?.id === 'face-heart' && (
            <>
              <path d="M30 66 Q34 70 38 66" stroke={facePaint.colors[0]} strokeWidth="1.5" fill="none" opacity="0.7" />
              <path d="M62 66 Q66 70 70 66" stroke={facePaint.colors[0]} strokeWidth="1.5" fill="none" opacity="0.7" />
            </>
          )}

          {/* Big glossy eyes */}
          {mood === 'sleepy' ? (
            <>
              <path d="M33 48 Q40 54 47 48" stroke={species.eyeColor} strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M53 48 Q60 54 67 48" stroke={species.eyeColor} strokeWidth="3" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              {/* Eye whites */}
              <ellipse cx="38" cy="48" rx="9" ry="10.5" fill="#fff" />
              <ellipse cx="62" cy="48" rx="9" ry="10.5" fill="#fff" />
              {/* Iris */}
              <ellipse cx="39" cy="49.5" rx="5.5" ry="6.5" fill={species.eyeColor} />
              <ellipse cx="63" cy="49.5" rx="5.5" ry="6.5" fill={species.eyeColor} />
              {/* Pupil */}
              <ellipse cx="39.5" cy="50" rx="2.8" ry="3.4" fill="#1a1028" />
              <ellipse cx="63.5" cy="50" rx="2.8" ry="3.4" fill="#1a1028" />
              {/* Big sparkle highlights */}
              <circle cx="41.5" cy="46.5" r="2.4" fill="#fff" />
              <circle cx="65.5" cy="46.5" r="2.4" fill="#fff" />
              <circle cx="37" cy="52" r="1.1" fill="#fff" opacity="0.7" />
              <circle cx="61" cy="52" r="1.1" fill="#fff" opacity="0.7" />
              {/* Happy crescent if happy */}
              {mood === 'happy' && (
                <>
                  <path d="M30 42 Q38 38 46 42" stroke={species.eyeColor} strokeWidth="1.2" fill="none" opacity="0.25" strokeLinecap="round" />
                  <path d="M54 42 Q62 38 70 42" stroke={species.eyeColor} strokeWidth="1.2" fill="none" opacity="0.25" strokeLinecap="round" />
                </>
              )}
              {mood === 'sad' && (
                <>
                  <path d="M30 44 Q38 48 46 44" stroke={species.eyeColor} strokeWidth="1.5" fill="none" opacity="0.3" strokeLinecap="round" />
                  <path d="M54 44 Q62 48 70 44" stroke={species.eyeColor} strokeWidth="1.5" fill="none" opacity="0.3" strokeLinecap="round" />
                </>
              )}
            </>
          )}

          {/* Soft nose */}
          <ellipse cx="50" cy="58" rx="3.5" ry="2.6" fill={species.accentColor} opacity="0.75" />
          <ellipse cx="49" cy="57" rx="1.2" ry="0.8" fill="#fff" opacity="0.45" />

          {/* Mouth */}
          <path
            d={mouthPath}
            stroke={species.eyeColor}
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Glasses */}
          {glasses && (
            <g opacity="0.95">
              <circle cx="38" cy="49" r="10" fill="rgba(255,255,255,0.15)" stroke={glasses.colors[0]} strokeWidth="2.8" />
              <circle cx="62" cy="49" r="10" fill="rgba(255,255,255,0.15)" stroke={glasses.colors[0]} strokeWidth="2.8" />
              <line x1="48" y1="49" x2="52" y2="49" stroke={glasses.colors[0]} strokeWidth="2.5" strokeLinecap="round" />
              <line x1="28" y1="48" x2="22" y2="46" stroke={glasses.colors[0]} strokeWidth="2" strokeLinecap="round" />
              <line x1="72" y1="48" x2="78" y2="46" stroke={glasses.colors[0]} strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {/* Hats */}
          {hat && renderHat(hat.id, hat.colors)}

          {/* Accessories */}
          {accessory?.id === 'acc-scarf' && (
            <>
              <path d="M28 74 Q50 88 72 74" stroke={accessory.colors[0]} strokeWidth="7" fill="none" strokeLinecap="round" />
              <path d="M62 80 L70 96" stroke={accessory.colors[0]} strokeWidth="5" strokeLinecap="round" />
            </>
          )}
          {accessory?.id === 'acc-bowtie' && (
            <g>
              <path d="M38 74 L50 80 L62 74 L50 86 Z" fill={accessory.colors[0]} />
              <circle cx="50" cy="78" r="3" fill={accessory.colors[1] ?? '#fff'} />
            </g>
          )}
          {accessory?.id === 'acc-wings' && (
            <>
              <ellipse cx="14" cy="58" rx="14" ry="20" fill={accessory.colors[0]} opacity="0.55" />
              <ellipse cx="86" cy="58" rx="14" ry="20" fill={accessory.colors[0]} opacity="0.55" />
              <ellipse cx="14" cy="58" rx="8" ry="12" fill="#fff" opacity="0.25" />
              <ellipse cx="86" cy="58" rx="8" ry="12" fill="#fff" opacity="0.25" />
            </>
          )}
          {accessory?.id === 'acc-bell' && (
            <>
              <circle cx="50" cy="90" r="6" fill={accessory.colors[0]} />
              <circle cx="50" cy="90" r="2" fill="#fff" opacity="0.5" />
              <line x1="50" y1="84" x2="50" y2="80" stroke={accessory.colors[0]} strokeWidth="2" />
            </>
          )}
          {accessory?.id === 'acc-backpack' && (
            <rect x="64" y="66" width="16" height="18" rx="4" fill={accessory.colors[0]} opacity="0.9" />
          )}
          {accessory?.id === 'acc-necklace' && (
            <path d="M32 72 Q50 84 68 72" stroke={accessory.colors[0]} strokeWidth="2.5" fill="none" />
          )}
          {accessory?.id === 'acc-flower' && (
            <circle cx="22" cy="68" r="5" fill={accessory.colors[0]} opacity="0.85" />
          )}
        </g>
      </svg>

      {/* Companion — more visible bubble follower */}
      {companion && stage !== 'egg' && (
        <motion.div
          className="companion companion-bubble"
          style={{ fontSize: Math.max(18, size * 0.24) }}
          animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.25,
          }}
          whileHover={{ scale: 1.15 }}
        >
          {companion.emoji}
        </motion.div>
      )}

      {showName && <div className="puffkin-name">{name ?? species.name}</div>}
      {selected && <div className="select-ring" />}
    </motion.div>
  );
}

function renderHat(id: string, colors: string[]) {
  if (id === 'hat-bow' || id === 'hat-ribbon') {
    return (
      <g>
        <ellipse cx="42" cy="18" rx="9" ry="6" fill={colors[0]} />
        <ellipse cx="58" cy="18" rx="9" ry="6" fill={colors[0]} />
        <circle cx="50" cy="18" r="4.5" fill={colors[1] ?? '#fff'} />
      </g>
    );
  }
  if (id === 'hat-crown') {
    return (
      <g>
        <path d="M28 26 L34 10 L42 20 L50 6 L58 20 L66 10 L72 26 Z" fill={colors[0]} stroke={colors[1] ?? '#E8B800'} strokeWidth="1" />
        <circle cx="50" cy="14" r="2.5" fill="#fff" opacity="0.7" />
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
            cy={16 + Math.sin((a * Math.PI) / 180) * 9}
            rx="5.5"
            ry="5.5"
            fill={colors[i % colors.length]}
            opacity="0.92"
          />
        ))}
        <circle cx="50" cy="16" r="4.5" fill="#FFE566" />
      </g>
    );
  }
  if (id === 'hat-beanie') {
    return (
      <g>
        <path d="M26 32 Q50 4 74 32" fill={colors[0]} />
        <ellipse cx="50" cy="30" rx="24" ry="6" fill={colors[0]} />
        <circle cx="50" cy="8" r="5" fill={colors[1] ?? '#fff'} />
      </g>
    );
  }
  if (id === 'hat-star') {
    return (
      <path
        d="M50 2 L54 14 L66 14 L56 22 L60 34 L50 26 L40 34 L44 22 L34 14 L46 14 Z"
        fill={colors[0]}
        opacity="0.95"
      />
    );
  }
  if (id === 'hat-chef') {
    return (
      <g>
        <ellipse cx="50" cy="14" rx="20" ry="11" fill="#fff" />
        <rect x="36" y="18" width="28" height="12" rx="2" fill="#fff" />
        <ellipse cx="38" cy="12" rx="7" ry="6" fill="#fff" />
        <ellipse cx="62" cy="12" rx="7" ry="6" fill="#fff" />
      </g>
    );
  }
  if (id === 'hat-party') {
    return (
      <g>
        <path d="M50 4 L66 30 L34 30 Z" fill={colors[0]} />
        <circle cx="50" cy="4" r="3" fill={colors[1] ?? '#FFE566'} />
      </g>
    );
  }
  if (id === 'hat-cap') {
    return (
      <g>
        <ellipse cx="50" cy="24" rx="22" ry="10" fill={colors[0]} />
        <path d="M50 14 Q72 18 78 28 L50 28 Z" fill={colors[0]} />
      </g>
    );
  }
  return null;
}

export default PuffkinSprite;
