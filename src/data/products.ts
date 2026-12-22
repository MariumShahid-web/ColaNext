export type PackSize = '6-pack' | '12-pack' | '24-pack';

export interface FloatingProp {
  src: string;
  alt: string;
  className: string;
  animClass: 'animate-float-ice-lemon' | 'animate-float-up' | 'animate-float-up-rotate';
  parallaxFactor: number;
  duration: string;
  delay: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  volumeLabel: string;
  category: 'Classic' | 'Lime' | 'Fruit' | 'Zero' | 'Bundle';
  tagline: string;
  description: string;
  image: string;
  bottleImage?: string;
  heroImage?: string;
  showcaseBgImage?: string;
  scrimClass?: string;
  floatingProps?: FloatingProp[];
  useMultiply: boolean;
  cardBg: string;
  showcaseBg: string;
  showcaseText: string;
  showcaseMuted: string;
  accentHex: string;
  basePricePkr: number; // 12-pack price
  calories: string;
  sugar: string;
  caffeine: string;
  badge?: string;
  notes: string[];
  ingredients: string[];
  defaultPackLabel?: string;
  imageClass?: string;
}

export const PACK_MULTIPLIERS: Record<PackSize, { label: string; cans: number; factor: number }> = {
  '6-pack': { label: '6 Pack', cans: 6, factor: 0.55 },
  '12-pack': { label: '12 Pack', cans: 12, factor: 1 },
  '24-pack': { label: '24 Pack', cans: 24, factor: 1.85 },
};

