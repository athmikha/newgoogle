import { Product, Category, Material, FilterState, NavigationItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Petite Twist Diamond Eternity Ring',
    price: 990,
    category: Category.Rings,
    material: Material.WhiteGold,
    image: 'https://picsum.photos/400/400?random=1',
    rating: 4.8,
    reviews: 124,
    isBestSeller: true
  },
  {
    id: '2',
    name: 'Classic Akoya Cultured Pearl Stud Earrings',
    price: 450,
    category: Category.Earrings,
    material: Material.Gold,
    image: 'https://picsum.photos/400/400?random=2',
    rating: 4.9,
    reviews: 89,
    isNew: true
  },
  {
    id: '3',
    name: 'Diamond Solitaire Pendant (1 ct. tw.)',
    price: 3200,
    category: Category.Necklaces,
    material: Material.Platinum,
    image: 'https://picsum.photos/400/400?random=3',
    rating: 5.0,
    reviews: 42
  },
  {
    id: '4',
    name: 'Infinity Knot Bracelet',
    price: 180,
    category: Category.Bracelets,
    material: Material.Silver,
    image: 'https://picsum.photos/400/400?random=4',
    rating: 4.5,
    reviews: 210
  },
  {
    id: '5',
    name: 'Vintage Oval Sapphire and Diamond Ring',
    price: 2450,
    category: Category.Rings,
    material: Material.RoseGold,
    image: 'https://picsum.photos/400/400?random=5',
    rating: 4.7,
    reviews: 15
  },
  {
    id: '6',
    name: 'French Pavé Diamond Hoop Earrings',
    price: 1500,
    category: Category.Earrings,
    material: Material.WhiteGold,
    image: 'https://picsum.photos/400/400?random=6',
    rating: 4.9,
    reviews: 56
  },
  {
    id: '7',
    name: 'Paperclip Chain Necklace',
    price: 650,
    category: Category.Necklaces,
    material: Material.Gold,
    image: 'https://picsum.photos/400/400?random=7',
    rating: 4.6,
    reviews: 34
  },
  {
    id: '8',
    name: 'Premier Diamond Tennis Bracelet (3 ct. tw.)',
    price: 4500,
    category: Category.Bracelets,
    material: Material.Platinum,
    image: 'https://picsum.photos/400/400?random=8',
    rating: 5.0,
    reviews: 11
  },
  {
    id: '9',
    name: 'Morganite and Diamond Halo Ring',
    price: 1200,
    category: Category.Rings,
    material: Material.RoseGold,
    image: 'https://picsum.photos/400/400?random=9',
    rating: 4.8,
    reviews: 78
  },
  {
    id: '10',
    name: 'Swiss Blue Topaz Cushion Drop Earrings',
    price: 350,
    category: Category.Earrings,
    material: Material.Silver,
    image: 'https://picsum.photos/400/400?random=10',
    rating: 4.4,
    reviews: 22
  },
  {
    id: '11',
    name: 'Diamond Bar Necklace',
    price: 890,
    category: Category.Necklaces,
    material: Material.WhiteGold,
    image: 'https://picsum.photos/400/400?random=11',
    rating: 4.7,
    reviews: 45
  },
  {
    id: '12',
    name: 'Classic Men\'s Gold Band',
    price: 600,
    category: Category.Rings,
    material: Material.Gold,
    image: 'https://picsum.photos/400/400?random=12',
    rating: 4.9,
    reviews: 300,
    isBestSeller: true
  }
];

export const INITIAL_FILTERS: FilterState = {
  categories: [],
  materials: [],
  minPrice: 0,
  maxPrice: 10000
};

export const NAVIGATION_MENU: NavigationItem[] = [
  {
    label: 'Engagement Rings',
    defaultCategory: Category.Rings,
    subCategories: [
      { name: 'Start with a Diamond', filterCategory: Category.Rings },
      { name: 'Start with a Setting', filterCategory: Category.Rings },
      { name: 'Ready to Ship Rings', filterCategory: Category.Rings }
    ]
  },
  {
    label: 'Wedding Rings',
    defaultCategory: Category.Rings,
    subCategories: [
      { name: 'Women\'s Rings', filterCategory: Category.Rings },
      { name: 'Men\'s Rings', filterCategory: Category.Rings },
      { name: 'Diamond Bands', filterCategory: Category.Rings }
    ]
  },
  {
    label: 'Jewelry',
    subCategories: [
      { name: 'Earrings', filterCategory: Category.Earrings },
      { name: 'Necklaces', filterCategory: Category.Necklaces },
      { name: 'Bracelets', filterCategory: Category.Bracelets },
      { name: 'Watches', filterCategory: Category.Watches }
    ]
  },
  {
    label: 'Diamonds',
    subCategories: [
        { name: 'Shop All Diamonds', filterCategory: Category.Rings },
        { name: 'Lab Grown Diamonds', filterCategory: Category.Rings }
    ]
  },
  {
    label: 'Gifts',
    subCategories: [
      { name: 'Gifts for Her', filterCategory: Category.Necklaces },
      { name: 'Anniversary Gifts', filterCategory: Category.Earrings },
      { name: 'Birthstone Jewelry', filterCategory: Category.Rings }
    ]
  }
];
