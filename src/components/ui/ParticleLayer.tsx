/** Rich particle system — hearts, sparkles, confetti, bubbles, stars, coins, glow */
import { useEffect } from 'react';
import { useGameStore } from '../../store/gameStore';

const ICONS: Record<string, string> = {
  heart: '💕',
  sparkle: '✨',
  star: '⭐',
  confetti: '🎊',
  bubble: '🫧',
  coin: '🪙',
  paw: '🐾',
  glow: '✦',
};

export function ParticleLayer() {
  const particles = useGameStore((s) => s.particles);
  const tickParticles = useGameStore((s) => s.tickParticles);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      tickParticles(dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [tickParticles, reducedMotion]);

  if (reducedMotion || particles.length === 0) return null;

  return (
    <div className="particle-layer" aria-hidden>
      {particles.map((p) => {
        const isConfetti = p.type === 'confetti';
        const isBubble = p.type === 'bubble';
        return (
          <div
            key={p.id}
            className={`particle particle-${p.type}`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              opacity: Math.max(0, p.life) * (isBubble ? 0.85 : 1),
              transform: `translate(-50%, -50%) rotate(${p.rotation}deg) scale(${0.4 + p.life * 0.75})`,
              fontSize: p.size,
              color: p.color,
              filter:
                p.type === 'sparkle' || p.type === 'star' || p.type === 'glow'
                  ? `drop-shadow(0 0 ${4 + p.life * 6}px ${p.color})`
                  : undefined,
            }}
          >
            {isConfetti ? (
              <span
                style={{
                  display: 'block',
                  width: Math.max(6, p.size * 0.55),
                  height: Math.max(10, p.size * 0.85),
                  background: p.color,
                  borderRadius: 3,
                  boxShadow: `0 0 6px ${p.color}88`,
                }}
              />
            ) : isBubble ? (
              <span
                style={{
                  display: 'block',
                  width: p.size,
                  height: p.size,
                  borderRadius: '50%',
                  background: `radial-gradient(circle at 35% 30%, #fff8, ${p.color}55, ${p.color}22)`,
                  border: '2px solid rgba(255,255,255,0.6)',
                  boxShadow: 'inset -2px -2px 6px rgba(0,0,0,0.06)',
                }}
              />
            ) : (
              ICONS[p.type] ?? '✨'
            )}
          </div>
        );
      })}
    </div>
  );
}

export default ParticleLayer;
