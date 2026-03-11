import React from 'react';
import { Star, Plus, Check, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCartStore } from '../store';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

const DAIRY_CORRECT_IMAGES: Record<string, string> = {
  // Milk
  'milk': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop',
  'taaza': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop',
  'toned milk': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop',
  // Curd
  'dahi': 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop',
  'curd': 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop',
  'masti': 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop',
  // Greek Yogurt
  'greek yogurt': 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop',
  'epigamia': 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop',
  // Paneer
  'paneer': 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=400&fit=crop',
  // Butter
  'butter': 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=400&fit=crop',
  // Ghee
  'ghee': 'https://images.unsplash.com/photo-1631453823932-8fb8d2a8ac2e?w=400&h=400&fit=crop',
  'desi ghee': 'https://images.unsplash.com/photo-1631453823932-8fb8d2a8ac2e?w=400&h=400&fit=crop',
  // Cheese
  'cheese slices': 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=400&fit=crop',
  'mozzarella': 'https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=400&h=400&fit=crop',
  'cheddar': 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400&h=400&fit=crop',
  // Cream
  'fresh cream': 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400&h=400&fit=crop',
  'whipping cream': 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400&h=400&fit=crop',
  // Eggs
  'white eggs': 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&h=400&fit=crop',
  'brown eggs': 'https://images.unsplash.com/photo-1569288063643-5d29ad64df09?w=400&h=400&fit=crop',
  'country eggs': 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&h=400&fit=crop',
  'desi': 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&h=400&fit=crop',
  // South Indian
  'filter coffee': 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
  'badam milk': 'https://images.unsplash.com/photo-1543362906-acfc16c67564?w=400&h=400&fit=crop',
  'chocolate milk': 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&h=400&fit=crop',
  'kool koko': 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&h=400&fit=crop',
  'lassi': 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop',
  'buttermilk': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop',
  'moru': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop',
  // Chocolates
  'dark chocolate': 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop',
  'milk chocolate': 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop',
  'dairy milk': 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400&h=400&fit=crop',
  'kitkat': 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop',
  'munch': 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=400&fit=crop',
  // Health drinks
  'bournvita': 'https://images.unsplash.com/photo-1518791841217-8f162f1912da?w=400&h=400&fit=crop',
  'horlicks': 'https://images.unsplash.com/photo-1518791841217-8f162f1912da?w=400&h=400&fit=crop',
  'boost': 'https://images.unsplash.com/photo-1518791841217-8f162f1912da?w=400&h=400&fit=crop',
  // Sweets
  'khoya': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
  'mawa': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
  'mithai mate': 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop',
  'peda': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=400&fit=crop',
  'protein buttermilk': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop',
}

