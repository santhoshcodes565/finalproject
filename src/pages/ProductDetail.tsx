import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Share2, ChevronRight, Minus, Plus, ShieldCheck, Truck, RotateCcw, Check } from 'lucide-react';
import { PRODUCTS } from '../data';
import { useCartStore } from '../store';
import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  const { addToCart, favorites, addToFavorites, removeFromFavorites, isFavorite } = useCartStore();
  const [quantity, setQuantity] = React.useState(1);
  const [activeTab, setActiveTab] = React.useState('description');

  const [added, setAdded] = React.useState(false);

  if (!product) return <div>Product not found</div>;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const toggleFavorite = () => {
    if (isFavorite(product.id)) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product);
    }
  };

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-xs font-bold text-brand-primary/40 uppercase tracking-widest mb-12">
        <Link to="/" className="hover:text-brand-accent">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-brand-accent">Shop</Link>
        <ChevronRight size={12} />
        <Link to={`/shop?cat=${product.category}`} className="hover:text-brand-accent">{product.category}</Link>
        <ChevronRight size={12} />
        <span className="text-brand-primary">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Gallery */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square bg-white rounded-[2.5rem] overflow-hidden soft-shadow"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const target = e.currentTarget;
                target.onerror = null;
                target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
              }}
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-white rounded-2xl overflow-hidden soft-shadow cursor-pointer hover:border-brand-accent border-2 border-transparent transition-all">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover opacity-60 hover:opacity-100"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="inline-block bg-brand-bg text-brand-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
                {product.category}
              </span>
              <h1 className="text-4xl lg:text-5xl font-serif font-bold text-brand-primary mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className={s <= Math.floor(product.rating) ? "fill-brand-accent text-brand-accent" : "text-brand-primary/20"} />
                  ))}
                  <span className="text-sm font-bold ml-2">{product.rating}</span>
                </div>
                <span className="text-brand-primary/20">|</span>
                <span className="text-sm font-medium text-brand-primary/60">{product.reviews} Reviews</span>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={toggleFavorite}
                className={`p-3 rounded-full soft-shadow transition-all ${isFavorite(product.id)
                  ? 'bg-brand-coral text-white'
                  : 'bg-white text-brand-primary hover:text-brand-coral'
                  }`}
              >
                <Heart size={20} className={isFavorite(product.id) ? 'fill-current' : ''} />
              </button>
              <button className="p-3 bg-white rounded-full soft-shadow hover:text-brand-accent transition-colors">
                <Share2 size={20} />
              </button>
            </div>
          </div>

          <p className="text-lg text-brand-primary/60 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-end space-x-4 mb-10">
            <span className="text-4xl font-bold text-brand-primary">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-brand-primary/40 line-through mb-1">₹{product.originalPrice}</span>
            )}
            <span className="text-sm font-bold text-brand-coral mb-1">Save ₹{product.originalPrice ? product.originalPrice - product.price : 0}</span>
          </div>

          <div className="space-y-8 mb-10">
            <div>
              <p className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest mb-4">Select Weight</p>
              <div className="flex space-x-3">
                {[product.weight, '1kg', '2kg'].map((w) => (
                  <button
                    key={w}
                    className={`px-6 py-2 rounded-full text-sm font-bold border-2 transition-all ${w === product.weight ? 'border-brand-primary bg-brand-primary text-white' : 'border-brand-bg hover:border-brand-primary/20'
                      }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center bg-brand-bg rounded-full p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-full transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-full transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <div className="flex-1 relative">
                <button
                  onClick={handleAddToCart}
                  className={`w-full py-4 rounded-full font-bold flex items-center justify-center space-x-3 transition-all soft-shadow ${added ? 'bg-brand-accent text-brand-primary' : 'bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary'
                    }`}
                >
                  {added ? <Check size={20} /> : <ShoppingCart size={20} />}
                  <span>{added ? 'Added to Cart!' : 'Add to Cart'}</span>
                </button>

                {added && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: -20 }}
                    className="absolute -top-12 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xl whitespace-nowrap"
                  >
                    Success! Item added to your cart.
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-brand-bg">
            <div className="flex flex-col items-center text-center">
              <Truck size={24} className="text-brand-accent mb-2" />
              <p className="text-[10px] font-bold uppercase tracking-widest">Free Delivery</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <ShieldCheck size={24} className="text-brand-accent mb-2" />
              <p className="text-[10px] font-bold uppercase tracking-widest">Secure Payment</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <RotateCcw size={24} className="text-brand-accent mb-2" />
              <p className="text-[10px] font-bold uppercase tracking-widest">Easy Returns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-24">
        <div className="flex space-x-12 border-b border-brand-bg mb-10">
          {['description', 'reviews', 'shipping'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-brand-primary' : 'text-brand-primary/40 hover:text-brand-primary'
                }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-brand-accent" />
              )}
            </button>
          ))}
        </div>

        <div className="max-w-3xl">
          {activeTab === 'description' && (
            <div className="space-y-6 text-brand-primary/70 leading-relaxed">
              <p>Our {product.name} is sourced from the finest organic farms, ensuring you get the most nutritious and flavorful produce available. We believe in transparency and quality, which is why every item is hand-picked and quality-checked before it reaches your doorstep.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>100% Certified Organic</li>
                <li>No artificial preservatives or pesticides</li>
                <li>Sustainably packaged</li>
                <li>Rich in essential vitamins and minerals</li>
              </ul>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="space-y-8">
              {[1, 2].map((r) => (
                <div key={r} className="flex space-x-6">
                  <img src={`https://i.pravatar.cc/150?u=${r + 10}`} className="w-12 h-12 rounded-full" alt="User" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop"; }} />
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <p className="font-bold">John Doe</p>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={12} className="fill-brand-accent text-brand-accent" />)}
                      </div>
                    </div>
                    <p className="text-xs text-brand-primary/40 mb-3">2 days ago</p>
                    <p className="text-sm text-brand-primary/70">Absolutely fresh and delicious. The quality is far superior to what I get at the local market. Highly recommend!</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related */}
      <div>
        <h2 className="text-3xl font-serif font-bold text-brand-primary mb-10">You May Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};
