
export interface Product {
  id: string;
  name: string;
  brand?: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  weight: string;
  description: string;
  freshBadge?: boolean;
  discount?: number;
  stock?: number;
  badge?: string;
  badgeColor?: string;
  isFeatured?: boolean;
  tags?: string[];
  numReviews?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export type AppMode = 'shop' | 'ai';

export interface DishIngredient {
  name: string;
  quantity: string;
  productId?: string; // Links to our product catalog if match found
}

export interface Dish {
  name: string;
  ingredients: DishIngredient[];
  servings: number;
  totalPrice: number;
}
