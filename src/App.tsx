/**
 * Puffkins – A Soft to Love
 * Premium virtual pet care game for iPad (PWA)
 */
import { useEffect } from 'react';
import { useGameStore } from './store/gameStore';
import { LoadingScreen } from './components/screens/LoadingScreen';
import { TitleScreen } from './components/screens/TitleScreen';
import { Onboarding } from './components/screens/Onboarding';
import { MainRoom } from './components/screens/MainRoom';
import { MergeMachine } from './components/screens/MergeMachine';
import { FashionSalon } from './components/screens/FashionSalon';
import { CollectionBook } from './components/screens/CollectionBook';
import { CarePanel } from './components/screens/CarePanel';
import { AreaView } from './components/screens/AreaView';
import { MiniGamesHub } from './components/screens/MiniGamesHub';
import { ParticleLayer } from './components/ui/ParticleLayer';
import { Toast } from './components/ui/Toast';
import { Celebrate } from './components/ui/Celebrate';
import { ScreenTransition } from './components/ui/ScreenTransition';
import { SettingsModal } from './components/screens/SettingsModal';
import { audio } from './systems/audio';

export default function App() {
  const screen = useGameStore((s) => s.screen);
  const settings = useGameStore((s) => s.settings);
  const tickNeeds = useGameStore((s) => s.tickNeeds);
  const giftBoxReadyAt = useGameStore((s) => s.giftBoxReadyAt);
  const setShowGift = useGameStore((s) => s.setShowGift);
  const onboardingComplete = useGameStore((s) => s.onboardingComplete);
  const activeMiniGame = useGameStore((s) => s.activeMiniGame);

  useEffect(() => {
    if (!onboardingComplete) return;
    if (['loading', 'title', 'onboarding'].includes(screen)) return;
    const id = setInterval(tickNeeds, 2000);
    return () => clearInterval(id);
  }, [screen, onboardingComplete, tickNeeds]);

  useEffect(() => {
    if (!onboardingComplete) return;
    const check = () => {
      if (Date.now() >= giftBoxReadyAt) setShowGift(true);
    };
    check();
    const id = setInterval(check, 10_000);
    return () => clearInterval(id);
  }, [giftBoxReadyAt, onboardingComplete, setShowGift]);

  useEffect(() => {
    document.documentElement.classList.toggle('colorblind', settings.colorBlindMode);
    document.documentElement.classList.toggle('reduced-motion', settings.reducedMotion);
    audio.setMuted(settings.muted);
  }, [settings.colorBlindMode, settings.reducedMotion, settings.muted]);

  useEffect(() => {
    // Allow pinch-zoom inside explore viewport; block elsewhere to reduce browser chrome zoom
    const prevent = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        const t = e.target as HTMLElement | null;
        if (t?.closest?.('.explore-viewport')) return;
        e.preventDefault();
      }
    };
    document.addEventListener('touchmove', prevent, { passive: false });
    return () => document.removeEventListener('touchmove', prevent);
  }, []);

  // Transition key: don't re-animate when only mini-game sub-state changes mid-play
  const transitionKey =
    screen === 'minigames' && activeMiniGame ? `mg-${activeMiniGame}` : screen;

  return (
    <div className="app-root" data-screen={screen}>
      <ScreenTransition screenKey={transitionKey}>
        {screen === 'loading' && <LoadingScreen />}
        {screen === 'title' && <TitleScreen />}
        {screen === 'onboarding' && <Onboarding />}
        {screen === 'main' && <MainRoom />}
        {screen === 'merge' && <MergeMachine />}
        {screen === 'fashion' && <FashionSalon />}
        {screen === 'collection' && <CollectionBook />}
        {screen === 'care' && <CarePanel />}
        {screen === 'area' && <AreaView />}
        {screen === 'minigames' && <MiniGamesHub />}
      </ScreenTransition>

      <ParticleLayer />
      <Toast />
      <Celebrate />
      <SettingsModal />
    </div>
  );
}
