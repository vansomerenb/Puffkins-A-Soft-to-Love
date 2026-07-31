/** Magical soft egg with hatch cracks, glow, and wiggle */
import { motion } from 'framer-motion';
import { useId } from 'react';

interface Props {
  color: string;
  pattern?: number;
  hatchProgress: number;
  size?: number;
  onTap?: () => void;
  selected?: boolean;
}

export function EggSprite({
  color,
  pattern = 0,
  hatchProgress,
  size = 90,
  onTap,
  selected = false,
}: Props) {
  const uid = useId().replace(/:/g, '');
  const cracked = hatchProgress > 35;
  const veryCracked = hatchProgress > 65;
  const almost = hatchProgress > 85;
  const safeColor = color.replace('#', '') || 'ffb6c1';

  return (
    <motion.div
      className={`egg-sprite ${selected ? 'selected' : ''}`}
      style={{ width: size, height: size * 1.3, position: 'relative', cursor: 'pointer' }}
      onClick={onTap}
      animate={{
        rotate: [0, -5, 5, -4, 4, 0],
        y: [0, -5, 0],
        scale: almost ? [1, 1.06, 1] : 1,
      }}
      transition={{
        rotate: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        y: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
        scale: { duration: 0.6, repeat: Infinity },
      }}
      whileTap={{ scale: 0.88, rotate: 12 }}
    >
      {/* Magical glow ring when close to hatch */}
      {hatchProgress > 50 && (
        <motion.div
          style={{
            position: 'absolute',
            inset: '-8%',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${color}55, transparent 70%)`,
            pointerEvents: 'none',
          }}
          animate={{ opacity: [0.4, 0.9, 0.4], scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      )}

      <svg viewBox="0 0 80 100" width={size} height={size * 1.25}>
        <defs>
          <radialGradient id={`egg-${uid}-${safeColor}`} cx="38%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="40%" stopColor={color} />
            <stop offset="100%" stopColor={color} stopOpacity="0.8" />
          </radialGradient>
          <filter id={`egg-soft-${uid}`}>
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="b" />
            <feOffset dy="2" result="o" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.2" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <ellipse cx="40" cy="94" rx="24" ry="5.5" fill="rgba(100,80,120,0.14)" />
        <g filter={`url(#egg-soft-${uid})`}>
          <ellipse
            cx="40"
            cy="52"
            rx="32"
            ry="42"
            fill={`url(#egg-${uid}-${safeColor})`}
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="2"
          />
          {/* Specular shine */}
          <ellipse cx="30" cy="36" rx="10" ry="14" fill="#fff" opacity="0.4" />
          <ellipse cx="28" cy="32" rx="4" ry="5" fill="#fff" opacity="0.5" />

          {pattern === 0 && (
            <>
              <circle cx="28" cy="42" r="4.5" fill="#fff" opacity="0.4" />
              <circle cx="52" cy="56" r="3.5" fill="#fff" opacity="0.35" />
              <circle cx="34" cy="68" r="4" fill="#fff" opacity="0.3" />
              <circle cx="50" cy="38" r="2.5" fill="#fff" opacity="0.35" />
            </>
          )}
          {pattern === 1 && (
            <>
              <path d="M24 44 L40 32 L56 44" stroke="#fff" strokeWidth="2.5" fill="none" opacity="0.4" strokeLinecap="round" />
              <path d="M26 60 L40 48 L54 60" stroke="#fff" strokeWidth="2.5" fill="none" opacity="0.35" strokeLinecap="round" />
            </>
          )}
          {pattern === 2 && (
            <path
              d="M38 30 C38 27 43 24 46 28 C49 24 54 27 54 30 C54 36 46 40 46 40 C46 40 38 36 38 30"
              fill="#fff"
              opacity="0.45"
            />
          )}
          {pattern === 3 && (
            <>
              <circle cx="40" cy="48" r="7" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.4" />
              <circle cx="40" cy="48" r="2.5" fill="#fff" opacity="0.55" />
            </>
          )}

          {cracked && (
            <path
              d="M40 18 L34 36 L44 48 L36 58"
              stroke="rgba(80,50,90,0.4)"
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
            />
          )}
          {veryCracked && (
            <>
              <path d="M50 22 L58 42 L52 56" stroke="rgba(80,50,90,0.42)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              <path d="M28 48 L22 64 L30 74" stroke="rgba(80,50,90,0.38)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M42 55 L48 70" stroke="rgba(80,50,90,0.3)" strokeWidth="1.4" fill="none" />
            </>
          )}
          {almost && (
            <g>
              <circle cx="58" cy="26" r="2.5" fill="#FFE566" />
              <circle cx="22" cy="34" r="2" fill="#fff" />
              <circle cx="55" cy="70" r="1.8" fill="#FFB6C8" />
            </g>
          )}
        </g>
      </svg>

      <div className="egg-progress">
        <div className="egg-progress-fill" style={{ width: `${hatchProgress}%` }} />
      </div>
      {hatchProgress > 0 && hatchProgress < 100 && (
        <div className="egg-hint">{almost ? 'Almost!' : 'Tap!'}</div>
      )}
    </motion.div>
  );
}

export default EggSprite;
