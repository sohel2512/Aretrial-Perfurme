import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

const perfumes = [
  {
    slug: 'noir-absolu',
    name: 'Noir Absolu',
    subtitle: 'The Essence of Darkness',
    family: 'Oriental Woody',
    image: '/images/perfumes/noir-absolu.png',
    description: 'A commanding fragrance that announces your arrival before you speak. Noir Absolu is for the bold — those who understand that true luxury whispers with authority.',
    story: 'Born from the rarest oud sourced from century-old agarwood trees in Assam, Noir Absolu took three years to perfect. Each bottle contains the essence of over 200 hours of master perfumery.',
    isLimited: true,
    isFeatured: true,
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
    dna: { freshness: 25, sweetness: 35, projection: 90, longevity: 95, sophistication: 98, intensity: 92 },
  },
  {
    slug: 'rose-eternelle',
    name: 'Rose Éternelle',
    subtitle: 'Timeless Feminine Grace',
    family: 'Floral Oriental',
    image: '/images/perfumes/rose-eternelle.png',
    description: 'An ode to the eternal rose, reimagined through the lens of modern luxury. Rose Éternelle captures the moment when dawn light first touches petals still wet with morning dew.',
    story: 'Our perfumer spent two harvest seasons in Grasse, hand-selecting only the first bloom of each damask rose bush. 12,000 roses yield just 5ml of the precious absolute at its heart.',
    isLimited: false,
    isFeatured: true,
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
    dna: { freshness: 55, sweetness: 75, projection: 80, longevity: 88, sophistication: 95, intensity: 72 },
  },
  {
    slug: 'ambre-royal',
    name: 'Ambre Royal',
    subtitle: 'Liquid Sunlight',
    family: 'Amber Oriental',
    image: '/images/perfumes/ambre-royal.png',
    description: 'Like holding captured sunlight in a bottle. Ambre Royal wraps you in a warm, golden embrace that lingers long after you have left the room.',
    story: 'Inspired by the amber rooms of Ottoman palaces, this fragrance recreates the warmth of a thousand candles reflecting off gilded walls. The amber used is aged for five years before distillation.',
    isLimited: true,
    isFeatured: false,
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
    dna: { freshness: 30, sweetness: 85, projection: 88, longevity: 94, sophistication: 92, intensity: 86 },
  },
  {
    slug: 'oud-mystique',
    name: 'Oud Mystique',
    subtitle: 'The Forbidden Note',
    family: 'Oud Woody',
    image: '/images/perfumes/oud-mystique.png',
    description: 'The crown jewel of ARISTIAL. Oud Mystique is not merely worn — it is experienced. A fragrance that transcends time and convention.',
    story: 'Only 200 bottles are produced annually. Each uses wild-harvested oud from the ancient forests of Laos and Cambodia, aged for a minimum of seven years. This is fragrance as art.',
    isLimited: true,
    isFeatured: true,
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
    dna: { freshness: 20, sweetness: 40, projection: 95, longevity: 98, sophistication: 99, intensity: 96 },
  },
  {
    slug: 'velours-blanc',
    name: 'Velours Blanc',
    subtitle: 'Whispered Elegance',
    family: 'Floral Musky',
    image: '/images/perfumes/velours-blanc.png',
    description: 'Like the softest white velvet against bare skin. Velours Blanc is quiet confidence distilled — an intimate fragrance for those who speak softly and carry great presence.',
    story: 'Conceived during a winter in the Swiss Alps, where our perfumer was captivated by the silence of fresh snow. The result is a fragrance that captures the purity of a world untouched.',
    isLimited: false,
    isFeatured: false,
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
    dna: { freshness: 80, sweetness: 45, projection: 70, longevity: 82, sophistication: 94, intensity: 55 },
  },
  {
    slug: 'sable-dore',
    name: 'Sable Doré',
    subtitle: 'Golden Sands at Dusk',
    family: 'Woody Spicy',
    image: '/images/perfumes/sable-dore.png',
    description: 'The warmth of desert sand at golden hour. Sable Doré evokes ancient caravans carrying precious resins across endless dunes — a fragrance of journey and discovery.',
    story: 'Our perfumer traveled the Incense Road from Oman to Jordan, collecting the rarest resins and woods. Sable Doré is the distillation of a thousand miles of history and adventure.',
    isLimited: false,
    isFeatured: true,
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
    dna: { freshness: 40, sweetness: 30, projection: 85, longevity: 92, sophistication: 96, intensity: 88 },
  },
];

const ingredients = [
  {
    name: 'Oud',
    image: '/images/ingredients/oud.png',
    description: 'The most precious wood in perfumery, sourced from infected agarwood trees. Each gram tells a story of decades of slow transformation.',
    origin: 'Laos & Cambodia',
    noteType: 'base',
  },
  {
    name: 'Rose',
    image: '/images/ingredients/rose.png',
    description: 'Hand-picked at dawn when essential oils are at their peak. The Damask rose yields the most complex and coveted of all floral absolutes.',
    origin: 'Grasse, France',
    noteType: 'heart',
  },
  {
    name: 'Amber',
    image: '/images/ingredients/amber.png',
    description: 'A fossilized resin millions of years in the making. In perfumery, amber accord creates warmth, depth, and an irresistible golden glow.',
    origin: 'Oman & Morocco',
    noteType: 'base',
  },
  {
    name: 'Vanilla',
    image: '/images/ingredients/vanilla.png',
    description: 'The second most expensive spice after saffron. Our vanilla is aged for two years, developing unprecedented depth and complexity.',
    origin: 'Madagascar',
    noteType: 'base',
  },
  {
    name: 'Sandalwood',
    image: '/images/ingredients/sandalwood.png',
    description: 'Mysore sandalwood, aged for thirty years. Its creamy, meditative quality has been prized in perfumery and ritual for over four millennia.',
    origin: 'Mysore, India',
    noteType: 'base',
  },
];

