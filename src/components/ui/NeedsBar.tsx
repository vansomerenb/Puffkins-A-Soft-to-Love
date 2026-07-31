/** Playful needs meters with low-need pulse */
import type { Needs } from '../../types/game';

interface Props {
  needs: Needs;
  compact?: boolean;
}

function Meter({
  label,
  emoji,
  value,
  color,
}: {
  label: string;
  emoji: string;
  value: number;
  color: string;
}) {
  const low = value < 30;
  return (
    <div className={`need-meter ${low ? 'need-low' : ''}`} title={label}>
      <span className="need-emoji">{emoji}</span>
      <div className="need-track">
        <div
          className="need-fill"
          style={{
            width: `${Math.max(4, value)}%`,
            background: color,
          }}
        />
      </div>
      {!low && value > 85 && <span style={{ fontSize: 11 }}>✨</span>}
      {low && <span style={{ fontSize: 11 }}>❗</span>}
    </div>
  );
}

export function NeedsBar({ needs, compact }: Props) {
  return (
    <div className={`needs-bar ${compact ? 'compact' : ''}`}>
      <Meter
        label="Hunger"
        emoji="🍪"
        value={needs.hunger}
        color="linear-gradient(90deg, #FFB347, #FF9AA2, #FF8FAB)"
      />
      <Meter
        label="Happy"
        emoji="💕"
        value={needs.happiness}
        color="linear-gradient(90deg, #FF9AA2, #E0A0F0, #C9A0DC)"
      />
      <Meter
        label="Energy"
        emoji="⚡"
        value={needs.energy}
        color="linear-gradient(90deg, #A8E6CF, #7EC8E3, #8FD3F4)"
      />
    </div>
  );
}

export function moodFromNeeds(needs: Needs): 'happy' | 'neutral' | 'sad' | 'sleepy' {
  if (needs.energy < 25) return 'sleepy';
  if (needs.happiness < 30 || needs.hunger < 25) return 'sad';
  if (needs.happiness > 70 && needs.hunger > 50) return 'happy';
  return 'neutral';
}

export default NeedsBar;
