import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Bang & Olufsen Beoplay H95",
    price: 899.00,
    category: "Audio",
    description: "Moving, moving, moving. Adaptive Active Noise Cancellation adjusts to your surroundings, ensuring you can immerse yourself in music, calls or complete silence while traveling, exploring or relaxing.",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1000",
    rating: { rate: 4.9, count: 45 },
    options: { colors: ['Black', 'Gold', 'Grey'] }
  },
  {
    id: 2,
    title: "Bottega Veneta Intrecciato Weekender",
    price: 3450.00,
    category: "Travel",
    description: "Hand-stitched in Florence using the signature Intrecciato weave. This full-grain leather bag features a dedicated shoe compartment, brass hardware, and a laptop sleeve. It ages beautifully with time.",
    image: "https://images.unsplash.com/photo-1473188588951-e5d7edd7c1e9?auto=format&fit=crop&q=80&w=1000",
    rating: { rate: 4.8, count: 120 },
    options: { colors: ['Cognac', 'Espresso'] }
  },
  {
    id: 3,
    title: "Rolex Submariner Date",
    price: 10250.00,
    category: "Accessories",
    description: "The reference among divers' watches. Oystersteel, unidirectional rotatable bezel, and a black dial with large luminescent hour markers.",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1000",
    rating: { rate: 4.7, count: 85 },
    options: { colors: ['Silver', 'Gold'] }
  },
  {
    id: 4,
    title: "Loro Piana Cashmere Turtle Neck",
    price: 1450.00,
    category: "Fashion",
    description: "Spun from baby cashmere for an incredibly soft hand feel. Temperature regulating and naturally odor resistant, perfect for layering in transition seasons.",
    image: "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?auto=format&fit=crop&q=80&w=1000",
    rating: { rate: 4.6, count: 210 },
    options: { sizes: ['S', 'M', 'L', 'XL'], colors: ['Charcoal', 'Cream'] }
  },
  {
    id: 5,
    title: "Leica M6 Reissue",
    price: 5295.00,
    category: "Photography",
    description: "The icon returns. A rangefinder camera that allows you to focus on the essential. Pure mechanical precision made in Germany.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000",
    rating: { rate: 5.0, count: 12 },
  },
  {
    id: 6,
    title: "Aesop Resurrection Hand Balm",
    price: 35.00,
    category: "Grooming",
    description: "A blend of fragrant botanicals and skin-softening emollients that deliver rich hydration to labor-wearied hands and cuticles.",
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=1000",
    rating: { rate: 4.9, count: 800 },
  },
  {
    id: 7,
    title: "Vitra Eames House Bird",
    price: 245.00,
    category: "Home",
    description: "A classic of mid-century design. This solid alder wood bird fits perfectly on a mantle, bookshelf, or desk, adding a touch of history to your space.",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1000",
    rating: { rate: 4.8, count: 65 },
    options: { colors: ['Black', 'White'] }
  },
  {
    id: 8,
    title: "Saint Laurent SL 28 Sunglasses",
    price: 420.00,
    category: "Accessories",
    description: "Acetate sunglasses with nylon lenses. 100% UVA/UVB protection. Made in Italy with signature engraved temples.",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=1000",
    rating: { rate: 4.5, count: 420 },
    options: { colors: ['Tortoise', 'Black'] }
  },
  {
    id: 9,
    title: "Sonos Era 300",
    price: 449.00,
    category: "Audio",
    description: "With next-level audio that hits from every direction, Era 300 doesn’t just surround you, it puts you inside the music.",
    image: "https://images.unsplash.com/photo-1589440653338-bd0aa6c337a7?auto=format&fit=crop&q=80&w=1000",
    rating: { rate: 4.7, count: 150 },
    options: { colors: ['Black', 'White'] }
  },
  {
    id: 10,
    title: "Visvim Social Sculpture Denim",
    price: 850.00,
    category: "Fashion",
    description: "14oz selvedge denim woven in Okayama on vintage looms. Features custom copper hardware and a boxy, modern fit that breaks in beautifully over time.",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=1000",
    rating: { rate: 4.8, count: 35 },
    options: { sizes: ['M', 'L', 'XL'] }
  }
];