import { useGameStore } from '../../store/gameStore';
import { audio } from '../../systems/audio';

export function SettingsModal() {
  const show = useGameStore((s) => s.showSettings);
  const setShowSettings = useGameStore((s) => s.setShowSettings);
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const resetGame = useGameStore((s) => s.resetGame);

  if (!show) return null;

  return (
    <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
      <div className="modal settings-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Settings ⚙️</h2>

        <label className="setting-row">
          <span>🔇 Mute all</span>
          <input
            type="checkbox"
            checked={settings.muted}
            onChange={(e) => {
              updateSettings({ muted: e.target.checked });
              audio.setMuted(e.target.checked);
            }}
          />
        </label>

        <label className="setting-row">
          <span>🎵 Music</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={settings.musicVolume}
            onChange={(e) => updateSettings({ musicVolume: Number(e.target.value) })}
          />
        </label>

        <label className="setting-row">
          <span>🔔 Sounds</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={settings.sfxVolume}
            onChange={(e) => updateSettings({ sfxVolume: Number(e.target.value) })}
          />
        </label>

        <label className="setting-row">
          <span>🎨 Color-blind friendly</span>
          <input
            type="checkbox"
            checked={settings.colorBlindMode}
            onChange={(e) => updateSettings({ colorBlindMode: e.target.checked })}
          />
        </label>

        <label className="setting-row">
          <span>🕊️ Reduce motion</span>
          <input
            type="checkbox"
            checked={settings.reducedMotion}
            onChange={(e) => updateSettings({ reducedMotion: e.target.checked })}
          />
        </label>

        <p className="settings-note">
          Kid-safe · No ads · No chat · Progress saves on this device
        </p>

        <button className="btn btn-primary" onClick={() => setShowSettings(false)}>
          Done
        </button>
        <button
          className="btn btn-ghost"
          onClick={() => {
            if (confirm('Start a brand new adventure? Your save will be cleared.')) {
              resetGame();
              setShowSettings(false);
            }
          }}
        >
          Reset Adventure
        </button>
      </div>
    </div>
  );
}

export default SettingsModal;