export const PRODUCTS: Product[] = [
  {
    id: 'cola-next',
    name: 'Cola Next',
    subtitle: 'Original Classic Cola',
    volumeLabel: '345ml',
    category: 'Classic',
    tagline: 'Rich caramel depth. Sharp carbonation.',
    description:
      'Our flagship cola built on bold dark spice, crisp fizz, and a clean sweet finish. Poured ice-cold, it delivers that unmistakable classic cola snap without holding back.',
    image: '/assets/colanext/cola_bottle.webp',
    bottleImage: '/assets/colanext/cola_bottle.webp',
    heroImage: '/assets/aistudio/image_12547ccf.png',
    scrimClass: 'bg-[radial-gradient(circle_at_center,rgba(82,6,14,0.25)_0%,rgba(44,4,10,0.68)_100%)]',
    floatingProps: [
      {
        src: '/assets/colanext/ice1.png',
        alt: '',
        className: 'w-20 md:w-24 top-[28%] left-[5%] md:left-[34%] opacity-90',
        animClass: 'animate-float-ice-lemon',
        parallaxFactor: -22,
        duration: '7.4s',
        delay: '0s',
      },
      {
        src: '/assets/colanext/ice2.png',
        alt: '',
        className: 'w-24 md:w-32 bottom-[14%] right-[4%] md:right-[26%] opacity-85',
        animClass: 'animate-float-up-rotate',
        parallaxFactor: 26,
        duration: '8.6s',
        delay: '0.6s',
      },
    ],
    useMultiply: false,
    cardBg: '#F4DFDF',
    showcaseBg: '#8A0918',
    showcaseText: '#FFF3E8',
    showcaseMuted: 'rgba(255, 243, 232, 0.84)',
    accentHex: '#C4061C',
    basePricePkr: 1320,
    calories: '138 kcal',
    sugar: '33g',
    caffeine: '32mg',
    badge: 'Flagship',
    notes: ['Caramel', 'Citrus peel', 'Warm spice'],
    ingredients: [
      'Carbonated purified water',
      'Refined cane sugar',
      'Natural cola nut & spice extracts',
      'Caramel color & phosphoric acid',
    ],
  },
  {
    id: 'fizup-next',
    name: 'Fizup Next',
    subtitle: 'Crisp Lemon-Lime Soda',
    volumeLabel: '345ml',
    category: 'Lime',
    tagline: 'Bright lime sparkle. Instant cool.',
    description:
      'Caffeine-free lemon-lime refreshment with tight, lively bubbles and a zesty citrus punch. Crafted for hot afternoons, late dinners, and chilled glasses with mint.',
    image: '/assets/colanext/fizz_bottle.webp',
    bottleImage: '/assets/colanext/fizz_bottle.webp',
    showcaseBgImage: '/assets/colanext/lemon_bg.webp',
    scrimClass: 'bg-gradient-to-r from-[#0A3A1E]/75 via-[#0B3B1F]/28 to-[#0A3A1E]/68',
    floatingProps: [
      {
        src: '/assets/colanext/lemon_slice.png',
        alt: '',
        className: 'w-24 md:w-36 top-[15%] right-[6%] md:right-[24%] drop-shadow-2xl',
        animClass: 'animate-float-ice-lemon',
        parallaxFactor: 28,
        duration: '7.2s',
        delay: '0.2s',
      },
      {
        src: '/assets/colanext/ice1.png',
        alt: '',
        className: 'w-20 md:w-28 bottom-[16%] left-[5%] md:left-[28%] opacity-90',
        animClass: 'animate-float-up-rotate',
        parallaxFactor: -20,
        duration: '8.4s',
        delay: '0.8s',
      },
    ],
    useMultiply: false,
    cardBg: '#D8F0DE',
    showcaseBg: '#0E7F3A',
    showcaseText: '#FFF3E8',
    showcaseMuted: 'rgba(255, 243, 232, 0.88)',
    accentHex: '#0E8A3D',
    basePricePkr: 1180,
    calories: '105 kcal',
    sugar: '25g',
    caffeine: '0mg',
    notes: ['Pressed lime', 'Lemon zest', 'Crisp finish'],
    ingredients: [
      'Carbonated purified water',
      'Sugar',
      'Natural lemon & lime flavors',
      'Citric acid for bright tartness',
    ],
  },
  {
    id: 'rango-next',
    name: 'Rango Next',
    subtitle: 'Tangy Orange Sparkle',
    volumeLabel: '345ml',
    category: 'Fruit',
    tagline: 'Sun-ripened orange. Electric fizz.',
    description:
      'Juicy sweet-tart orange flavor bursting with crisp bubbles. Poured straight over crushed ice, Rango Next brings bright orchard zest to every table.',
    image: '/assets/colanext/rango_bottle.webp',
    bottleImage: '/assets/colanext/rango_bottle.webp',
    showcaseBgImage: '/assets/colanext/orange_bg.webp',
    scrimClass: 'bg-gradient-to-r from-[#5A2000]/74 via-[#5A2000]/22 to-[#5A2000]/68',
    floatingProps: [
      {
        src: '/assets/colanext/orange_slice.webp',
        alt: '',
        className: 'w-24 md:w-36 bottom-[14%] left-[4%] md:left-[29%] drop-shadow-2xl',
        animClass: 'animate-float-up-rotate',
        parallaxFactor: -24,
        duration: '8.2s',
        delay: '0.1s',
      },
      {
        src: '/assets/colanext/orange_leaf.png',
        alt: '',
        className: 'w-14 md:w-20 top-[24%] right-[8%] md:right-[28%] drop-shadow-xl',
        animClass: 'animate-float-ice-lemon',
        parallaxFactor: 30,
        duration: '6.8s',
        delay: '0.4s',
      },
      {
        src: '/assets/colanext/ice2.png',
        alt: '',
        className: 'w-20 md:w-24 top-[24%] left-[6%] md:left-[33%] opacity-85',
        animClass: 'animate-float-up',
        parallaxFactor: 18,
        duration: '7.6s',
        delay: '0.9s',
      },
    ],
    useMultiply: false,
    cardBg: '#FDE8D2',
    showcaseBg: '#D85E00',
    showcaseText: '#FFF3E8',
    showcaseMuted: 'rgba(255, 243, 232, 0.88)',
    accentHex: '#E06D06',
    basePricePkr: 1220,
    calories: '126 kcal',
    sugar: '30g',
    caffeine: '0mg',
    badge: 'Popular',
    notes: ['Sweet orange', 'Citrus peel', 'Juicy pop'],
    ingredients: [
      'Carbonated purified water',
      'Refined cane sugar',
      'Natural orange flavorings',
      'Citric acid & ascorbic acid',
    ],
  },
  {
    id: 'anaar-next',
    name: 'Anaar Next',
    subtitle: 'Sparkling Pomegranate',
    volumeLabel: '345ml',
    category: 'Fruit',
    tagline: 'Deep ruby pomegranate. Bold tang.',
    description:
      'Jewel-toned pomegranate refreshment with lively carbonation and a tangy-sweet finish inspired by classic orchard anaar.',
    image: '/assets/colanext/anaar_bottle.webp',
    bottleImage: '/assets/colanext/anaar_bottle.webp',
    showcaseBgImage: '/assets/colanext/anar_bg.webp',
    scrimClass: 'bg-gradient-to-r from-[#45060E]/75 via-[#45060E]/20 to-[#45060E]/68',
    floatingProps: [
      {
        src: '/assets/colanext/anar_piece1.png',
        alt: '',
        className: 'w-20 md:w-24 top-[26%] left-[5%] md:left-[32%] drop-shadow-2xl',
        animClass: 'animate-float-ice-lemon',
        parallaxFactor: -26,
        duration: '7.4s',
        delay: '0s',
      },
      {
        src: '/assets/colanext/anar_piece2.png',
        alt: '',
        className: 'w-20 md:w-28 bottom-[16%] right-[5%] md:right-[26%] drop-shadow-2xl',
        animClass: 'animate-float-up-rotate',
        parallaxFactor: 22,
        duration: '8.5s',
        delay: '0.5s',
      },
    ],
    useMultiply: false,
    cardBg: '#F6D9DD',
    showcaseBg: '#9B1124',
    showcaseText: '#FFF3E8',
    showcaseMuted: 'rgba(255, 243, 232, 0.86)',
    accentHex: '#A61224',
    basePricePkr: 1260,
    calories: '122 kcal',
    sugar: '29g',
    caffeine: '0mg',
    notes: ['Ruby anaar', 'Tart berry', 'Crisp fizz'],
    ingredients: [
      'Carbonated purified water',
      'Refined cane sugar',
      'Natural pomegranate flavorings',
      'Citric acid for bright tartness',
    ],
  },
  {
    id: 'lychee-next',
    name: 'Lychee Next',
    subtitle: 'Chilled Lychee Fizz',
    volumeLabel: '345ml',
    category: 'Fruit',
    tagline: 'Floral sweet lychee. Silky chill.',
    description:
      'Delicate, aromatic lychee sweetness balanced with crisp sparkling bubbles for an ultra-refreshing summer pour.',
    image: '/assets/colanext/lychee_bottle.webp',
    bottleImage: '/assets/colanext/lychee_bottle.webp',
    showcaseBgImage: '/assets/colanext/lychee_bg.webp',
    scrimClass: 'bg-gradient-to-r from-[#58161E]/72 via-[#58161E]/22 to-[#58161E]/68',
    floatingProps: [
      {
        src: '/assets/colanext/lychee_fruit.png',
        alt: '',
        className: 'w-20 md:w-28 bottom-[14%] left-[4%] md:left-[28%] drop-shadow-2xl',
        animClass: 'animate-float-up-rotate',
        parallaxFactor: -20,
        duration: '8.2s',
        delay: '0.2s',
      },
      {
        src: '/assets/colanext/lychee1.png',
        alt: '',
        className: 'w-16 md:w-24 top-[18%] right-[6%] md:right-[27%] drop-shadow-xl',
        animClass: 'animate-float-ice-lemon',
        parallaxFactor: 26,
        duration: '6.9s',
        delay: '0.6s',
      },
    ],
    useMultiply: false,
    cardBg: '#F9E4E4',
    showcaseBg: '#C4454E',
    showcaseText: '#FFF3E8',
    showcaseMuted: 'rgba(255, 243, 232, 0.88)',
    accentHex: '#C4454E',
    basePricePkr: 1260,
    calories: '118 kcal',
    sugar: '28g',
    caffeine: '0mg',
    notes: ['Sweet lychee', 'Floral lift', 'Icy crisp'],
    ingredients: [
      'Carbonated purified water',
      'Refined cane sugar',
      'Natural lychee flavorings',
      'Citric acid',
    ],
  },
  {
    id: 'storm-next',
    name: 'Storm Next',
    subtitle: 'Charged Stimulant Drink',
    volumeLabel: '300ml',
    category: 'Classic',
    tagline: 'High-voltage berry rush. Ice cold.',
    description:
      'Built for late nights and high-energy afternoons with bold berry-citrus lift and snappy carbonation.',
    image: '/assets/colanext/storm_bottle.webp',
    bottleImage: '/assets/colanext/storm_bottle.webp',
    showcaseBgImage: '/assets/colanext/storm_bg.webp',
    scrimClass: 'bg-gradient-to-r from-[#3D0409]/76 via-[#3D0409]/24 to-[#3D0409]/72',
    floatingProps: [
      {
        src: '/assets/colanext/ice1.png',
        alt: '',
        className: 'w-20 md:w-24 top-[26%] left-[5%] md:left-[32%] opacity-90',
        animClass: 'animate-float-ice-lemon',
        parallaxFactor: -25,
        duration: '6.6s',
        delay: '0.1s',
      },
      {
        src: '/assets/colanext/ice2.png',
        alt: '',
        className: 'w-20 md:w-28 bottom-[16%] right-[4%] md:right-[26%] opacity-85',
        animClass: 'animate-float-up-rotate',
        parallaxFactor: 22,
        duration: '7.8s',
        delay: '0.4s',
      },
    ],
    useMultiply: false,
    cardBg: '#F4D4D6',
    showcaseBg: '#990814',
    showcaseText: '#FFF3E8',
    showcaseMuted: 'rgba(255, 243, 232, 0.86)',
    accentHex: '#C4061C',
    basePricePkr: 1380,
    calories: '142 kcal',
    sugar: '34g',
    caffeine: '80mg',
    badge: 'Energy',
    notes: ['Red berry', 'Citrus kick', 'Bold boost'],
    ingredients: [
      'Carbonated purified water',
      'Sugar & dextrose',
      'Taurine & caffeine',
      'B-vitamins & natural berry flavors',
    ],
  },
  {
    id: 'fizup-zero',
    name: 'Fizup Zero',
    subtitle: 'Zero Sugar Lemon-Lime',
    volumeLabel: '250ml',
    category: 'Zero',
    tagline: 'All the zing. Zero sugar.',
    description:
      'Every crisp bubble and sharp squeeze of lime from Fizup Next with zero sugar and zero calories. Designed to stay light, refreshing, and unapologetically fizzy.',
    image: '/assets/colanext/zero_fizz_bottle.webp',
    bottleImage: '/assets/colanext/zero_fizz_bottle.webp',
    showcaseBgImage: '/assets/colanext/green_bg.webp',
    scrimClass: 'bg-gradient-to-r from-[#18380A]/76 via-[#18380A]/26 to-[#18380A]/70',
    floatingProps: [
      {
        src: '/assets/colanext/lemon_slice.png',
        alt: '',
        className: 'w-20 md:w-32 top-[18%] right-[6%] md:right-[26%] drop-shadow-2xl',
        animClass: 'animate-float-ice-lemon',
        parallaxFactor: 26,
        duration: '7.5s',
        delay: '0.2s',
      },
      {
        src: '/assets/colanext/ice2.png',
        alt: '',
        className: 'w-20 md:w-28 bottom-[16%] left-[4%] md:left-[29%] opacity-90',
        animClass: 'animate-float-up',
        parallaxFactor: -20,
        duration: '8.0s',
        delay: '0.7s',
      },
    ],
    useMultiply: false,
    cardBg: '#ECEEE4',
    showcaseBg: '#2D6B14',
    showcaseText: '#FFF3E8',
    showcaseMuted: 'rgba(255, 243, 232, 0.88)',
    accentHex: '#C49A00',
    basePricePkr: 1200,
    calories: '0 kcal',
    sugar: '0g',
    caffeine: '0mg',
    badge: 'Zero Sugar',
    notes: ['Green lime', 'Cooling fizz', 'Clean zero'],
    ingredients: [
      'Carbonated purified water',
      'Natural lemon-lime flavorings',
      'Citric acid & potassium citrate',
      'Zero-calorie sweetener blend',
    ],
  },
  {
    id: 'variety-trio',
    name: 'Next Trio Pack',
    subtitle: 'Cola, Fizup & Rango Bottles',
    volumeLabel: '1.5L × 3',
    category: 'Bundle',
    tagline: 'Three icons. One chilled crate.',
    description:
      'Stock the whole table with our signature family trio: bold Cola Next, zesty Fizup Next, and sun-ripened Rango Next orange in generous sharing bottles.',
    image: '/assets/aistudio/image_efb3ae4f.png',
    useMultiply: true,
    cardBg: '#FCE8D8',
    showcaseBg: '#D85E00',
    showcaseText: '#FFF3E8',
    showcaseMuted: 'rgba(255, 243, 232, 0.86)',
    accentHex: '#D85E00',
    basePricePkr: 1490,
    calories: 'Varies',
    sugar: 'Classic',
    caffeine: 'Mixed',
    badge: 'Best Value',
    notes: ['Classic Cola', 'Lemon Lime', 'Sweet Orange'],
    ingredients: [
      '1× Cola Next Classic Sharing Bottle',
      '1× Fizup Next Lemon-Lime Bottle',
      '1× Rango Next Tangy Orange Bottle',
      'Sealed fresh for maximum carbonation',
    ],
    defaultPackLabel: '3 bottles',
  },
];

