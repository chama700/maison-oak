/**
 * MAISON OAK — content & imagery
 *
 * Photography is sourced from Pexels (free for commercial use under the Pexels
 * License). Every ID below was fetched and visually reviewed. Products, prices,
 * testimonials and company details are fictional portfolio-demonstration content.
 */

export const px = (id: number, width: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`

/** Replace these placeholders with real business details. */
export const siteConfig = {
  name: 'Maison Oak',
  tagline: 'Designed for Living. Crafted to Last.',
  email: 'hello@maisonoak.example',
  phone: '+00 000 000 000',
  whatsappNumber: '00000000000', // international format, digits only
  whatsappMessage: 'Hello Maison Oak, I would like to discuss a custom piece.',
  address: 'Atelier & Showroom · 00 Rue de l’Atelier · City, Country',
  hours: 'Tuesday – Saturday · 10:00 – 18:00',
  instagram: 'https://instagram.com/',
  pinterest: 'https://pinterest.com/',
}

export const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappMessage,
)}`

/* ------------------------------------------------------------------ */
/* Hero & intro                                                        */
/* ------------------------------------------------------------------ */

export const heroImage = {
  id: 29383010,
  alt: 'Sunlit living room with ivory sofa, two bouclé accent chairs and a plaster wall softened by sheer curtains',
}

export const introImage = {
  id: 33123409,
  alt: 'Cream bouclé sofas around a travertine coffee table in soft natural light',
}

/* ------------------------------------------------------------------ */
/* Collections                                                         */
/* ------------------------------------------------------------------ */

export type Collection = {
  number: string
  slug: string
  title: string
  description: string
  image: number
  alt: string
  position: string
}

export const collections: Collection[] = [
  {
    number: '01',
    slug: 'living',
    title: 'Living Room',
    description: 'Sofas, lounge chairs, coffee tables and side tables.',
    image: 6908500,
    alt: 'Cream curved sofa and round oak table before a travertine stone wall',
    position: '50% 82%',
  },
  {
    number: '02',
    slug: 'bedroom',
    title: 'Bedroom',
    description: 'Beds, nightstands, wardrobes and bedroom essentials.',
    image: 6636262,
    alt: 'Upholstered bed with a soft beige headboard and matching nightstand',
    position: '50% 50%',
  },
  {
    number: '03',
    slug: 'dining',
    title: 'Dining Room',
    description: 'Dining tables, chairs and contemporary sideboards.',
    image: 6021777,
    alt: 'Light timber dining table with a bench in a bright Scandinavian kitchen',
    position: '50% 55%',
  },
  {
    number: '04',
    slug: 'office',
    title: 'Home Office',
    description: 'Desks, shelving and functional workspace furniture.',
    image: 37365487,
    alt: 'Solid wood desk with a pleated lamp in a sunlit, warm-toned study',
    position: '50% 60%',
  },
]

/* ------------------------------------------------------------------ */
/* Materials                                                           */
/* ------------------------------------------------------------------ */

export type MaterialKey = 'oak' | 'walnut' | 'ash' | 'travertine'

export type MaterialOption = {
  key: MaterialKey
  name: string
  color: string
  vein: string
  image: number
  position: string
  note: string
}

export const materialOptions: MaterialOption[] = [
  {
    key: 'oak',
    name: 'Natural Oak',
    color: '#C3A57E',
    vein: '#A98A63',
    image: 129733,
    position: '30% 40%',
    note: 'Open grain, warm honey tone. Hand-oiled to keep its natural character.',
  },
  {
    key: 'walnut',
    name: 'American Walnut',
    color: '#6F5645',
    vein: '#52402F',
    image: 28101611,
    position: '50% 40%',
    note: 'Deep chocolate heartwood with fine, flowing figure.',
  },
  {
    key: 'ash',
    name: 'Ash Wood',
    color: '#D8C7AB',
    vein: '#BBA783',
    image: 82256,
    position: '50% 50%',
    note: 'Pale, straight grain with a quiet Scandinavian calm.',
  },
  {
    key: 'travertine',
    name: 'Travertine',
    color: '#DACBB3',
    vein: '#C2AE91',
    image: 4705833,
    position: '50% 45%',
    note: 'Honed Italian stone, each slab with its own soft veining.',
  },
]

export type FabricKey = 'boucle' | 'linen' | 'taupe' | 'cream'

export type FabricOption = {
  key: FabricKey
  name: string
  color: string
  texture: 'boucle' | 'linen' | 'plain'
}

export const fabricOptions: FabricOption[] = [
  { key: 'boucle', name: 'Ivory Bouclé', color: '#EEE7D9', texture: 'boucle' },
  { key: 'linen', name: 'Beige Linen', color: '#D5C6AD', texture: 'linen' },
  { key: 'taupe', name: 'Warm Taupe', color: '#A28F7C', texture: 'plain' },
  { key: 'cream', name: 'Soft Cream', color: '#F2EBDC', texture: 'plain' },
]

/* ------------------------------------------------------------------ */
/* Featured products                                                   */
/* ------------------------------------------------------------------ */

export type Swatch = { name: string; color: string }

export type Product = {
  id: string
  name: string
  category: string
  price: number
  material: string
  description: string
  dimensions: string
  image: number
  alt: string
  position: string
  /** Optional tighter framing for the card image. */
  crop?: { scale: number; origin: string }
  /** Detail view = a true close crop of the same photograph. */
  detail: { origin: string; scale: number }
  materialImage: number
  materialLabel: string
  swatches: Swatch[]
}

export const formatPrice = (value: number) => `€${value.toLocaleString('en-US')}`

export const products: Product[] = [
  {
    id: 'oslo-lounge-chair',
    name: 'Oslo Lounge Chair',
    category: 'Living Room',
    price: 890,
    material: 'Hand-stitched leather · Solid oak frame',
    description:
      'A low, generous lounge chair with a sling seat that softens with every year of use. Joined without screws, finished by hand.',
    dimensions: 'W 68 × D 74 × H 78 cm',
    image: 27522843,
    alt: 'Tan leather sling lounge chair with a slim timber frame against a limewash wall',
    position: '50% 55%',
    detail: { origin: '50% 62%', scale: 2.1 },
    materialImage: 129733,
    materialLabel: 'Natural oak',
    swatches: [
      { name: 'Cognac Leather', color: '#B8845F' },
      { name: 'Warm Taupe', color: '#A28F7C' },
      { name: 'Natural Oak', color: '#C3A57E' },
    ],
  },
  {
    id: 'arco-dining-table',
    name: 'Arco Dining Table',
    category: 'Dining Room',
    price: 1450,
    material: 'Solid oak · Tapered legs',
    description:
      'A solid-oak table with softly tapered legs and a hand-planed top. Seats six comfortably and extends to ten by commission.',
    dimensions: 'W 180 × D 90 × H 75 cm',
    image: 11112739,
    alt: 'Solid wood dining table with slim angled legs photographed on a pale backdrop',
    position: '50% 55%',
    detail: { origin: '70% 40%', scale: 2.3 },
    materialImage: 28101611,
    materialLabel: 'American walnut',
    swatches: [
      { name: 'American Walnut', color: '#6F5645' },
      { name: 'Natural Oak', color: '#C3A57E' },
      { name: 'Ash Wood', color: '#D8C7AB' },
    ],
  },
  {
    id: 'forma-modular-sofa',
    name: 'Forma Modular Sofa',
    category: 'Living Room',
    price: 2900,
    material: 'Kiln-dried hardwood · Beige linen',
    description:
      'Deep, modular seating that rearranges as your home does. Feather-wrapped cushions over a kiln-dried hardwood frame.',
    dimensions: 'W 290 × D 170 × H 82 cm',
    image: 7160605,
    alt: 'Cream modular corner sofa with a chaise on a soft ivory rug beside sheer curtains',
    position: '48% 62%',
    crop: { scale: 1.14, origin: '50% 95%' },
    detail: { origin: '55% 70%', scale: 2.0 },
    materialImage: 4862910,
    materialLabel: 'Beige linen',
    swatches: [
      { name: 'Beige Linen', color: '#D5C6AD' },
      { name: 'Soft Cream', color: '#F2EBDC' },
      { name: 'Warm Taupe', color: '#A28F7C' },
    ],
  },
  {
    id: 'noma-coffee-table',
    name: 'Noma Coffee Table',
    category: 'Living Room',
    price: 620,
    material: 'Travertine · Solid ash',
    description:
      'A sculptural, softly rounded coffee table. The honed travertine top is cut from a single slab, so no two are identical.',
    dimensions: 'Ø 90 × H 36 cm',
    image: 6070190,
    alt: 'Rounded white coffee table with a sculptural vase in front of a taupe sofa',
    position: '50% 62%',
    detail: { origin: '52% 74%', scale: 2.2 },
    materialImage: 4705833,
    materialLabel: 'Travertine',
    swatches: [
      { name: 'Travertine', color: '#DACBB3' },
      { name: 'Ash Wood', color: '#D8C7AB' },
      { name: 'Warm Brown', color: '#95816D' },
    ],
  },
  {
    id: 'luma-sideboard',
    name: 'Luma Sideboard',
    category: 'Dining Room',
    price: 1180,
    material: 'Oiled walnut · Sliding doors',
    description:
      'Quiet storage with sliding doors on soft-close runners and a hand-oiled walnut finish. Beautiful in a dining room or hallway.',
    dimensions: 'W 150 × D 42 × H 70 cm',
    image: 6963787,
    alt: 'Walnut sideboard with sliding doors beside a wishbone chair and a stem in a vase',
    position: '50% 58%',
    detail: { origin: '40% 66%', scale: 2.0 },
    materialImage: 28101611,
    materialLabel: 'American walnut',
    swatches: [
      { name: 'American Walnut', color: '#6F5645' },
      { name: 'Natural Oak', color: '#C3A57E' },
      { name: 'Soft Cream', color: '#F2EBDC' },
    ],
  },
  {
    id: 'haven-bed-frame',
    name: 'Haven Bed Frame',
    category: 'Bedroom',
    price: 1750,
    material: 'Solid ash · Linen upholstery',
    description:
      'A low, upholstered platform bed with a softly padded headboard, made in the exact size of your mattress.',
    dimensions: 'W 180 × L 215 × H 95 cm',
    image: 4177628,
    alt: 'Upholstered beige bed frame with a padded headboard dressed in crisp white linen',
    position: '50% 55%',
    detail: { origin: '60% 50%', scale: 2.0 },
    materialImage: 4862910,
    materialLabel: 'Beige linen',
    swatches: [
      { name: 'Soft Cream', color: '#F2EBDC' },
      { name: 'Beige Linen', color: '#D5C6AD' },
      { name: 'Ash Wood', color: '#D8C7AB' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Craftsmanship                                                       */
/* ------------------------------------------------------------------ */

export const craftImages = {
  oak: { id: 129733, alt: 'Close-up of natural oak grain with a honey-coloured knot' },
  walnut: { id: 28101611, alt: 'Dark, richly grained walnut-toned timber boards' },
  boucle: { id: 6843269, alt: 'Close-up of looped ivory bouclé knit fabric' },
  linen: { id: 4862910, alt: 'Soft folds of beige linen fabric' },
  stone: { id: 4705833, alt: 'Honed travertine surface with soft cream veining' },
  hands: { id: 5974248, alt: 'Craftsman planing timber by hand, with fresh shavings on the bench' },
  hands2: { id: 5974396, alt: 'Hands marking a timber joint with a pencil and square' },
}

/* ------------------------------------------------------------------ */
/* Visualizer scenes                                                   */
/* ------------------------------------------------------------------ */

export type Scene = {
  key: string
  label: string
  piece: string
  image: number
  alt: string
  position: string
  detail: { origin: string; scale: number }
}

export const scenes: Scene[] = [
  {
    key: 'sofa',
    label: 'Sofa',
    piece: 'Walnut-Frame Sofa',
    image: 39134603,
    alt: 'Linen sofa with a solid walnut frame beside a low walnut coffee table',
    position: '40% 62%',
    detail: { origin: '30% 62%', scale: 2.1 },
  },
  {
    key: 'armchair',
    label: 'Armchair',
    piece: 'Salon Armchair',
    image: 29508373,
    alt: 'Cream armchair with a blush cushion on a soft ivory rug',
    position: '42% 55%',
    detail: { origin: '40% 52%', scale: 2.0 },
  },
  {
    key: 'dining',
    label: 'Dining',
    piece: 'Dining Set',
    image: 3316918,
    alt: 'Dining table with cream chairs under warm timber slat panelling',
    position: '45% 60%',
    detail: { origin: '40% 66%', scale: 2.0 },
  },
  {
    key: 'bed',
    label: 'Bed',
    piece: 'Platform Bed',
    image: 31728406,
    alt: 'Bed dressed in white linen beside warm timber slat panelling',
    position: '62% 55%',
    detail: { origin: '78% 62%', scale: 2.0 },
  },
]

/* ------------------------------------------------------------------ */
/* Inspiration gallery                                                 */
/* ------------------------------------------------------------------ */

export type InspirationCategory = 'Living' | 'Bedroom' | 'Dining & Details'

export type Inspiration = {
  id: number
  alt: string
  title: string
  category: InspirationCategory
  ratio: string
  position: string
}

export const inspirationCategories: ('All' | InspirationCategory)[] = [
  'All',
  'Living',
  'Bedroom',
  'Dining & Details',
]

export const inspiration: Inspiration[] = [
  {
    id: 28991200,
    alt: 'Curved ivory sofa with organic coffee tables beside a tall plant',
    title: 'Soft, sculpted seating',
    category: 'Living',
    ratio: 'aspect-[2/3]',
    position: '50% 55%',
  },
  {
    id: 18688394,
    alt: 'Moulded timber chair beside a pale cube and a sculptural branch in a vase',
    title: 'Quiet corners',
    category: 'Dining & Details',
    ratio: 'aspect-[4/5]',
    position: '50% 50%',
  },
  {
    id: 12277956,
    alt: 'Modern bedroom with timber slat headboard, arched mirror and soft grey bedding',
    title: 'Scandinavian calm',
    category: 'Bedroom',
    ratio: 'aspect-[4/3]',
    position: '55% 50%',
  },
  {
    id: 5825576,
    alt: 'Oatmeal sofa beside a rustic timber side table with dried flowers',
    title: 'Natural textures',
    category: 'Living',
    ratio: 'aspect-[3/4]',
    position: '50% 55%',
  },
  {
    id: 25685899,
    alt: 'Beige wall with soft window shadows and a sheer curtain',
    title: 'Light as décor',
    category: 'Dining & Details',
    ratio: 'aspect-[3/4]',
    position: '50% 50%',
  },
  {
    id: 9565729,
    alt: 'Bed with a rattan headboard, linen bedding and a shelf of plants',
    title: 'Organic bedroom',
    category: 'Bedroom',
    ratio: 'aspect-[4/5]',
    position: '50% 40%',
  },
  {
    id: 8987432,
    alt: 'Cream curved chaise longue photographed against a pale wall in sunlight',
    title: 'Light-filled living',
    category: 'Living',
    ratio: 'aspect-[2/3]',
    position: '50% 60%',
  },
  {
    id: 12486411,
    alt: 'Stoneware vase with dried grasses on rumpled linen',
    title: 'Still life',
    category: 'Dining & Details',
    ratio: 'aspect-[2/3]',
    position: '50% 55%',
  },
  {
    id: 19836807,
    alt: 'Crisp white bed beside a simple timber nightstand with a brass lamp',
    title: 'Restful mornings',
    category: 'Bedroom',
    ratio: 'aspect-[3/4]',
    position: '40% 50%',
  },
  {
    id: 7303151,
    alt: 'Timber sideboard with a wishbone chair and a stem in a glass vase',
    title: 'Crafted for the hallway',
    category: 'Dining & Details',
    ratio: 'aspect-[3/2]',
    position: '55% 60%',
  },
  {
    id: 12859529,
    alt: 'Terracotta and stone vases with dried stems on a pale surface',
    title: 'Handmade accents',
    category: 'Dining & Details',
    ratio: 'aspect-[4/5]',
    position: '50% 55%',
  },
]

/* ------------------------------------------------------------------ */
/* Story, testimonials                                                 */
/* ------------------------------------------------------------------ */

export const storyImage = {
  id: 18470969,
  alt: 'Calm, light-filled living room with a cream sectional sofa on a soft rug and sheer curtains',
}

export const testimonials = [
  {
    quote:
      'The Forma sofa transformed our living room. The linen is beautiful, and the proportions feel considered in a way I rarely find.',
    name: 'Elena M.',
    role: 'Interior architect',
    place: 'Sample testimonial',
  },
  {
    quote:
      'Our walnut dining table arrived exactly as we imagined it. The finish is warm and quiet, and the team was a pleasure to work with.',
    name: 'Jonas & Clara H.',
    role: 'Homeowners',
    place: 'Sample testimonial',
  },
  {
    quote:
      'We furnished an entire boutique hotel with Maison Oak. Consistent, honest craftsmanship, delivered on time and beautifully packed.',
    name: 'Sofia R.',
    role: 'Hospitality designer',
    place: 'Sample testimonial',
  },
]
