# Puffkins – A Soft to Love

A premium, kid-friendly virtual pet care game for **iPad** (and any modern browser).  
Hatch soft friends, care for them, dress them up, merge them into new eggs, explore cozy places, and play mini-games.

Designed for ages **4–10**: pastel, joyful, calm, and 100% original art/characters/branding.

## Features (vertical slice)

| System | What’s included |
|--------|------------------|
| **Hatch & grow** | Eggs → babies → adults with care-based growth |
| **Merge Machine** | Two adults → magical new egg |
| **Care** | Hunger, happiness, energy · feed, play, clean, pet |
| **Fashion Salon** | Hats, glasses, outfits, accessories, face paint, colors |
| **Collection book** | 16 unique Puffkins · Common → Legendary |
| **Companions** | Tiny followers for many species |
| **World** | Cozy Nest + Beach, Garden, Toy Shop, Café, Observatory, Cat Playground |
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

Every push to `main` auto-deploys via GitHub Pages (see `.github/workflows/deploy-pages.yml`).

## Quick start (local)

```bash
cd ~/Desktop/Grok-Build-Projects/puffkins
npm install
npm run dev
```

Open `http://localhost:5173` in Safari or Chrome.

Production build:

```bash
# Local preview
npm run build && npm run preview

# Same flags as GitHub Pages
GITHUB_PAGES=true npm run build
```

## Controls (touch-first)

- **Tap pets** to select & snuggle  
- **Tap eggs** repeatedly to hatch  
- **Big buttons** for feed / dress / merge / games  
- **Bottom nav**: Home · Merge · Care · Dress · Book · Play  

Almost no reading required for the core loop.

## Project structure

```
src/
  types/          # Shared TypeScript models
  data/           # Species, fashion, foods, toys, areas
  store/          # Zustand game state + actions
  systems/        # Save, audio, merge logic
  components/
    pet/          # SVG Puffkin + egg sprites
    ui/           # Currency, needs, particles, nav, toast
    screens/      # Rooms, salon, collection, onboarding…
    minigames/    # Six polished mini-games
  App.tsx         # Screen router + loops
  index.css       # Full pastel design system
```

## Design principles

- **Delight first** — hearts, sparkles, bounce, soft sounds on every action  
- **Never scary** — neglect only gently lowers meters  
- **Kid-safe** — no external links, chat, ads, or accounts  
- **Performance** — CSS/SVG + requestAnimationFrame particles; light enough for iPad Safari  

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
