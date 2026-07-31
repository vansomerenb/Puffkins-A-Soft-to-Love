/** Tap notes as they reach the line */
import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { audio } from '../../systems/audio';

interface Note {
  id: number;
  lane: number;
  y: number;
}

interface Props {
  onClose: () => void;
}

export function RhythmJam({ onClose }: Props) {
  const award = useGameStore((s) => s.awardMiniGame);
  const [notes, setNotes] = useState<Note[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [time, setTime] = useState(20);
  const [done, setDone] = useState(false);
  const idRef = useRef(0);
  const scoreRef = useRef(0);
  const notesRef = useRef<Note[]>([]);

  useEffect(() => {
    notesRef.current = notes;
  }, [notes]);

  useEffect(() => {
    if (done) return;
    const spawn = setInterval(() => {
      idRef.current++;
      setNotes((n) => [
        ...n,
        { id: idRef.current, lane: Math.floor(Math.random() * 3), y: 0 },
      ]);
    }, 700);
    return () => clearInterval(spawn);
  }, [done]);

  useEffect(() => {
    if (done) return;
    let raf = 0;
    const loop = () => {
      setNotes((n) =>
        n
          .map((note) => ({ ...note, y: note.y + 1.4 }))
          .filter((note) => {
            if (note.y > 100) {
              setCombo(0);
              return false;
            }
            return true;
          }),
      );
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [done]);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => {
      setTime((tm) => {
        if (tm <= 1) {
          setDone(true);
          award(Math.min(100, 12 + scoreRef.current * 3), scoreRef.current > 15 ? 1 : 0);
          return 0;
        }
        return tm - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [done, award]);

  const tapLane = (lane: number) => {
    if (done) return;
    const hit = notesRef.current.find(
      (n) => n.lane === lane && n.y > 70 && n.y < 92,
    );
    if (hit) {
      setNotes((n) => n.filter((x) => x.id !== hit.id));
      scoreRef.current += 1;
      setScore(scoreRef.current);
      setCombo((c) => c + 1);
      audio.play('pop');
    } else {
      setCombo(0);
      audio.play('tap');
    }
  };

  return (
    <div className="screen minigame-screen rhythm-jam">
      <div className="mg-hud">
        <button className="btn btn-ghost btn-sm" onClick={onClose}>✕</button>
        <span className="mg-score">🎵 {score}</span>
        <span className="mg-score">×{combo}</span>
        <span className="mg-score">⏱️ {time}s</span>
      </div>
      <div className="rhythm-stage">
        {[0, 1, 2].map((lane) => (
          <div key={lane} className="rhythm-lane" onClick={() => tapLane(lane)}>
            {notes
              .filter((n) => n.lane === lane)
              .map((n) => (
                <div
                  key={n.id}
                  className="rhythm-note"
                  style={{ top: `${n.y}%` }}
                >
                  💜
                </div>
              ))}
            <div className="hit-line" />
          </div>
        ))}
      </div>
      <p className="mg-hint">Tap the lane when the note hits the line!</p>
      {done && (
        <div className="mg-end">
          <h2>Score: {score}</h2>
          <button className="btn btn-primary" onClick={onClose}>Done</button>
        </div>
      )}
    </div>
  );
}

export default RhythmJam;
