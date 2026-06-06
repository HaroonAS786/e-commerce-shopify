import {colors} from '../theme/theme';

export type ScreenName =
  | 'splash'
  | 'auth'
  | 'home'
  | 'category'
  | 'listing'
  | 'details'
  | 'search'
  | 'cart'
  | 'checkout'
  | 'confirmation'
  | 'orders'
  | 'wishlist'
  | 'profile';

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  description: string;
  price: string;
  compareAt?: string;
  inventory: string;
  accent: string;
  featured: boolean;
  tags: string[];
}

export const categories = ['Fashion', 'Beauty', 'Electronics', 'Home'];

export const products: Product[] = [
  {
    id: 'travel-jacket',
    title: 'Tailored Travel Jacket',
    brand: 'Northline Studio',
    category: 'Fashion',
    description:
      'Structured lightweight jacket with hidden pockets, stretch lining, and weather-ready finish.',
    price: '$148',
    compareAt: '$188',
    inventory: '42 in stock',
    accent: colors.blue,
    featured: true,
    tags: ['Outerwear', 'Travel', 'Featured'],
  },
  {
    id: 'glow-serum',
    title: 'Glow Serum Duo',
    brand: 'Luma Beauty',
    category: 'Beauty',
    description: 'Vitamin C and hydration serum bundle for a polished morning skincare routine.',
    price: '$64',
    compareAt: '$82',
    inventory: '120 in stock',
    accent: colors.rose,
    featured: true,
    tags: ['Skincare', 'Bundle', 'Clean beauty'],
  },
  {
    id: 'earbuds',
    title: 'Studio Noise-Canceling Earbuds',
    brand: 'PulseLab',
    category: 'Electronics',
    description: 'Adaptive noise cancellation, low-latency mode, and all-day case power.',
    price: '$129',
    inventory: '75 in stock',
    accent: colors.green,
    featured: true,
    tags: ['Audio', 'Wireless', 'Tech'],
  },
  {
    id: 'pourover',
    title: 'Ceramic Pour-Over Kit',
    brand: 'Hearth Goods',
    category: 'Home',
    description: 'Ceramic dripper, filters, carafe, and measuring scoop for slow coffee rituals.',
    price: '$56',
    inventory: '58 in stock',
    accent: colors.gold,
    featured: false,
    tags: ['Coffee', 'Kitchen', 'Home'],
  },
  {
    id: 'leather-tote',
    title: 'Everyday Leather Tote',
    brand: 'Northline Studio',
    category: 'Fashion',
    description: 'Soft structured tote with laptop sleeve, zip closure, and full-grain leather.',
    price: '$212',
    inventory: '31 in stock',
    accent: colors.violet,
    featured: false,
    tags: ['Bag', 'Work', 'Leather'],
  },
];

export const featuredProducts = products.filter(product => product.featured);
export const selectedProduct = products[0];

export const orderHistory = [
  {id: 'ORD-2044', title: 'Tailored Travel Jacket', total: '$167.14', status: 'Processing'},
  {id: 'ORD-1998', title: 'Glow Serum Duo', total: '$69.28', status: 'Fulfilled'},
];
