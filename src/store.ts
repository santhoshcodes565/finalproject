import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, AppMode } from './types';

interface CartStore {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  favorites: Product[];
  addToFavorites: (product: Product) => void;
  removeFromFavorites: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      mode: 'shop',
      setMode: (mode) => set({ mode }),
      cart: [],
      favorites: [],
      addToCart: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.cart.find((item) => item.id === product.id);
          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { ...product, quantity }] };
        });
      },
      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== productId),
        }));
      },
      updateQuantity: (productId, quantity) => {
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === productId ? { ...item, quantity: Math.max(0, quantity) } : item
          ).filter(item => item.quantity > 0),
        }));
      },
      clearCart: () => set({ cart: [] }),
      totalItems: () => get().cart.reduce((acc, item) => acc + item.quantity, 0),
      totalPrice: () => get().cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
      isLoggedIn: false,
      login: () => set({ isLoggedIn: true }),
      logout: () => set({ isLoggedIn: false }),
      addToFavorites: (product) => {
        set((state) => {
          if (state.favorites.some((p) => p.id === product.id)) return state;
          return { favorites: [...state.favorites, product] };
        });
      },
      removeFromFavorites: (productId) => {
        set((state) => ({
          favorites: state.favorites.filter((p) => p.id !== productId),
        }));
      },
      isFavorite: (productId) => {
        return get().favorites.some((p) => p.id === productId);
      },
    }),
    {
      name: 'freshcart-storage',
    }
  )
);