// Showcase features 7 iconic official ColaNext flavors with full-bleed splash backgrounds
export const SHOWCASE_FLAVORS: Product[] = [
  PRODUCTS[0], // Cola Next
  PRODUCTS[1], // Fizup Next
  PRODUCTS[2], // Rango Next
  PRODUCTS[3], // Anaar Next
  PRODUCTS[4], // Lychee Next
  PRODUCTS[5], // Storm Next
  PRODUCTS[6], // Fizup Zero
];

export const INGREDIENTS_LIST = [
  {
    title: 'Purified sparkling water',
    description:
      'Triple-filtered water infused with high-pressure carbonation for a sharper, longer-lasting pop in every sip.',
  },
  {
    title: 'Bold signature extracts',
    description:
      'Authentic cola nut warmth, zesty lemon-lime oils, sun-ripened orange, ruby pomegranate, and floral lychee notes.',
  },
  {
    title: 'Zero-sugar choices',
    description:
      'Fizup Zero delivers bright citrus refreshment with 0g sugar and 0 calories whenever you want a lighter pour.',
  },
  {
    title: 'Sealed for chill',
    description:
      'Packed in airtight aluminum cans and recyclable PET bottles so every crate arrives ready for ice and glasses.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Switched our entire family dinner table to the Next Trio Pack last summer. Cola Next has that punchy fizz over ice that everyone reaches for first.',
    author: 'Hamza Tariq',
    role: 'Home Host',
    city: 'Lahore',
    flavor: 'Cola Next',
  },
  {
    id: 't2',
    quote:
      'Rango Next and Fizup Zero are permanently stocked in our studio fridge. Crisp bite, bold flavor, and genuinely bubbly till the last sip.',
    author: 'Sana Malik',
    role: 'Creative Director',
    city: 'Karachi',
    flavor: 'Rango Next',
  },
  {
    id: 't3',
    quote:
      'We order 24-packs for our café weekend service. Delivery is always chilled, undamaged, and guests ask for Anaar Next and Fizup Next by name.',
    author: 'Bilal Siddiqui',
    role: 'Café Owner',
    city: 'Islamabad',
    flavor: 'Anaar Next',
  },
];