const sampleReviews = [
  { productName: 'Noir Absolu', userName: 'Alexandre M.', rating: 5, title: 'A masterpiece of darkness', comment: 'This is not a fragrance, it is an experience. The oud opens with such authority, yet softens into an intimate whisper. I have never received so many compliments.' },
  { productName: 'Noir Absolu', userName: 'Sophie L.', rating: 5, title: 'Unparalleled sophistication', comment: 'The longevity is extraordinary — still present 16 hours later. Worth every cent.' },
  { productName: 'Rose Éternelle', userName: 'Isabelle R.', rating: 5, title: 'The most beautiful rose', comment: 'As a rose enthusiast, I have tried them all. This is the one. The damask rose heart is pure poetry.' },
  { productName: 'Rose Éternelle', userName: 'Camille D.', rating: 4, title: 'Elegant and feminine', comment: 'A gorgeous daily signature. The peony note adds a modern touch to the classic rose.' },
  { productName: 'Ambre Royal', userName: 'Hassan K.', rating: 5, title: 'Liquid gold', comment: 'The warmth of this fragrance is addictive. Perfect for winter evenings. The vanilla dry-down is divine.' },
  { productName: 'Oud Mystique', userName: 'James P.', rating: 5, title: 'The ultimate luxury', comment: 'I have collected niche fragrances for 20 years. Oud Mystique is in my top 3 of all time. The real oud is unmistakable.' },
  { productName: 'Oud Mystique', userName: 'Nadia F.', rating: 5, title: 'Forbidden indeed', comment: 'One spray and I was transported. This is what luxury smells like.' },
  { productName: 'Velours Blanc', userName: 'Claire B.', rating: 4, title: 'Whispered elegance', comment: 'Perfect for those who prefer subtlety. The white iris is absolutely beautiful.' },
  { productName: 'Velours Blanc', userName: 'Marie V.', rating: 5, title: 'My signature scent', comment: 'I have worn this every day for six months. It never fails to make me feel elegant.' },
  { productName: 'Sable Doré', userName: 'Olivier T.', rating: 5, title: 'Desert gold', comment: 'The smoky amber and leather combination is stunning. Very distinctive and memorable.' },
];

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminPassword = await hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@aristial.com' },
    update: {},
    create: {
      email: 'admin@aristial.com',
      password: adminPassword,
      name: 'ARISTIAL Admin',
      role: 'admin',
      isVerified: true,
    },
  });
  console.log(`✅ Admin user created: ${admin.email}`);

  // Create demo user
  const demoPassword = await hash('demo123', 12);
  const demo = await prisma.user.upsert({
    where: { email: 'demo@aristial.com' },
    update: {},
    create: {
      email: 'demo@aristial.com',
      password: demoPassword,
      name: 'Sophie Laurent',
      role: 'customer',
      isVerified: true,
    },
  });
  console.log(`✅ Demo user created: ${demo.email}`);

  // Seed products
  for (const p of perfumes) {
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        name: p.name,
        subtitle: p.subtitle,
        family: p.family,
        image: p.image,
        description: p.description,
        story: p.story,
        isLimited: p.isLimited,
        isFeatured: p.isFeatured,
        sizes: {
          create: p.sizes,
        },
        notes: {
          create: [
            ...p.notes.top.map(n => ({ type: 'top', name: n })),
            ...p.notes.heart.map(n => ({ type: 'heart', name: n })),
            ...p.notes.base.map(n => ({ type: 'base', name: n })),
          ],
        },
        dna: {
          create: Object.entries(p.dna).map(([trait, value]) => ({
            trait,
            value: value as number,
          })),
        },
      },
    });
    console.log(`✅ Product: ${product.name}`);
  }

  // Seed ingredients
  for (const ing of ingredients) {
    const ingredient = await prisma.ingredient.upsert({
      where: { name: ing.name },
      update: {},
      create: ing,
    });
    console.log(`✅ Ingredient: ${ingredient.name}`);
  }

  // Seed reviews
  for (const r of sampleReviews) {
    const product = await prisma.product.findFirst({
      where: { name: r.productName },
    });
    if (product) {
      await prisma.review.create({
        data: {
          productId: product.id,
          userName: r.userName,
          rating: r.rating,
          title: r.title,
          comment: r.comment,
          isVerified: Math.random() > 0.3,
        },
      });
      console.log(`✅ Review: ${r.title}`);
    }
  }

  // Create a sample order
  const noir = await prisma.product.findFirst({ where: { slug: 'noir-absolu' } });
  const rose = await prisma.product.findFirst({ where: { slug: 'rose-eternelle' } });
  if (noir && rose) {
    const orderNumber = `ARS-${Date.now().toString(36).toUpperCase()}`;
    const subtotal = 385 + 340;
    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: demo.id,
        email: demo.email!,
        name: demo.name!,
        address: '42 Rue du Faubourg Saint-Honoré',
        city: 'Paris',
        country: 'FR',
        status: 'delivered',
        subtotal,
        shipping: 0,
        tax: subtotal * 0.08,
        total: subtotal * 1.08,
        items: {
          create: [
            {
              productId: noir.id,
              productName: noir.name,
              productImage: noir.image,
              sizeMl: 50,
              price: 385,
              quantity: 1,
            },
            {
              productId: rose.id,
              productName: rose.name,
              productImage: rose.image,
              sizeMl: 50,
              price: 340,
              quantity: 1,
            },
          ],
        },
      },
    });
    console.log(`✅ Sample order: ${order.orderNumber}`);
  }

  console.log('\n🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });