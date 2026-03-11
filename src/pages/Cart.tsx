import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag, Tag, Truck } from 'lucide-react';
import { useCartStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';

export const Cart = () => {
  const { cart, updateQuantity, removeFromCart, totalPrice, totalItems } = useCartStore();
  const subtotal = totalPrice();
  const freeDeliveryThreshold = 500;
  const isFreeDelivery = subtotal >= freeDeliveryThreshold;
  const deliveryFee = isFreeDelivery ? 0 : 40;
  const amountMore = freeDeliveryThreshold - subtotal;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="text-8xl mb-8">🛒</div>
        <h1 className="text-4xl font-serif font-bold text-brand-primary mb-4">Your cart is empty</h1>
        <p className="text-brand-primary/60 mb-10 max-w-md mx-auto">Looks like you haven't added anything yet. Start exploring our fresh products!</p>
        <Link to="/shop" className="bg-brand-primary text-white px-10 py-4 rounded-full font-bold inline-flex items-center space-x-3 hover:bg-brand-accent hover:text-brand-primary transition-all">
          <span>Start Shopping</span>
          <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-bold text-brand-primary mb-12">Your Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white p-6 rounded-3xl soft-shadow flex items-center gap-6"
              >
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-brand-bg flex-shrink-0">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover"
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.onerror = null;
                      target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <div className="min-w-0">
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-primary truncate">{item.name}</h3>
                      <p className="text-xs text-brand-primary/40 font-bold uppercase tracking-widest">{item.weight}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-brand-primary/20 hover:text-brand-coral transition-colors flex-shrink-0 ml-2"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center bg-brand-bg rounded-full p-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-full transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-full transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <p className="text-xl font-bold text-brand-primary">₹{item.price * item.quantity}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] soft-shadow">
            <h3 className="text-2xl font-serif font-bold text-brand-primary mb-8">Order Summary</h3>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-brand-primary/60">
                <span>Subtotal ({totalItems()} items)</span>
                <span className="font-bold text-brand-primary">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-brand-primary/60">
                <span>Delivery Fee</span>
                <span className={`font-bold ${isFreeDelivery ? 'text-green-600' : 'text-brand-primary'}`}>
                  {isFreeDelivery ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-brand-primary/60">
                <span>Discount</span>
                <span className="font-bold text-brand-coral">-₹0</span>
              </div>
              <div className="pt-4 border-t border-brand-bg flex justify-between items-center">
                <span className="text-xl font-serif font-bold text-brand-primary">Total</span>
                <span className="text-3xl font-bold text-brand-primary">₹{subtotal + deliveryFee}</span>
              </div>
            </div>

            <div className="relative mb-8">
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
              <input
                type="text"
                placeholder="Promo code"
                className="w-full pl-12 pr-4 py-4 bg-brand-bg rounded-full text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-brand-primary text-white px-6 rounded-full text-xs font-bold hover:bg-brand-accent hover:text-brand-primary transition-all">
                Apply
              </button>
            </div>

            <Link to="/checkout" className="w-full bg-brand-primary text-white py-5 rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-brand-accent hover:text-brand-primary transition-all soft-shadow">
              <span>Proceed to Checkout</span>
              <ArrowRight size={20} />
            </Link>
          </div>

          {isFreeDelivery ? (
            <div className="bg-green-50 p-6 rounded-3xl border border-green-200 flex items-center space-x-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-green-600">
                <Truck size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-green-700 uppercase tracking-widest mb-1">Free Delivery 🎉</p>
                <p className="text-sm text-green-600">You've unlocked free delivery!</p>
              </div>
            </div>
          ) : (
            <div className="bg-brand-accent/10 p-6 rounded-3xl border border-brand-accent/20 flex items-center space-x-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-accent">
                <ShoppingBag size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-1">Free Delivery</p>
                <p className="text-sm text-brand-primary/70">Add ₹{amountMore} more to get free delivery!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