export const FAQS = [
  {
    id: 'f1',
    question: 'How do I contact ColaNext customer service?',
    answer:
      'Reach our team anytime through the "Get in touch" button above or email care@colanext.com. We respond to delivery, crate, and product questions within one business day.',
  },
  {
    id: 'f2',
    question: 'Can I order bulk quantities for a café, office, or event?',
    answer:
      'Yes. Open the "For Teams" inquiry form in the top bar to request custom pallet pricing for weddings, conferences, offices, and hospitality venues.',
  },
  {
    id: 'f3',
    question: 'How does Subscribe & Save work?',
    answer:
      'Toggle Subscribe & Save inside your shopping bag to receive 15% off every recurring pack. You can skip a month, swap flavors, or cancel anytime with no commitment.',
  },
  {
    id: 'f4',
    question: 'Is Fizup Next caffeine-free?',
    answer:
      'Yes. Fizup Next, Fizup Zero, Rango Next, Anaar Next, and Lychee Next are caffeine-free. Classic Cola Next contains 32mg of caffeine and Storm Next contains 80mg.',
  },
  {
    id: 'f5',
    question: 'What is included in the Next Trio Pack?',
    answer:
      'Each Trio Pack bundles our three signature family bottles together: Cola Next Classic, Fizup Next Lemon-Lime, and Rango Next Tangy Orange.',
  },
  {
    id: 'f6',
    question: 'How fast is delivery and do you offer Cash on Delivery?',
    answer:
      'Orders dispatch within 24 hours across major cities. Cash on Delivery is available on every order, and shipping is free when your bag reaches Rs. 2,500 or more.',
  },
];