const getCorrectImage = (product: any): string => {
  if (product.category !== 'Dairy') {
    return product.image
  }

  const nameLower = product.name.toLowerCase()

  for (const [keyword, correctImage] of Object.entries(DAIRY_CORRECT_IMAGES)) {
    if (nameLower.includes(keyword)) {
      return correctImage
    }
  }

  return product.image
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, viewMode = 'grid' }) => {
  const { addToCart, addToFavorites, removeFromFavorites, isFavorite } = useCartStore();
  const [added, setAdded] = React.useState(false);



  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite(product.id)) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product);
    }
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="group bg-white rounded-2xl overflow-hidden soft-shadow border border-transparent hover:border-brand-accent/20 transition-all duration-300 flex items-center p-4 gap-6"
      >
        <Link to={`/product/${product.id}`} className="block relative w-32 h-32 flex-shrink-0 overflow-hidden rounded-xl">
          <img
            src={getCorrectImage(product)}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null
              const fallback = getCorrectImage({
                ...product,
                image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop'
              })
              e.currentTarget.src = fallback
            }}
            className="w-full h-full object-cover"
          />
          {product.freshBadge && (
            <div className="absolute top-2 left-2 bg-brand-primary text-white text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider z-10">
              Fresh
            </div>
          )}
          <button
            onClick={toggleFavorite}
            className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 shadow-sm ${isFavorite(product.id) ? 'bg-brand-coral text-white' : 'bg-white/80 backdrop-blur-sm text-brand-primary hover:text-brand-coral'
              }`}
          >
            <Heart size={14} className={isFavorite(product.id) ? 'fill-current' : ''} />
          </button>
        </Link>

        <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-3 mb-1">
              <span className="text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest">{product.category}</span>
              <div className="flex items-center space-x-1">
                <Star size={10} className="fill-brand-accent text-brand-accent" />
                <span className="text-[10px] font-bold">{product.rating}</span>
              </div>
            </div>
            <Link to={`/product/${product.id}`}>
              <h3 className="font-serif text-lg font-bold mb-1 group-hover:text-brand-accent transition-colors truncate">{product.name}</h3>
            </Link>
            <p className="text-xs text-brand-primary/60">{product.weight}</p>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex flex-col items-end">
              <span className="text-xl font-bold text-brand-primary">₹{product.price}</span>
              {product.originalPrice && (
                <span className="text-xs text-brand-primary/40 line-through">₹{product.originalPrice}</span>
              )}
            </div>

            <div className="relative">
              <motion.button
                onClick={handleAdd}
                whileTap={{ scale: 0.9 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${added ? 'bg-brand-primary text-white' : 'bg-brand-bg text-brand-primary hover:bg-brand-primary hover:text-white'
                  }`}
              >
                {added ? <Check size={20} /> : <Plus size={20} />}
              </motion.button>

              {added && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: -45, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[10px] font-bold px-2 py-1 rounded-md whitespace-nowrap shadow-lg"
                >
                  Added!
                  <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-brand-primary rotate-45" />
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true }}
      className="group bg-white rounded-xl overflow-hidden soft-shadow border border-transparent hover:border-brand-accent/20 transition-all duration-300"
    >
      <Link to={`/product/${product.id}`} className="block relative w-full h-48 bg-[#F0EDE8] overflow-hidden rounded-t-2xl">
        <img
          src={getCorrectImage(product)}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null
            // Use name-based fallback on error
            const fallback = getCorrectImage({
              ...product,
              image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop'
            })
            e.currentTarget.src = fallback
          }}
          className="w-full h-48 object-cover rounded-t-2xl transition-transform duration-300 hover:scale-105"
        />
        {product.freshBadge && (
          <div className="absolute top-3 left-3 bg-brand-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider z-10">
            Fresh
          </div>
        )}
        {product.discount && (
          <div className="absolute top-3 right-3 bg-brand-coral text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider z-10">
            -{product.discount}%
          </div>
        )}
        <button
          onClick={toggleFavorite}
          className={`absolute ${product.discount ? 'top-12' : 'top-3'} right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 shadow-sm ${isFavorite(product.id) ? 'bg-brand-coral text-white' : 'bg-white/80 backdrop-blur-sm text-brand-primary hover:text-brand-coral'
            }`}
        >
          <Heart size={14} className={isFavorite(product.id) ? 'fill-current' : ''} />
        </button>
      </Link>

      <div className="p-3">
        <div className="flex justify-between items-start mb-1">
          <span className="text-[8px] font-bold text-brand-primary/40 uppercase tracking-widest">{product.category}</span>
          <div className="flex items-center space-x-1">
            <Star size={10} className="fill-brand-accent text-brand-accent" />
            <span className="text-[10px] font-bold">{product.rating}</span>
          </div>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-sm font-bold mb-0.5 group-hover:text-brand-accent transition-colors line-clamp-1">{product.name}</h3>
        </Link>

        {product.brand && (
          <p className="text-xs text-[#E8A027] font-medium mt-0.5">
            {product.brand}
          </p>
        )}

        <p className="text-[10px] text-brand-primary/60 mb-2">{product.weight}</p>

        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-base font-bold text-brand-primary">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-[10px] text-brand-primary/40 line-through">₹{product.originalPrice}</span>
            )}
          </div>

          <div className="relative">
            <motion.button
              onClick={handleAdd}
              whileTap={{ scale: 0.9 }}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${added ? 'bg-brand-primary text-white' : 'bg-brand-bg text-brand-primary hover:bg-brand-primary hover:text-white'
                }`}
            >
              {added ? <Check size={14} /> : <Plus size={14} />}
            </motion.button>

            {added && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: -45, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[10px] font-bold px-2 py-1 rounded-md whitespace-nowrap shadow-lg"
              >
                Added!
                <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-brand-primary rotate-45" />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div >
  );
};
