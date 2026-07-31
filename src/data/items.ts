/** Fashion items, foods, toys, areas — expanded makeup & themes */
import type { AreaDef, FashionItem, FoodItem, ToyItem } from '../types/game';

export const FASHION_ITEMS: FashionItem[] = [
  // Hats
  { id: 'hat-bow', name: 'Silk Bow', slot: 'hat', rarity: 'common', cost: 40, currency: 'coins', preview: '🎀', colors: ['#FF9AA2', '#FFF'], unlocked: true },
  { id: 'hat-crown', name: 'Tiny Crown', slot: 'hat', rarity: 'rare', cost: 120, currency: 'coins', preview: '👑', colors: ['#FFD93D', '#F9CA24'], unlocked: true },
  { id: 'hat-flower', name: 'Flower Crown', slot: 'hat', rarity: 'common', cost: 50, currency: 'coins', preview: '🌸', colors: ['#FFB6C1', '#98D8C8'], unlocked: true },
  { id: 'hat-beanie', name: 'Cozy Beanie', slot: 'hat', rarity: 'common', cost: 45, currency: 'coins', preview: '🎩', colors: ['#A8D8EA', '#FFDAC1'], unlocked: true },
  { id: 'hat-star', name: 'Star Halo', slot: 'hat', rarity: 'epic', cost: 8, currency: 'stars', preview: '⭐', colors: ['#FFD93D', '#FFF8DC'], unlocked: false },
  { id: 'hat-chef', name: 'Chef Hat', slot: 'hat', rarity: 'rare', cost: 90, currency: 'coins', preview: '👨‍🍳', colors: ['#FFF', '#EEE'], unlocked: true },
  { id: 'hat-party', name: 'Party Cone', slot: 'hat', rarity: 'rare', cost: 85, currency: 'coins', preview: '🎉', colors: ['#FF8FAB', '#FFE566'], unlocked: true },
  { id: 'hat-cap', name: 'Sunny Cap', slot: 'hat', rarity: 'common', cost: 48, currency: 'coins', preview: '🧢', colors: ['#8FD3F4', '#FFF'], unlocked: true },
  { id: 'hat-ribbon', name: 'Giant Ribbon', slot: 'hat', rarity: 'epic', cost: 140, currency: 'coins', preview: '💝', colors: ['#E0A0F0', '#FFF'], unlocked: false },
  { id: 'hat-ears', name: 'Kitty Headband', slot: 'hat', rarity: 'rare', cost: 95, currency: 'coins', preview: '🐱', colors: ['#FFB6C1', '#FFF'], unlocked: true },
  { id: 'hat-beret', name: 'Artist Beret', slot: 'hat', rarity: 'rare', cost: 88, currency: 'coins', preview: '🎨', colors: ['#8E44AD', '#F1C40F'], unlocked: true },
  // Glasses
  { id: 'glass-round', name: 'Round Specs', slot: 'glasses', rarity: 'common', cost: 35, currency: 'coins', preview: '👓', colors: ['#5A4A6A', '#FFF'], unlocked: true },
  { id: 'glass-heart', name: 'Heart Shades', slot: 'glasses', rarity: 'rare', cost: 80, currency: 'coins', preview: '🕶️', colors: ['#FF6B6B', '#FF9AA2'], unlocked: true },
  { id: 'glass-star', name: 'Star Specs', slot: 'glasses', rarity: 'epic', cost: 100, currency: 'coins', preview: '✨', colors: ['#FFD93D'], unlocked: false },
  { id: 'glass-rainbow', name: 'Rainbow Frames', slot: 'glasses', rarity: 'legendary', cost: 12, currency: 'stars', preview: '🌈', colors: ['#FF9FF3', '#54A0FF'], unlocked: false },
  { id: 'glass-cat', name: 'Kitty Eyes', slot: 'glasses', rarity: 'rare', cost: 75, currency: 'coins', preview: '🐱', colors: ['#FFB347', '#5A4A6A'], unlocked: true },
  { id: 'glass-sparkle', name: 'Glitter Lenses', slot: 'glasses', rarity: 'epic', cost: 130, currency: 'coins', preview: '💎', colors: ['#A8D8EA', '#FFF'], unlocked: false },
  // Outfits
  { id: 'outfit-tee', name: 'Soft Tee', slot: 'outfit', rarity: 'common', cost: 60, currency: 'coins', preview: '👕', colors: ['#A8E6CF', '#FFF'], unlocked: true },
  { id: 'outfit-dress', name: 'Puff Dress', slot: 'outfit', rarity: 'rare', cost: 110, currency: 'coins', preview: '👗', colors: ['#FFB6C1', '#E8DAEF'], unlocked: true },
  { id: 'outfit-hoodie', name: 'Cloud Hoodie', slot: 'outfit', rarity: 'common', cost: 70, currency: 'coins', preview: '🧥', colors: ['#D6EAF8', '#AED6F1'], unlocked: true },
  { id: 'outfit-cape', name: 'Hero Cape', slot: 'outfit', rarity: 'epic', cost: 150, currency: 'coins', preview: '🦸', colors: ['#E74C3C', '#F1C40F'], unlocked: false },
  { id: 'outfit-pj', name: 'Star PJs', slot: 'outfit', rarity: 'rare', cost: 95, currency: 'coins', preview: '🌙', colors: ['#5D6D7E', '#F1C40F'], unlocked: true },
  { id: 'outfit-overalls', name: 'Garden Overalls', slot: 'outfit', rarity: 'common', cost: 55, currency: 'coins', preview: '👖', colors: ['#5DADE2', '#F9E79F'], unlocked: true },
  { id: 'outfit-tutu', name: 'Ballet Tutu', slot: 'outfit', rarity: 'rare', cost: 115, currency: 'coins', preview: '🩰', colors: ['#FFB6C8', '#FFF'], unlocked: true },
  { id: 'outfit-raincoat', name: 'Raincoat', slot: 'outfit', rarity: 'common', cost: 65, currency: 'coins', preview: '☔', colors: ['#FFE566', '#8FD3F4'], unlocked: true },
  { id: 'outfit-sweater', name: 'Cozy Sweater', slot: 'outfit', rarity: 'common', cost: 58, currency: 'coins', preview: '🧶', colors: ['#E8B4D4', '#FFF'], unlocked: true },
  { id: 'outfit-kimono', name: 'Soft Kimono', slot: 'outfit', rarity: 'epic', cost: 160, currency: 'coins', preview: '👘', colors: ['#FF9FF3', '#54A0FF'], unlocked: false },
  // Accessories
  { id: 'acc-scarf', name: 'Warm Scarf', slot: 'accessory', rarity: 'common', cost: 40, currency: 'coins', preview: '🧣', colors: ['#FF8FAB', '#8FD3F4'], unlocked: true },
  { id: 'acc-bowtie', name: 'Bow Tie', slot: 'accessory', rarity: 'common', cost: 35, currency: 'coins', preview: '🎀', colors: ['#B388EB', '#1ABC9C'], unlocked: true },
  { id: 'acc-backpack', name: 'Tiny Pack', slot: 'accessory', rarity: 'rare', cost: 85, currency: 'coins', preview: '🎒', colors: ['#F39C12', '#27AE60'], unlocked: true },
  { id: 'acc-wings', name: 'Fairy Wings', slot: 'accessory', rarity: 'epic', cost: 10, currency: 'stars', preview: '🧚', colors: ['#F5B7B1', '#D7BDE2'], unlocked: false },
  { id: 'acc-bell', name: 'Jingle Bell', slot: 'accessory', rarity: 'common', cost: 30, currency: 'coins', preview: '🔔', colors: ['#FFD93D'], unlocked: true },
  { id: 'acc-necklace', name: 'Pearl Chain', slot: 'accessory', rarity: 'rare', cost: 90, currency: 'coins', preview: '📿', colors: ['#FFF8DC', '#E8DAEF'], unlocked: true },
  { id: 'acc-flower', name: 'Cheek Flower', slot: 'accessory', rarity: 'common', cost: 28, currency: 'coins', preview: '🌺', colors: ['#FF9AA2'], unlocked: true },
  { id: 'acc-collar', name: 'Sparkle Collar', slot: 'accessory', rarity: 'rare', cost: 78, currency: 'coins', preview: '💎', colors: ['#FFD93D', '#FFF'], unlocked: true },
  { id: 'acc-wand', name: 'Star Wand', slot: 'accessory', rarity: 'epic', cost: 145, currency: 'coins', preview: '🪄', colors: ['#C9A0DC', '#FFD93D'], unlocked: false },

  // —— Makeup depth ——
  // Blush
  { id: 'blush-rosy', name: 'Rosy Blush', slot: 'blush', rarity: 'common', cost: 22, currency: 'coins', preview: '💗', colors: ['#FF9AA2'], unlocked: true, intensity: 0.45 },
  { id: 'blush-peach', name: 'Peach Glow', slot: 'blush', rarity: 'common', cost: 25, currency: 'coins', preview: '🍑', colors: ['#FFB347'], unlocked: true, intensity: 0.4 },
  { id: 'blush-berry', name: 'Berry Flush', slot: 'blush', rarity: 'rare', cost: 55, currency: 'coins', preview: '🍓', colors: ['#E91E63'], unlocked: true, intensity: 0.5 },
  { id: 'blush-lavender', name: 'Lavender Dust', slot: 'blush', rarity: 'rare', cost: 60, currency: 'coins', preview: '💜', colors: ['#D4B0F0'], unlocked: true, intensity: 0.42 },
  // Eyeshadow
  { id: 'shadow-pink', name: 'Cotton Pink', slot: 'eyeshadow', rarity: 'common', cost: 30, currency: 'coins', preview: '🌸', colors: ['#FFB6C1'], unlocked: true, intensity: 0.55 },
  { id: 'shadow-mint', name: 'Mint Soft', slot: 'eyeshadow', rarity: 'common', cost: 32, currency: 'coins', preview: '🍃', colors: ['#98D8C8'], unlocked: true, intensity: 0.5 },
  { id: 'shadow-gold', name: 'Sunset Gold', slot: 'eyeshadow', rarity: 'rare', cost: 70, currency: 'coins', preview: '✨', colors: ['#F1C40F'], unlocked: true, intensity: 0.6 },
  { id: 'shadow-lilac', name: 'Lilac Dream', slot: 'eyeshadow', rarity: 'rare', cost: 75, currency: 'coins', preview: '🔮', colors: ['#C9A0DC'], unlocked: true, intensity: 0.55 },
  { id: 'shadow-ocean', name: 'Ocean Shimmer', slot: 'eyeshadow', rarity: 'epic', cost: 110, currency: 'coins', preview: '🌊', colors: ['#54A0FF', '#7FDBDA'], unlocked: false, intensity: 0.65 },
  { id: 'shadow-rainbow', name: 'Prism Glow', slot: 'eyeshadow', rarity: 'legendary', cost: 10, currency: 'stars', preview: '🌈', colors: ['#FF9FF3', '#54A0FF', '#FECA57'], unlocked: false, intensity: 0.7 },
  // Eyeliner
  { id: 'liner-soft', name: 'Soft Wing', slot: 'eyeliner', rarity: 'common', cost: 28, currency: 'coins', preview: '✏️', colors: ['#5A4A6A'], unlocked: true, intensity: 0.7 },
  { id: 'liner-cat', name: 'Kitty Flick', slot: 'eyeliner', rarity: 'rare', cost: 65, currency: 'coins', preview: '🐈', colors: ['#2C3E50'], unlocked: true, intensity: 0.85 },
  { id: 'liner-heart', name: 'Heart Tip', slot: 'eyeliner', rarity: 'rare', cost: 70, currency: 'coins', preview: '💕', colors: ['#E91E63'], unlocked: true, intensity: 0.75 },
  { id: 'liner-sparkle', name: 'Glitter Line', slot: 'eyeliner', rarity: 'epic', cost: 100, currency: 'coins', preview: '⭐', colors: ['#FFD93D'], unlocked: false, intensity: 0.8 },
  // Lipstick
  { id: 'lip-rose', name: 'Rose Kiss', slot: 'lipstick', rarity: 'common', cost: 28, currency: 'coins', preview: '💋', colors: ['#FF6B8A'], unlocked: true, intensity: 0.7 },
  { id: 'lip-coral', name: 'Coral Soft', slot: 'lipstick', rarity: 'common', cost: 30, currency: 'coins', preview: '🪸', colors: ['#FF7F50'], unlocked: true, intensity: 0.65 },
  { id: 'lip-berry', name: 'Berry Gloss', slot: 'lipstick', rarity: 'rare', cost: 68, currency: 'coins', preview: '🫐', colors: ['#C44569'], unlocked: true, intensity: 0.75 },
  { id: 'lip-grape', name: 'Grape Tint', slot: 'lipstick', rarity: 'rare', cost: 72, currency: 'coins', preview: '🍇', colors: ['#8E44AD'], unlocked: true, intensity: 0.7 },
  { id: 'lip-gold', name: 'Star Gloss', slot: 'lipstick', rarity: 'epic', cost: 105, currency: 'coins', preview: '🌟', colors: ['#F1C40F'], unlocked: false, intensity: 0.8 },
  // Face paint patterns
  { id: 'face-blush', name: 'Classic Blush', slot: 'facePaint', rarity: 'common', cost: 25, currency: 'coins', preview: '😊', colors: ['#FF9AA2'], unlocked: true },
  { id: 'face-freckles', name: 'Sunny Freckles', slot: 'facePaint', rarity: 'common', cost: 25, currency: 'coins', preview: '☀️', colors: ['#E67E22'], unlocked: true },
  { id: 'face-star', name: 'Star Cheek', slot: 'facePaint', rarity: 'rare', cost: 60, currency: 'coins', preview: '⭐', colors: ['#F1C40F'], unlocked: true },
  { id: 'face-heart', name: 'Heart Whiskers', slot: 'facePaint', rarity: 'rare', cost: 65, currency: 'coins', preview: '💕', colors: ['#E91E63'], unlocked: true },
  { id: 'face-butterfly', name: 'Butterfly Wing', slot: 'facePaint', rarity: 'epic', cost: 95, currency: 'coins', preview: '🦋', colors: ['#9B59B6', '#54A0FF'], unlocked: false },
  { id: 'face-paw', name: 'Paw Print', slot: 'facePaint', rarity: 'rare', cost: 58, currency: 'coins', preview: '🐾', colors: ['#5A4A6A'], unlocked: true },
  { id: 'face-sparkles', name: 'Face Sparkles', slot: 'facePaint', rarity: 'epic', cost: 9, currency: 'stars', preview: '✨', colors: ['#FFD93D', '#FFF'], unlocked: false },
  { id: 'face-hearts-scatter', name: 'Love Scatter', slot: 'facePaint', rarity: 'rare', cost: 70, currency: 'coins', preview: '💞', colors: ['#FF6B8A'], unlocked: true },
  // Color variants
  { id: 'color-pastel', name: 'Pastel Glow', slot: 'colorVariant', rarity: 'rare', cost: 100, currency: 'coins', preview: '🎨', colors: ['#FFB6C1', '#E8B4D4'], unlocked: true },
  { id: 'color-sunset', name: 'Sunset Hue', slot: 'colorVariant', rarity: 'epic', cost: 8, currency: 'stars', preview: '🌅', colors: ['#FF8FAB', '#FECA57'], unlocked: false },
  { id: 'color-mint', name: 'Mint Chill', slot: 'colorVariant', rarity: 'common', cost: 50, currency: 'coins', preview: '🍃', colors: ['#98D8C8', '#B8E0D2'], unlocked: true },
  { id: 'color-sky', name: 'Sky Soft', slot: 'colorVariant', rarity: 'common', cost: 55, currency: 'coins', preview: '☁️', colors: ['#A8D8EA', '#D6EAF8'], unlocked: true },
  { id: 'color-lavender', name: 'Lavender Dream', slot: 'colorVariant', rarity: 'rare', cost: 95, currency: 'coins', preview: '💜', colors: ['#D4B0F0', '#E8DAEF'], unlocked: true },
  { id: 'color-cotton', name: 'Cotton Candy', slot: 'colorVariant', rarity: 'epic', cost: 140, currency: 'coins', preview: '🍬', colors: ['#FFB6E0', '#A8E6FF'], unlocked: false },
];

