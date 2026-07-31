import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { audio } from '../../systems/audio';
import { PuffkinSprite } from '../pet/PuffkinSprite';

export function TitleScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const onboardingComplete = useGameStore((s) => s.onboardingComplete);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const settings = useGameStore((s) => s.settings);
  const spawnParticles = useGameStore((s) => s.spawnParticles);

  const start = async () => {
    await audio.unlock();
    audio.setMuted(settings.muted);
    audio.setMusicVolume(settings.musicVolume);
    audio.setSfxVolume(settings.sfxVolume);
    audio.play('success');
    audio.startMusic('main');
    spawnParticles('confetti', 50, 50, 20);
    spawnParticles('sparkle', 50, 40, 12);
    if (onboardingComplete) {
      setScreen('main');
    } else {
      setScreen('onboarding');
    }
  };

  return (
    <div className="screen title-screen no-nav">
      <div className="title-clouds">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="cloud"
            style={{ top: `${10 + i * 16}%`, left: `${-15 + i * 4}%` }}
            animate={{ x: ['0%', '120%'] }}
            transition={{ duration: 16 + i * 4, repeat: Infinity, ease: 'linear', delay: i * 1.5 }}
          >
            ☁️
          </motion.div>
        ))}
      </div>

      <div className="title-sparkle-ring" />

      <motion.div
        className="title-content"
        initial={{ y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
      >
        <div className="title-pets">
          <PuffkinSprite speciesId="cloudpuff" size={96} bounce />
          <PuffkinSprite
            speciesId="berrywisp"
            size={118}
            bounce
            fashion={{
              hat: 'hat-bow',
              blush: 'blush-rosy',
              eyeshadow: 'shadow-pink',
              lipstick: 'lip-rose',
            }}
          />
          <PuffkinSprite
            speciesId="honeydrop"
            size={96}
            bounce
            fashion={{ hat: 'hat-flower', eyeliner: 'liner-cat' }}
          />
        </div>
        <h1 className="logo-title big">Puffkins</h1>
        <p className="logo-tagline big">A Soft to Love</p>
        <p className="title-sub">Hatch · Care · Dress · Merge · Collect</p>

        <motion.button
          className="btn btn-primary btn-xl"
          onClick={start}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {onboardingComplete ? 'Play ✨' : 'Start Adventure 💕'}
        </motion.button>

        <button
          className="btn btn-ghost"
          onClick={() => updateSettings({ muted: !settings.muted })}
        >
          {settings.muted ? '🔇 Sound Off' : '🔊 Sound On'}
        </button>
      </motion.div>
    </div>
  );
}

export default TitleScreen;
