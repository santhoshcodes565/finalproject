import React from 'react';
import { Heart, ShoppingBag, Trash2, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store';

export const Favorites = () => {
  const { favorites, removeFromFavorites, addToCart } = useCartStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-3 bg-white rounded-2xl soft-shadow text-brand-primary hover:text-brand-accent transition-all">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-4xl font-serif font-bold text-brand-primary">My Favorites</h1>
        </div>
        <p className="text-brand-primary/40 font-bold text-xs uppercase tracking-widest">{favorites.length} Items Saved</p>
      </div>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {favorites.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                className="group bg-white rounded-[2.5rem] p-6 soft-shadow hover:shadow-2xl transition-all border-2 border-transparent hover:border-brand-accent/20"
              >
                <div className="relative aspect-square mb-6 overflow-hidden rounded-[2rem]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.onerror = null;
                      target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
                    }}
                  />
                  <button
                    onClick={() => removeFromFavorites(product.id)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-brand-coral hover:bg-brand-coral hover:text-white transition-all shadow-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="space-y-2 mb-6">
                  <p className="text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest">{product.category}</p>
                  <h3 className="text-lg font-bold text-brand-primary leading-tight">{product.name}</h3>
                  <p className="text-2xl font-bold text-brand-primary">₹{product.price}</p>
                </div>

                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-accent hover:text-brand-primary transition-all shadow-lg shadow-brand-primary/10"
                >
                  <ShoppingBag size={18} />
                  <span>Add to Cart</span>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-24 h-24 bg-brand-bg rounded-[2.5rem] flex items-center justify-center text-brand-primary/20 mb-8">
            <Heart size={48} />
          </div>
          <h2 className="text-3xl font-serif font-bold text-brand-primary mb-4">No favorites yet</h2>
          <p className="text-brand-primary/40 max-w-sm mb-10">Start exploring our fresh collection and save items you love for later!</p>
          <Link to="/shop" className="px-10 py-4 bg-brand-primary text-white rounded-full font-bold hover:bg-brand-accent hover:text-brand-primary transition-all shadow-xl shadow-brand-primary/20">
            Explore Shop
          </Link>
        </div>
      )}
    </div>
  );
};
