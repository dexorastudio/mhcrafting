export const BRAND = {
  name: 'M&H CRAFTING',
  tagline: 'Handmade Customized Thread Pens',
  message: 'Handmade Customized Thread Pens — Personalized with love. Your Name, Your Style!',
  instagramHandle: '@m_and_h.crafting',
  instagramUrl: 'https://www.instagram.com/m_and_h.crafting/',
  location: 'Karachi, Pakistan',
  footerStatement: 'Every word deserves to be written beautifully.',
} as const;

export type PenColorId = 'black' | 'royal-blue' | 'rose-pink' | 'black-gold';

export interface PenColorOption {
  id: PenColorId;
  label: string;
  barrelBg: string;
  barrelSheen: string;
  threadColor: string;
  bandAccentColor: string;
  capAccentColor: string;
  hasPearlClip: boolean;
  swatchHex: string;
  swatchRingHex: string;
  description: string;
}

export const PEN_COLOR_OPTIONS: PenColorOption[] = [
  {
    id: 'black',
    label: 'Black',
    barrelBg: '#191818',
    barrelSheen: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 45%, rgba(0,0,0,0.4) 100%)',
    threadColor: '#F3EFEA',
    bandAccentColor: '#EDE9E3',
    capAccentColor: '#E5E0D8',
    hasPearlClip: true,
    swatchHex: '#191818',
    swatchRingHex: '#E5E0D8',
    description: 'Deep matte black thread paired with crisp ivory-white lettering.',
  },
  {
    id: 'royal-blue',
    label: 'Royal Blue',
    barrelBg: '#173A94',
    barrelSheen: 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 45%, rgba(6,18,56,0.45) 100%)',
    threadColor: '#DCE8F8',
    bandAccentColor: '#A7C7E7',
    capAccentColor: '#98C4EC',
    hasPearlClip: false,
    swatchHex: '#173A94',
    swatchRingHex: '#A7C7E7',
    description: 'Rich cobalt-blue wrapping accented with luminous silver-white thread.',
  },
  {
    id: 'rose-pink',
    label: 'Rose Pink',
    barrelBg: '#A61C63',
    barrelSheen: 'linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.04) 45%, rgba(75,8,44,0.42) 100%)',
    threadColor: '#FCE6F0',
    bandAccentColor: '#F3B8D1',
    capAccentColor: '#F5C4D8',
    hasPearlClip: false,
    swatchHex: '#A61C63',
    swatchRingHex: '#F3B8D1',
    description: 'Lustrous berry-rose thread finished with soft blush-white detail.',
  },
  {
    id: 'black-gold',
    label: 'Black with Gold Accents',
    barrelBg: '#171515',
    barrelSheen: 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.02) 45%, rgba(0,0,0,0.45) 100%)',
    threadColor: '#DFC088',
    bandAccentColor: '#C9A66B',
    capAccentColor: '#D4B47B',
    hasPearlClip: true,
    swatchHex: '#171515',
    swatchRingHex: '#C9A66B',
    description: 'Signature black thread illuminated by warm champagne-gold bands.',
  },
];

export type ProductFilter = 'all' | 'signature' | 'gift';

export interface ProductItem {
  id: string;
  title: string;
  categoryLabel: string;
  filterGroup: 'signature' | 'gift';
  description: string;
  image: string;
  alt: string;
  recommendedColor: PenColorId;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'classic-black',
    title: 'Classic Black Personalized Pen',
    categoryLabel: 'Signature Edition',
    filterGroup: 'signature',
    description:
      'Timeless deep black thread hand-wrapped with crisp white custom lettering and matching cap bands.',
    image: '/images/products/pen-classic-black.jpg',
    alt: 'Classic black handmade thread pen personalized with the name Taha Khan on white fabric',
    recommendedColor: 'black',
  },
  {
    id: 'royal-blue',
    title: 'Royal Blue Personalized Pen',
    categoryLabel: 'Signature Edition',
    filterGroup: 'signature',
    description:
      'Vibrant royal blue silk-like sheen finished with silver-white name lettering and sky-blue cap accents.',
    image: '/images/products/pen-royal-blue.jpg',
    alt: 'Royal blue handmade thread pen personalized with the name Zehra on light fabric',
    recommendedColor: 'royal-blue',
  },
  {
    id: 'rose-pink',
    title: 'Rose Pink Personalized Pen',
    categoryLabel: 'Signature Edition',
    filterGroup: 'signature',
    description:
      'Rich rose-berry thread crafted with delicate pale blush bands for a graceful, personal statement.',
    image: '/images/products/pen-rose-pink.jpg',
    alt: 'Rose pink handmade thread pen personalized with the name Usman on cream marble',
    recommendedColor: 'rose-pink',
  },
  {
    id: 'premium-gold-accent',
    title: 'Premium Gold-Accent Personalized Pen',
    categoryLabel: 'Artisan Gold Series',
    filterGroup: 'signature',
    description:
      'Charcoal black thread elevated with warm champagne-gold lettering, striped bands, and pearl clip trim.',
    image: '/images/products/pen-gold-accent.jpg',
    alt: 'Black and champagne gold handmade thread pen personalized with the name Kinza',
    recommendedColor: 'black-gold',
  },
  {
    id: 'customized-name-gift',
    title: 'Customized Name Gift Pen',
    categoryLabel: 'Made to Order',
    filterGroup: 'gift',
    description:
      'Personalized with your chosen name and favorite shade so everyday notes carry a thoughtful memory.',
    image: '/images/products/pen-collection-uncapped.jpg',
    alt: 'Four uncapped personalized thread pens in black gold, royal blue, and rose pink on marble',
    recommendedColor: 'black-gold',
  },
  {
    id: 'personalized-gift-set',
    title: 'Personalized Gift Pen Set',
    categoryLabel: 'Gift Presentation',
    filterGroup: 'gift',
    description:
      'Presented in a keepsake gift box, thoughtfully prepared for birthdays, milestones, and cherished friendships.',
    image: '/images/products/pen-gift-box.jpg',
    alt: 'Black and gold personalized thread pen reading Mansoor nestled inside a presentation gift box',
    recommendedColor: 'black-gold',
  },
];

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  tag: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    image: '/images/products/pen-classic-black.jpg',
    alt: 'Black and white personalized thread pen reading Taha Khan',
    caption: 'Classic Black & Ivory Thread',
    tag: 'Custom Name',
  },
  {
    id: 'gal-2',
    image: '/images/products/pen-royal-blue.jpg',
    alt: 'Royal blue personalized thread pen reading Zehra',
    caption: 'Royal Blue Signature Wrap',
    tag: 'Signature',
  },
  {
    id: 'gal-3',
    image: '/images/products/pen-rose-pink.jpg',
    alt: 'Rose pink personalized thread pen reading Usman',
    caption: 'Rose Pink & Blush Accents',
    tag: 'Favorite Shade',
  },
  {
    id: 'gal-4',
    image: '/images/products/pen-gift-box.jpg',
    alt: 'Gold accent personalized thread pen in gift presentation box',
    caption: 'Keepsake Gift Box Edition',
    tag: 'Gift Ready',
  },
  {
    id: 'gal-5',
    image: '/images/products/pen-collection-capped.jpg',
    alt: 'Collection of four capped personalized thread pens by M&H Crafting',
    caption: 'Personalized Name Ensemble',
    tag: 'Handmade',
  },
];
