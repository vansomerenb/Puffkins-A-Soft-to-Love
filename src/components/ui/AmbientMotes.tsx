/** Floating dust motes for room atmosphere */
export function AmbientMotes({ count = 8 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="floating-mote"
          style={{
            left: `${8 + ((i * 13) % 85)}%`,
            animationDelay: `${i * 0.9}s`,
            animationDuration: `${7 + (i % 4)}s`,
            width: 4 + (i % 3) * 2,
            height: 4 + (i % 3) * 2,
            background:
              i % 3 === 0
                ? 'rgba(255,200,220,0.85)'
                : i % 3 === 1
                  ? 'rgba(200,220,255,0.8)'
                  : 'rgba(255,255,255,0.9)',
          }}
        />
      ))}
    </>
  );
}

export default AmbientMotes;
