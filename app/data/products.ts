import type {
  Collection,
  Money,
  Product,
  ProductImage,
  ProductVariant,
} from '../types/product';

const USD = 'USD';
const usd = (amount: string): Money => ({ amount, currencyCode: USD });

const image = (
  id: string,
  file: string,
  altText: string,
  width: number,
  height: number,
): ProductImage => ({ id, src: `/images/${file}.webp`, altText, width, height });

const variant = (
  id: string,
  color: string,
  sku: string,
  price: Money,
  imageRef?: ProductImage,
  availableForSale = true,
): ProductVariant => ({
  id,
  title: color,
  sku,
  price,
  compareAtPrice: null,
  availableForSale,
  selectedOptions: [{ name: 'Color', value: color }],
  image: imageRef,
});

const oneImages = [
  image('one-01', 'product-one', 'Minimal urban electric bicycle with a lime frame accent in a dark studio', 1000, 1250),
  image('one-02', 'hero-veltr-one', 'Urban electric bicycle photographed against a dark textured wall', 1920, 1080),
  image('one-03', 'featured-one', 'Frame and front wheel detail of the urban electric bicycle', 1400, 1050),
];

const xImages = [
  image('x-01', 'product-x', 'Performance bicycle silhouette against a twilight sky', 1000, 1250),
  image('x-02', 'performance-motion', 'Performance rider in motion at dusk', 1600, 900),
  image('x-03', 'tech-detail', 'Close detail of a precision drivetrain', 1400, 1050),
];

const cargoImages = [
  image('cargo-01', 'product-cargo', 'Long-tail cargo bicycle with modular bags at sunset', 1000, 1250),
  image('cargo-02', 'lifestyle-field', 'Electric bicycle with a rear cargo rack in an open landscape', 1600, 900),
  image('cargo-03', 'accessory-cargo-deck', 'Rear cargo deck detail', 1000, 1000),
];

