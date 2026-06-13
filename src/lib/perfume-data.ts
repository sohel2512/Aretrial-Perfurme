export interface Perfume {
  id: string;
  name: string;
  subtitle: string;
  family: string;
  price: number;
  currency: string;
  image: string;
  sizes: { ml: number; price: number }[];
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  dna: {
    freshness: number;
    sweetness: number;
    projection: number;
    longevity: number;
    sophistication: number;
    intensity: number;
  };
  description: string;
  story: string;
  isLimited: boolean;
  stock: number;
  rating: number;
  reviews: number;
}

export interface Ingredient {
  name: string;
  image: string;
  description: string;
  origin: string;
  note: 'top' | 'heart' | 'base';
}

export const perfumes: Perfume[] = [
  {
    id: 'noir-absolu',
    name: 'Noir Absolu',
    subtitle: 'The Essence of Darkness',
    family: 'Oriental Woody',
    price: 385,
    currency: 'USD',
    image: '/images/perfumes/noir-absolu.png',
    sizes: [
      { ml: 30, price: 245 },
      { ml: 50, price: 385 },
      { ml: 100, price: 565 },
    ],
    notes: {
      top: ['Black Pepper', 'Saffron', 'Bergamot'],
      heart: ['Oud', 'Black Rose', 'Leather'],
      base: ['Amber', 'Musk', 'Patchouli'],
    },
    dna: {
      freshness: 25,
      sweetness: 35,
      projection: 90,
      longevity: 95,
      sophistication: 98,
      intensity: 92,
    },
    description: 'A commanding fragrance that announces your arrival before you speak. Noir Absolu is for the bold — those who understand that true luxury whispers with authority.',
    story: 'Born from the rarest oud sourced from century-old agarwood trees in Assam, Noir Absolu took three years to perfect. Each bottle contains the essence of over 200 hours of master perfumery.',
    isLimited: true,
    stock: 47,
    rating: 4.9,
    reviews: 312,
  },
  {
    id: 'rose-eternelle',
    name: 'Rose Éternelle',
    subtitle: 'Timeless Feminine Grace',
    family: 'Floral Oriental',
    price: 340,
    currency: 'USD',
    image: '/images/perfumes/rose-eternelle.png',
    sizes: [
      { ml: 30, price: 220 },
      { ml: 50, price: 340 },
      { ml: 100, price: 495 },
    ],
    notes: {
      top: ['Pink Pepper', 'Lychee', 'Mandarin'],
      heart: ['Damask Rose', 'Peony', 'Jasmine Sambac'],
      base: ['Rose Absolute', 'White Musk', 'Sandalwood'],
    },
    dna: {
      freshness: 55,
      sweetness: 75,
      projection: 80,
      longevity: 88,
      sophistication: 95,
      intensity: 72,
    },
    description: 'An ode to the eternal rose, reimagined through the lens of modern luxury. Rose Éternelle captures the moment when dawn light first touches petals still wet with morning dew.',
    story: 'Our perfumer spent two harvest seasons in Grasse, hand-selecting only the first bloom of each damask rose bush. 12,000 roses yield just 5ml of the precious absolute at its heart.',
    isLimited: false,
    stock: 156,
    rating: 4.8,
    reviews: 487,
  },
  {
    id: 'ambre-royal',
    name: 'Ambre Royal',
    subtitle: 'Liquid Sunlight',
    family: 'Amber Oriental',
    price: 420,
    currency: 'USD',
    image: '/images/perfumes/ambre-royal.png',
    sizes: [
      { ml: 30, price: 275 },
      { ml: 50, price: 420 },
      { ml: 100, price: 620 },
    ],
    notes: {
      top: ['Ginger', 'Cardamom', 'Cinnamon'],
      heart: ['Amber', 'Tolu Balsam', 'Incense'],
      base: ['Vanilla Absolute', 'Benzoin', 'Tonka Bean'],
    },
    dna: {
      freshness: 30,
      sweetness: 85,
      projection: 88,
      longevity: 94,
      sophistication: 92,
      intensity: 86,
    },
    description: 'Like holding captured sunlight in a bottle. Ambre Royal wraps you in a warm, golden embrace that lingers long after you have left the room.',
    story: 'Inspired by the amber rooms of Ottoman palaces, this fragrance recreates the warmth of a thousand candles reflecting off gilded walls. The amber used is aged for five years before distillation.',
    isLimited: true,
    stock: 23,
    rating: 4.9,
    reviews: 198,
  },
  {
    id: 'oud-mystique',
    name: 'Oud Mystique',
    subtitle: 'The Forbidden Note',
    family: 'Oud Woody',
    price: 520,
    currency: 'USD',
    image: '/images/perfumes/oud-mystique.png',
    sizes: [
      { ml: 30, price: 345 },
      { ml: 50, price: 520 },
      { ml: 100, price: 780 },
    ],
    notes: {
      top: ['Saffron', 'Elemi', 'Raspberry'],
      heart: ['Cambodian Oud', 'Taif Rose', 'Orris'],
      base: ['Laotian Oud', 'Castoreum', 'Ambergris'],
    },
    dna: {
      freshness: 20,
      sweetness: 40,
      projection: 95,
      longevity: 98,
      sophistication: 99,
      intensity: 96,
    },
    description: 'The crown jewel of ARISTIAL. Oud Mystique is not merely worn — it is experienced. A fragrance that transcends time and convention.',
    story: 'Only 200 bottles are produced annually. Each uses wild-harvested oud from the ancient forests of Laos and Cambodia, aged for a minimum of seven years. This is fragrance as art.',
    isLimited: true,
    stock: 8,
    rating: 5.0,
    reviews: 156,
  },
  {
    id: 'velours-blanc',
    name: 'Velours Blanc',
    subtitle: 'Whispered Elegance',
    family: 'Floral Musky',
    price: 295,
    currency: 'USD',
    image: '/images/perfumes/velours-blanc.png',
    sizes: [
      { ml: 30, price: 195 },
      { ml: 50, price: 295 },
      { ml: 100, price: 430 },
    ],
    notes: {
      top: ['Aldehydes', 'White Tea', 'Neroli'],
      heart: ['White Iris', 'Lily of Valley', 'Muguet'],
      base: ['Cashmere Musk', 'White Cedar', 'Silk Amber'],
    },
    dna: {
      freshness: 80,
      sweetness: 45,
      projection: 70,
      longevity: 82,
      sophistication: 94,
      intensity: 55,
    },
    description: 'Like the softest white velvet against bare skin. Velours Blanc is quiet confidence distilled — an intimate fragrance for those who speak softly and carry great presence.',
    story: 'Conceived during a winter in the Swiss Alps, where our perfumer was captivated by the silence of fresh snow. The result is a fragrance that captures the purity of a world untouched.',
    isLimited: false,
    stock: 203,
    rating: 4.7,
    reviews: 534,
  },
  {
    id: 'sable-dore',
    name: 'Sable Doré',
    subtitle: 'Golden Sands at Dusk',
    family: 'Woody Spicy',
    price: 365,
    currency: 'USD',
    image: '/images/perfumes/sable-doré.png',
    sizes: [
      { ml: 30, price: 240 },
      { ml: 50, price: 365 },
      { ml: 100, price: 540 },
    ],
    notes: {
      top: ['Black Tea', 'Vetiver', 'Pink Pepper'],
      heart: ['Papyrus', 'Cedar Atlas', 'Georgian Oud'],
      base: ['Leather', 'Labdanum', 'Smoky Amber'],
    },
    dna: {
      freshness: 40,
      sweetness: 30,
      projection: 85,
      longevity: 92,
      sophistication: 96,
      intensity: 88,
    },
    description: 'The warmth of desert sand at golden hour. Sable Doré evokes ancient caravans carrying precious resins across endless dunes — a fragrance of journey and discovery.',
    story: 'Our perfumer traveled the Incense Road from Oman to Jordan, collecting the rarest resins and woods. Sable Doré is the distillation of a thousand miles of history and adventure.',
    isLimited: false,
    stock: 128,
    rating: 4.8,
    reviews: 276,
  },
];