export const FOODS: FoodItem[] = [
  { id: 'food-cookie', name: 'Soft Cookie', emoji: '🍪', hungerRestore: 25, happinessBonus: 5, cost: 8 },
  { id: 'food-cupcake', name: 'Puff Cupcake', emoji: '🧁', hungerRestore: 30, happinessBonus: 10, cost: 12 },
  { id: 'food-berry', name: 'Berry Bowl', emoji: '🍓', hungerRestore: 20, happinessBonus: 8, cost: 6 },
  { id: 'food-milk', name: 'Warm Milk', emoji: '🥛', hungerRestore: 15, happinessBonus: 12, cost: 7 },
  { id: 'food-candy', name: 'Cloud Candy', emoji: '🍬', hungerRestore: 10, happinessBonus: 20, cost: 10 },
  { id: 'food-donut', name: 'Rainbow Donut', emoji: '🍩', hungerRestore: 35, happinessBonus: 15, cost: 15 },
  { id: 'food-apple', name: 'Honey Apple', emoji: '🍎', hungerRestore: 22, happinessBonus: 6, cost: 5 },
  { id: 'food-icecream', name: 'Star Ice Cream', emoji: '🍦', hungerRestore: 18, happinessBonus: 25, cost: 14 },
];

export const TOYS: ToyItem[] = [
  { id: 'toy-ball', name: 'Bounce Ball', emoji: '⚽', happinessRestore: 20, energyCost: 8, cost: 10 },
  { id: 'toy-yarn', name: 'Yarn Ball', emoji: '🧶', happinessRestore: 18, energyCost: 6, cost: 8 },
  { id: 'toy-blocks', name: 'Soft Blocks', emoji: '🧱', happinessRestore: 22, energyCost: 10, cost: 12 },
  { id: 'toy-music', name: 'Music Box', emoji: '🎵', happinessRestore: 30, energyCost: 5, cost: 18 },
  { id: 'toy-kite', name: 'Cloud Kite', emoji: '🪁', happinessRestore: 25, energyCost: 12, cost: 15 },
  { id: 'toy-teddy', name: 'Mini Teddy', emoji: '🧸', happinessRestore: 28, energyCost: 4, cost: 20 },
];

