export enum Category {
  Rings = 'Rings',
  Earrings = 'Earrings',
  Necklaces = 'Necklaces',
  Bracelets = 'Bracelets',
  Watches = 'Watches'
}

export enum Material {
  Gold = 'Gold',
  WhiteGold = 'White Gold',
  RoseGold = 'Rose Gold',
  Platinum = 'Platinum',
  Silver = 'Silver'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  material: Material;
  image: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface FilterState {
  categories: Category[];
  materials: Material[];
  minPrice: number;
  maxPrice: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface SubCategoryItem {
  name: string;
  filterCategory?: Category;
}

export interface NavigationItem {
  label: string;
  defaultCategory?: Category;
  subCategories: SubCategoryItem[];
}