export const ingredients: Ingredient[] = [
  {
    name: 'Oud',
    image: '/images/ingredients/oud.png',
    description: 'The most precious wood in perfumery, sourced from infected agarwood trees. Each gram tells a story of decades of slow transformation.',
    origin: 'Laos & Cambodia',
    note: 'base',
  },
  {
    name: 'Rose',
    image: '/images/ingredients/rose.png',
    description: 'Hand-picked at dawn when essential oils are at their peak. The Damask rose yields the most complex and coveted of all floral absolutes.',
    origin: 'Grasse, France',
    note: 'heart',
  },
  {
    name: 'Amber',
    image: '/images/ingredients/amber.png',
    description: 'A fossilized resin millions of years in the making. In perfumery, amber accord creates warmth, depth, and an irresistible golden glow.',
    origin: 'Oman & Morocco',
    note: 'base',
  },
  {
    name: 'Vanilla',
    image: '/images/ingredients/vanilla.png',
    description: 'The second most expensive spice after saffron. Our vanilla is aged for two years, developing unprecedented depth and complexity.',
    origin: 'Madagascar',
    note: 'base',
  },
  {
    name: 'Sandalwood',
    image: '/images/ingredients/sandalwood.png',
    description: 'Mysore sandalwood, aged for thirty years. Its creamy, meditative quality has been prized in perfumery and ritual for over four millennia.',
    origin: 'Mysore, India',
    note: 'base',
  },
];

