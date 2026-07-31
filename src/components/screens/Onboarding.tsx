/** Playful tutorial: hatch → care → merge intro */
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { EggSprite } from '../pet/EggSprite';
import { PuffkinSprite } from '../pet/PuffkinSprite';
import { audio } from '../../systems/audio';
import { useEffect } from 'react';

const STEPS = [
  {
    title: 'Welcome, friend!',
    body: 'Puffkins are soft little pals who love care, fashion, and magic merges.',
    emoji: '👋',
  },
  {
    title: 'Your first egg!',
    body: 'Tap the egg to help it hatch. Keep tapping until it cracks open!',
    emoji: '🥚',
  },
  {
    title: 'Care with love',
    body: 'Feed snacks, play with toys, and pet your Puffkin to keep them happy.',
    emoji: '💕',
  },
  {
    title: 'Magic Merge',
    body: 'When two grow up, put them in the Merge Machine to create a brand new egg!',
    emoji: '🔮',
  },
  {
    title: 'Dress & explore',
    body: 'Try outfits in the Fashion Salon and unlock cozy places to visit.',
    emoji: '👗',
  },
];

export function Onboarding() {
  const tutorialStep = useGameStore((s) => s.tutorialStep);
  const setTutorialStep = useGameStore((s) => s.setTutorialStep);
  const completeOnboarding = useGameStore((s) => s.completeOnboarding);
  const eggs = useGameStore((s) => s.eggs);
  const pets = useGameStore((s) => s.pets);
  const addStarterEgg = useGameStore((s) => s.addStarterEgg);
  const tapEgg = useGameStore((s) => s.tapEgg);
  const feedPet = useGameStore((s) => s.feedPet);
  const petPet = useGameStore((s) => s.petPet);

  useEffect(() => {
    if (tutorialStep === 1 && eggs.length === 0 && pets.length === 0) {
      addStarterEgg();
    }
  }, [tutorialStep, eggs.length, pets.length, addStarterEgg]);

  const step = STEPS[Math.min(tutorialStep, STEPS.length - 1)];
  const isLast = tutorialStep >= STEPS.length - 1;

  const next = () => {
    audio.play('tap');
    if (isLast) {
      completeOnboarding();
    } else {
      setTutorialStep(tutorialStep + 1);
    }
  };

  return (
    <div className="screen onboarding-screen">
      <AnimatePresence mode="wait">
        <motion.div
          key={tutorialStep}
          className="onboard-card"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
        >
          <div className="onboard-emoji">{step.emoji}</div>
          <h2>{step.title}</h2>
          <p>{step.body}</p>

          {/* Interactive demos */}
          {tutorialStep === 1 && (
            <div className="onboard-demo">
              {eggs[0] ? (
                <EggSprite
                  color={eggs[0].color}
                  pattern={eggs[0].pattern}
                  hatchProgress={eggs[0].hatchProgress}
                  size={120}
                  onTap={() => tapEgg(eggs[0].instanceId)}
                />
              ) : pets[0] ? (
                <PuffkinSprite speciesId={pets[0].speciesId} stage={pets[0].stage} size={130} />
              ) : null}
              {eggs[0] && <p className="hint-pulse">Tap the egg!</p>}
              {pets[0] && !eggs[0] && <p className="hint-pulse">Yay! Hatched! 🎉</p>}
            </div>
          )}

          {tutorialStep === 2 && pets[0] && (
            <div className="onboard-demo">
              <PuffkinSprite
                speciesId={pets[0].speciesId}
                stage={pets[0].stage}
                size={120}
                onClick={() => petPet(pets[0].instanceId)}
              />
              <div className="onboard-actions">
                <button className="btn btn-soft" onClick={() => feedPet(pets[0].instanceId, 'food-cookie')}>
                  🍪 Feed
                </button>
                <button className="btn btn-soft" onClick={() => petPet(pets[0].instanceId)}>
                  🤚 Pet
                </button>
              </div>
            </div>
          )}

          {tutorialStep === 3 && (
            <div className="onboard-demo merge-preview">
              <PuffkinSprite speciesId="blushcloud" size={70} />
              <span className="plus">+</span>
              <PuffkinSprite speciesId="mintgleam" size={70} />
              <span className="plus">→</span>
              <span style={{ fontSize: 48 }}>🥚</span>
            </div>
          )}

          {tutorialStep === 4 && (
            <div className="onboard-demo onboard-mascot-row">
              <PuffkinSprite speciesId="nightgleam" size={72} />
              <PuffkinSprite speciesId="roseshade" size={88} />
              <PuffkinSprite speciesId="skysoft" size={72} />
            </div>
          )}

          <div className="onboard-dots">
            {STEPS.map((_, i) => (
              <span key={i} className={`dot ${i === tutorialStep ? 'active' : i < tutorialStep ? 'done' : ''}`} />
            ))}
          </div>

          <button className="btn btn-primary btn-lg" onClick={next}>
            {isLast ? "Let's Go! ✨" : 'Next'}
          </button>
          {tutorialStep > 0 && (
            <button className="btn btn-ghost" onClick={() => completeOnboarding()}>
              Skip
            </button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default Onboarding;