/** Single source of truth for the fictional VÉLTR catalogue. */
export const products: Product[] = [
  {
    id: 'product-one',
    handle: 'veltr-one',
    title: 'VÉLTR ONE',
    description:
      'The city, simplified. ONE pairs a clean urban silhouette with integrated lighting and a smart display that stays out of the way. Estimated figures are illustrative demonstration data.',
    productType: 'Urban electric bicycle',
    price: usd('2499.00'),
    compareAtPrice: null,
    images: oneImages,
    variants: [
      variant('one-obsidian', 'Obsidian', 'VEL-ONE-OBS', usd('2499.00'), oneImages[0]),
      variant('one-graphite', 'Graphite', 'VEL-ONE-GRA', usd('2499.00'), oneImages[1]),
      variant('one-warm-white', 'Warm White', 'VEL-ONE-WHT', usd('2599.00')),
    ],
    availableForSale: true,
    options: ['Color'],
    specifications: [
      { label: 'Estimated range', value: 'Up to 80 km*' },
      { label: 'Motor', value: '250 W rear hub' },
      { label: 'Battery', value: '36 V / 10 Ah integrated' },
      { label: 'Charging time', value: 'Approx. 4 h' },
      { label: 'Weight', value: '17.5 kg' },
      { label: 'Frame', value: '6061 aluminum, internal routing' },
    ],
    features: [
      { title: 'Integrated lighting', description: 'Front and rear illumination built into the frame.' },
      { title: 'Smart display', description: 'Minimal readouts, only when you need them.' },
      { title: 'Urban geometry', description: 'Composed, upright and ready for the daily route.' },
      { title: 'Estimated 80 km range', description: 'Concept figure for demonstration purposes.' },
    ],
  },
  {
    id: 'product-x',
    handle: 'veltr-x',
    title: 'VÉLTR X',
    description:
      'Built for the long way around. Advanced suspension and a performance-focused frame make X the most capable machine in the range. Estimated figures are illustrative demonstration data.',
    productType: 'Performance electric bicycle',
    price: usd('3499.00'),
    compareAtPrice: null,
    images: xImages,
    variants: [
      variant('x-obsidian', 'Obsidian', 'VEL-X-OBS', usd('3499.00'), xImages[0]),
      variant('x-lime', 'Electric Lime', 'VEL-X-LIM', usd('3599.00'), xImages[1]),
    ],
    availableForSale: true,
    options: ['Color'],
    specifications: [
      { label: 'Estimated range', value: 'Up to 100 km*' },
      { label: 'Motor', value: '500 W mid-drive' },
      { label: 'Battery', value: '48 V / 14 Ah integrated' },
      { label: 'Suspension', value: 'Front and rear, adjustable' },
      { label: 'Weight', value: '21.2 kg' },
      { label: 'Frame', value: 'Carbon-reinforced aluminum' },
    ],
    features: [
      { title: 'Advanced suspension', description: 'Tuned for fast roads and rough edges alike.' },
      { title: 'Performance design', description: 'A forward-leaning stance built around efficiency.' },
      { title: 'Adaptive assist', description: 'Power delivered in proportion to intent.' },
      { title: 'Estimated 100 km range', description: 'Concept figure for demonstration purposes.' },
    ],
  },
  {
    id: 'product-cargo',
    handle: 'veltr-cargo',
    title: 'VÉLTR CARGO',
    description:
      'Carry more, compromise less. A modular cargo system, smart security and a high-capacity battery concept turn everyday journeys into possibilities. Estimated figures are illustrative demonstration data.',
    productType: 'Electric cargo bicycle',
    price: usd('3199.00'),
    compareAtPrice: null,
    images: cargoImages,
    variants: [
      variant('cargo-obsidian', 'Obsidian', 'VEL-CAR-OBS', usd('3199.00'), cargoImages[0]),
      variant('cargo-warm-white', 'Warm White', 'VEL-CAR-WHT', usd('3299.00')),
    ],
    availableForSale: true,
    options: ['Color'],
    specifications: [
      { label: 'Estimated range', value: 'Up to 90 km*' },
      { label: 'Motor', value: '500 W mid-drive' },
      { label: 'Battery', value: '48 V / 16 Ah high-capacity concept' },
      { label: 'Cargo capacity', value: 'Up to 60 kg modular load' },
      { label: 'Weight', value: '28.4 kg' },
      { label: 'Security', value: 'Integrated smart lock concept' },
    ],
    features: [
      { title: 'Modular cargo system', description: 'A flat platform that adapts to the day.' },
      { title: 'Smart security', description: 'Integrated locking and tracking concept.' },
      { title: 'High-capacity battery', description: 'Designed for long, loaded journeys.' },
      { title: 'Estimated 90 km range', description: 'Concept figure for demonstration purposes.' },
    ],
  },
  {
    id: 'accessory-light',
    handle: 'integrated-light-kit',
    title: 'Integrated Light Kit',
    description: 'A compact front and rear lighting set with a clean, frame-integrated look.',
    productType: 'Accessory',
    price: usd('189.00'),
    compareAtPrice: null,
    images: [
      image('acc-light-01', 'accessory-light', 'Close detail of a compact matte component', 1000, 1000),
      image('acc-light-02', 'tech-detail', 'Technical drivetrain detail in graphite tones', 1400, 1050),
    ],
    variants: [variant('acc-light-obsidian', 'Obsidian', 'VEL-ACC-LGT', usd('189.00'))],
    availableForSale: true,
    options: ['Color'],
    specifications: [
      { label: 'Output', value: '800 lm front / 120 lm rear' },
      { label: 'Mount', value: 'Frame-integrated bracket' },
      { label: 'Power', value: 'Rechargeable USB-C' },
    ],
    features: [{ title: 'See and be seen', description: 'A single, unobtrusive lighting system.' }],
  },
  {
    id: 'accessory-cargo-deck',
    handle: 'modular-cargo-deck',
    title: 'Modular Cargo Deck',
    description: 'The flat deck that turns CARGO into a platform for whatever the day requires.',
    productType: 'Accessory',
    price: usd('329.00'),
    compareAtPrice: null,
    images: [
      image('acc-deck-01', 'accessory-cargo-deck', 'Rear cargo rack and loaded bags at dusk', 1000, 1000),
      image('acc-deck-02', 'product-cargo', 'Cargo bicycle with modular rear platform', 1000, 1250),
    ],
    variants: [variant('acc-deck-obsidian', 'Obsidian', 'VEL-ACC-DECK', usd('329.00'))],
    availableForSale: true,
    options: ['Color'],
    specifications: [
      { label: 'Load', value: 'Up to 25 kg' },
      { label: 'Material', value: 'Anodized aluminum' },
      { label: 'Compatibility', value: 'VÉLTR CARGO platform' },
    ],
    features: [{ title: 'Adaptable by design', description: 'One deck, many ways to carry.' }],
  },
];

export const collections: Collection[] = [
  {
    id: 'collection-all',
    handle: 'all',
    title: 'All products',
    description: 'The complete VÉLTR range, including accessories.',
    productHandles: products.map((product) => product.handle),
  },
  {
    id: 'collection-bikes',
    handle: 'bikes',
    title: 'Electric bicycles',
    description: 'Three flagships. One standard of motion.',
    image: oneImages[1],
    productHandles: ['veltr-one', 'veltr-x', 'veltr-cargo'],
  },
  {
    id: 'collection-accessories',
    handle: 'accessories',
    title: 'Accessories',
    description: 'Considered details for the machines you already ride.',
    image: cargoImages[2],
    productHandles: ['integrated-light-kit', 'modular-cargo-deck'],
  },
];

export const featuredHandles = ['veltr-one', 'veltr-x', 'veltr-cargo'];
