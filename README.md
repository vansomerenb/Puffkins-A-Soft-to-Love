# Puffkins – A Soft to Love

A premium, kid-friendly virtual pet care game for **iPad** (and any modern browser).  
Hatch soft friends, care for them, dress them up with full makeup, merge them into new eggs, **walk around vibrant rooms**, and play mini-games.

Designed for ages **4–10**: pastel, joyful, calm, and 100% original art/characters/branding.

## What’s new (major overhaul)

| Area | Upgrade |
|------|---------|
| **Characters** | Animal-like detail (bunny, cat, fox, bear, puppy, owl…), fur volume, eyelids/lashes, blinking, animated tails, ear twitches, breathing idle |
| **Exploration** | Free walk around rooms · tap floor to move · pinch + button zoom · soft camera limits |
| **Makeup salon** | Eyeshadow, eyeliner, blush, lipstick, face paint — layered live preview |
| **Environments** | Cozy nest, beach, magical garden, candy shop, bubble tea café, starry night, cat playground — interactive props & particles |
| **Juice** | Stronger particles (hearts, sparkles, paws, glow), premium UI polish |

## Features

| System | What’s included |
|--------|------------------|
| **Hatch & grow** | Eggs → babies → adults with care-based growth |
| **Merge Machine** | Two adults → magical new egg |
| **Care** | Hunger, happiness, energy · feed, play, clean, pet |
| **Glam Salon** | Hats, glasses, outfits, accessories, full makeup, fur colors |
| **Collection book** | 16 unique Puffkins · Common → Legendary |
| **Companions** | Tiny followers for many species |
| **World** | Free-explore rooms with depth, lighting, clickable props |
| **Mini-games** | Cookie Hopper, Balloon Fly, Ball Toss, Bubble Pop, Memory Match, Rhythm Jam |
| **Progression** | Coins, Stars, daily rewards, gift boxes, area unlocks |
| **Save** | LocalStorage progress |
| **PWA** | Add to iPad Home Screen · offline shell via service worker |
| **Audio** | Procedural soft music + cute SFX (Web Audio) |
| **Accessibility** | Mute/volume, color-blind friendly, reduced motion |

## Play on iPad (live)

**Game URL:** https://vansomerenb.github.io/Puffkins-A-Soft-to-Love/

### Add to Home Screen (feels like an app)

1. Open the link above in **Safari** on iPad  
2. Tap **Share** → **Add to Home Screen**  
3. Open **Puffkins** from your home screen (full-screen PWA)

## Quick start (local)

```bash
cd ~/Desktop/Grok-Build-Projects/puffkins
npm install
npm run dev
```

Open `http://localhost:5173` in Safari or Chrome.

Production build:

```bash
npm run build && npm run preview
```

## Controls (touch-first)

- **Tap pets** to select & snuggle  
- **Tap the floor / room** to walk the selected Puffkin  
- **Pinch** or use **+/−** buttons to zoom  
- **Tap eggs** repeatedly to hatch  
- **Tap background props** (plants, stars, shells…) for sparkles  
- **Bottom nav**: Home · Merge · Care · Dress · Book · Play  

## Project structure

```
src/
  types/          # Shared TypeScript models
  data/           # Species, fashion/makeup, foods, toys, areas
  store/          # Zustand game state + actions (incl. movePet)
  systems/        # Save, audio, merge logic
  hooks/          # useExploreCamera (pan/zoom)
  components/
    pet/          # Premium SVG Puffkin + egg sprites
    world/        # ExploreStage + RoomEnvironment themes
    ui/           # Currency, needs, particles, nav, toast
    screens/      # Rooms, salon, collection, onboarding…
    minigames/    # Six polished mini-games
  App.tsx         # Screen router + loops
  index.css       # Full pastel design system + env/explore styles
```

## Design principles

- **Delight first** — hearts, sparkles, bounce, soft sounds on every action  
- **Never scary** — neglect only gently lowers meters  
- **Kid-safe** — no external links, chat, ads, or accounts  
- **Performance** — CSS/SVG + throttled idle anims; light enough for iPad Safari  

## Tech stack

- React 19 + TypeScript  
- Vite 8 + `vite-plugin-pwa`  
- Zustand (state)  
- Framer Motion (motion)  
- Web Audio API (music & SFX)  

## Original IP

All Puffkin names, silhouettes, systems presentation, and branding are original.  
Gameplay structure is inspired by the *virtual pet care / merge-collect* genre in general, not a copy of any third-party assets.

## License

Private project — all rights reserved unless otherwise stated.