export const AREAS: AreaDef[] = [
  {
    id: 'main-room',
    name: 'Cozy Nest',
    emoji: '🏠',
    description: 'Your soft home base',
    unlockCost: 0,
    bgGradient: 'linear-gradient(160deg, #FFF0F5 0%, #E8F4FD 45%, #F0FFF0 100%)',
    accent: '#FFB6C1',
    theme: 'cozy',
  },
  {
    id: 'beach',
    name: 'Peach Beach',
    emoji: '🏖️',
    description: 'Sunny sand & soft waves',
    unlockCost: 150,
    bgGradient: 'linear-gradient(180deg, #87CEEB 0%, #FFE4B5 55%, #F5DEB3 100%)',
    accent: '#87CEEB',
    theme: 'beach',
  },
  {
    id: 'garden',
    name: 'Magical Garden',
    emoji: '🌷',
    description: 'Blossoms, butterflies & sparkles',
    unlockCost: 200,
    bgGradient: 'linear-gradient(180deg, #B8E0D2 0%, #FFDAC1 50%, #E8F5E9 100%)',
    accent: '#98D8C8',
    theme: 'garden',
  },
  {
    id: 'toy-shop',
    name: 'Candy Toy Shop',
    emoji: '🎁',
    description: 'Playful treasures & confetti',
    unlockCost: 250,
    bgGradient: 'linear-gradient(160deg, #FFEAA7 0%, #FF9FF3 50%, #A8E6CF 100%)',
    accent: '#F9CA24',
    theme: 'candy',
  },
  {
    id: 'cafe',
    name: 'Bubble Tea Café',
    emoji: '🧋',
    description: 'Sweet sips, steam & snacks',
    unlockCost: 300,
    bgGradient: 'linear-gradient(160deg, #F5D0C5 0%, #D5A6E6 50%, #AED6F1 100%)',
    accent: '#D5A6E6',
    theme: 'cafe',
  },
  {
    id: 'observatory',
    name: 'Starry Night',
    emoji: '🔭',
    description: 'Twinkling dreams under the sky',
    unlockCost: 400,
    bgGradient: 'linear-gradient(180deg, #1A1A2E 0%, #16213E 40%, #0F3460 100%)',
    accent: '#F1C40F',
    theme: 'night',
  },
  {
    id: 'cat-playground',
    name: 'Cat Playground',
    emoji: '🐱',
    description: 'Climb, pounce, purr',
    unlockCost: 220,
    bgGradient: 'linear-gradient(160deg, #FFE4EC 0%, #E8DAEF 50%, #D6EAF8 100%)',
    accent: '#E8B4D4',
    theme: 'play',
  },
];

export function getFashionItem(id: string): FashionItem | undefined {
  return FASHION_ITEMS.find((i) => i.id === id);
}

export function getFood(id: string): FoodItem | undefined {
  return FOODS.find((f) => f.id === id);
}

export function getToy(id: string): ToyItem | undefined {
  return TOYS.find((t) => t.id === id);
}

export function getArea(id: string): AreaDef | undefined {
  return AREAS.find((a) => a.id === id);
}

export const MAKEUP_SLOTS = ['eyeshadow', 'eyeliner', 'blush', 'lipstick', 'facePaint'] as const;