export const quizQuestions = [
  {
    id: 'gender',
    question: 'What best describes you?',
    options: [
      { label: 'He', value: 'male', icon: '♂' },
      { label: 'She', value: 'female', icon: '♀' },
      { label: 'They', value: 'unisex', icon: '✦' },
    ],
  },
  {
    id: 'personality',
    question: 'Your spirit is most like...',
    options: [
      { label: 'Bold & Daring', value: 'bold', icon: '🔥' },
      { label: 'Elegant & Refined', value: 'elegant', icon: '✨' },
      { label: 'Mysterious & Enigmatic', value: 'mysterious', icon: '🌙' },
      { label: 'Warm & Charismatic', value: 'warm', icon: '☀' },
    ],
  },
  {
    id: 'occasion',
    question: 'You reach for a fragrance for...',
    options: [
      { label: 'An Evening Gala', value: 'evening', icon: '🎭' },
      { label: 'Daily Signature', value: 'daily', icon: '☀' },
      { label: 'Special Intimacy', value: 'intimate', icon: '💗' },
      { label: 'Power Meetings', value: 'power', icon: '⚡' },
    ],
  },
  {
    id: 'climate',
    question: 'Your ideal setting...',
    options: [
      { label: 'Cool Winter Nights', value: 'cold', icon: '❄' },
      { label: 'Warm Summer Days', value: 'warm', icon: '🌊' },
      { label: 'Spring Blossoms', value: 'mild', icon: '🌸' },
      { label: 'Autumn Leaves', value: 'transitional', icon: '🍂' },
    ],
  },
  {
    id: 'impression',
    question: 'You want people to remember you as...',
    options: [
      { label: 'Unforgettable', value: 'unforgettable', icon: '💎' },
      { label: 'Sophisticated', value: 'sophisticated', icon: '🎨' },
      { label: 'Approachable', value: 'approachable', icon: '🌿' },
      { label: 'Commanding', value: 'commanding', icon: '👑' },
    ],
  },
];

export const quizRecommendations: Record<string, string[]> = {
  'male-bold-evening-cold-unforgettable': ['noir-absolu', 'oud-mystique'],
  'male-bold-evening-cold-sophisticated': ['oud-mystique', 'sable-dore'],
  'male-bold-evening-cold-approachable': ['ambre-royal', 'sable-dore'],
  'male-bold-evening-cold-commanding': ['noir-absolu', 'oud-mystique'],
  'male-elegant-evening-cold-unforgettable': ['oud-mystique', 'noir-absolu'],
  'female-elegant-evening-cold-sophisticated': ['rose-eternelle', 'noir-absolu'],
  'female-warm-daily-warm-approachable': ['velours-blanc', 'rose-eternelle'],
  'unisex-mysterious-intimate-cold-unforgettable': ['oud-mystique', 'ambre-royal'],
  'male-bold-power-warm-commanding': ['sable-dore', 'noir-absolu'],
  'female-elegant-daily-mild-sophisticated': ['velours-blanc', 'rose-eternelle'],
};

export function getRecommendations(answers: Record<string, string>): string[] {
  const key = Object.values(answers).join('-');
  return quizRecommendations[key] || ['noir-absolu', 'ambre-royal', 'oud-mystique'];
}