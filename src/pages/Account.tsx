import React, { useState } from 'react';
import { User, Package, Heart, MapPin, Settings, LogOut, ChevronRight, Star, ShoppingBag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data';
import { useCartStore } from '../store';

export const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const { favorites, removeFromFavorites, addToCart, logout } = useCartStore();
  const navigate = useNavigate();

  const menuItems = [
    { id: 'profile', icon: <User size={20} />, label: 'Profile' },
    { id: 'orders', icon: <Package size={20} />, label: 'Orders' },
    { id: 'wishlist', icon: <Heart size={20} />, label: 'Wishlist' },
    { id: 'addresses', icon: <MapPin size={20} />, label: 'Addresses' },
    { id: 'settings', icon: <Settings size={20} />, label: 'Settings' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full lg:w-80">
          <div className="bg-white rounded-[2.5rem] soft-shadow p-8 overflow-hidden relative">
            <div className="flex flex-col items-center text-center mb-10">
              <div className="relative mb-4">
                <img src="https://i.pravatar.cc/150?u=me" className="w-24 h-24 rounded-[2rem] object-cover" alt="Profile" referrerPolicy="no-referrer" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-accent rounded-xl flex items-center justify-center text-brand-primary border-4 border-white">
                  <Star size={14} className="fill-brand-primary" />
                </div>
              </div>
              <h2 className="text-2xl font-serif font-bold text-brand-primary">Santhosh Kumar</h2>
              <p className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest mt-1">Premium Member</p>
            </div>

            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl font-bold text-sm transition-all ${activeTab === item.id
                    ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20'
                    : 'text-brand-primary/60 hover:bg-brand-bg'
                    }`}
                >
                  <div className="flex items-center space-x-4">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight size={16} className={activeTab === item.id ? 'opacity-100' : 'opacity-0'} />
                </button>
              ))}
              <button onClick={() => { logout(); navigate('/login'); }} className="w-full flex items-center space-x-4 px-6 py-4 rounded-2xl font-bold text-sm text-brand-coral hover:bg-brand-coral/10 transition-all mt-8">
                <LogOut size={20} />
                <span>Log Out</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-10 rounded-[3rem] soft-shadow min-h-[600px]"
            >
              {activeTab === 'profile' && (
                <div className="space-y-10">
                  <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-serif font-bold text-brand-primary">Profile Information</h2>
                    <span className="px-4 py-2 bg-brand-bg rounded-full text-xs font-bold text-brand-primary/60">Last updated: 2 days ago</span>
                  </div>
                  <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">First Name</label>
                      <input type="text" className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 border-2 border-transparent focus:border-brand-accent/20 transition-all" defaultValue="Santhosh" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Last Name</label>
                      <input type="text" className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 border-2 border-transparent focus:border-brand-accent/20 transition-all" defaultValue="Kumar" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Email Address</label>
                      <input type="email" className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 border-2 border-transparent focus:border-brand-accent/20 transition-all" defaultValue="santhosh@example.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Phone Number</label>
                      <input type="text" className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 border-2 border-transparent focus:border-brand-accent/20 transition-all" defaultValue="+91 98765 43210" />
                    </div>
                    <div className="md:col-span-2 pt-6">
                      <button className="bg-brand-primary text-white px-10 py-4 rounded-full font-bold hover:bg-brand-accent hover:text-brand-primary transition-all soft-shadow transform hover:-translate-y-1">
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="space-y-8">
                  <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-serif font-bold text-brand-primary">Order History</h2>
                    <button className="text-sm font-bold text-brand-accent hover:underline">View All Orders</button>
                  </div>
                  <div className="space-y-6">
                    {[1, 2].map((i) => (
                      <div key={i} className="p-8 border-2 border-brand-bg rounded-[2.5rem] hover:border-brand-primary/10 transition-all group">
                        <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                          <div>
                            <p className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Order #FC-829{i}</p>
                            <p className="font-bold text-brand-primary">Placed on March {i + 5}, 2026</p>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${i === 1 ? 'bg-brand-accent/10 text-brand-accent' : 'bg-brand-primary/10 text-brand-primary'
                              }`}>
                              {i === 1 ? 'In Transit' : 'Delivered'}
                            </span>
                            <button className="p-2 bg-brand-bg rounded-full text-brand-primary/40 group-hover:text-brand-primary transition-colors">
                              <ChevronRight size={18} />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-6 border-t border-brand-bg">
                          <div className="flex -space-x-4">
                            {[1, 2, 3].map(j => (
                              <img
                                key={j}
                                src={PRODUCTS[j].image}
                                className="w-14 h-14 rounded-2xl border-4 border-white object-cover shadow-sm"
                                alt="Item"
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  const target = e.currentTarget;
                                  target.onerror = null;
                                  target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
                                }}
                              />
                            ))}
                            <div className="w-14 h-14 rounded-2xl border-4 border-white bg-brand-bg flex items-center justify-center text-xs font-bold text-brand-primary/40 shadow-sm">
                              +2
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-brand-primary">₹1,240</p>
                            <p className="text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest">5 Items</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div className="space-y-10">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-3xl font-serif font-bold text-brand-primary">Your Wishlist</h2>
                      <p className="text-brand-primary/40 text-sm font-medium mt-1">{favorites.length} items saved for later</p>
                    </div>
                    {favorites.length > 0 && (
                      <button
                        onClick={() => favorites.forEach(p => addToCart(p))}
                        className="px-6 py-3 bg-brand-bg text-brand-primary rounded-full text-sm font-bold hover:bg-brand-primary hover:text-white transition-all"
                      >
                        Add All to Cart
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <AnimatePresence mode="popLayout">
                      {favorites.map((p) => (
                        <motion.div
                          layout
                          key={p.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                          className="group relative bg-brand-bg/30 rounded-[2.5rem] p-6 border-2 border-transparent hover:border-brand-accent/20 transition-all"
                        >
                          <div className="flex gap-6">
                            <div className="relative w-32 h-32 flex-shrink-0">
                              <img
                                src={p.image}
                                className="w-full h-full object-cover rounded-3xl shadow-md group-hover:scale-105 transition-transform duration-500"
                                alt={p.name}
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  const target = e.currentTarget;
                                  target.onerror = null;
                                  target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
                                }}
                              />
                              <button
                                onClick={() => removeFromFavorites(p.id)}
                                className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-xl shadow-lg flex items-center justify-center text-brand-coral hover:bg-brand-coral hover:text-white transition-all"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                            <div className="flex flex-col justify-between py-2">
                              <div>
                                <h3 className="font-bold text-brand-primary text-lg leading-tight">{p.name}</h3>
                                <p className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest mt-1">{p.category}</p>
                              </div>
                              <div className="flex items-center justify-between mt-4">
                                <p className="text-xl font-bold text-brand-primary">₹{p.price}</p>
                                <button
                                  onClick={() => addToCart(p)}
                                  className="w-10 h-10 bg-brand-primary text-white rounded-xl flex items-center justify-center hover:bg-brand-accent hover:text-brand-primary transition-all shadow-lg shadow-brand-primary/10"
                                >
                                  <ShoppingBag size={18} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {favorites.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                      <div className="w-20 h-20 bg-brand-bg rounded-[2rem] flex items-center justify-center text-brand-primary/20 mb-6">
                        <Heart size={40} />
                      </div>
                      <h3 className="text-2xl font-serif font-bold text-brand-primary">Your wishlist is empty</h3>
                      <p className="text-brand-primary/40 max-w-xs mt-2">Save items you love to find them easily later and get notified of price drops.</p>
                      <Link to="/shop" className="mt-8 px-10 py-4 bg-brand-primary text-white rounded-full font-bold hover:bg-brand-accent hover:text-brand-primary transition-all">
                        Start Shopping
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'addresses' && (
                <div className="space-y-10">
                  <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-serif font-bold text-brand-primary">Saved Addresses</h2>
                    <button className="px-6 py-3 bg-brand-primary text-white rounded-full text-sm font-bold hover:bg-brand-accent hover:text-brand-primary transition-all">
                      Add New Address
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-8 bg-brand-bg/30 border-2 border-brand-accent/20 rounded-[2.5rem] relative">
                      <div className="absolute top-6 right-6 px-3 py-1 bg-brand-accent text-brand-primary text-[10px] font-bold uppercase tracking-widest rounded-full">Default</div>
                      <h3 className="font-bold text-brand-primary text-lg mb-4">Home</h3>
                      <p className="text-brand-primary/60 text-sm leading-relaxed mb-6">
                        123 Green Valley Apartment,<br />
                        Sector 4, HSR Layout,<br />
                        Bangalore, Karnataka - 560102
                      </p>
                      <div className="flex space-x-4">
                        <button className="text-xs font-bold text-brand-primary hover:text-brand-accent transition-colors">Edit</button>
                        <button className="text-xs font-bold text-brand-coral/60 hover:text-brand-coral transition-colors">Remove</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'settings' && (
                <div className="space-y-10">
                  <h2 className="text-3xl font-serif font-bold text-brand-primary">Settings</h2>
                  <div className="space-y-8">
                    <div className="p-8 bg-brand-bg/30 rounded-[2.5rem] border-2 border-transparent">
                      <h3 className="font-bold text-brand-primary text-lg mb-4">Notifications</h3>
                      <div className="space-y-4">
                        {[
                          { label: 'Order Updates', desc: 'Get notified about your order status' },
                          { label: 'Promotions & Offers', desc: 'Receive exclusive deals and discounts' },
                          { label: 'Price Drops', desc: 'Alerts when wishlist items go on sale' },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center justify-between py-3">
                            <div>
                              <p className="font-bold text-brand-primary text-sm">{item.label}</p>
                              <p className="text-xs text-brand-primary/40">{item.desc}</p>
                            </div>
                            <div className="w-12 h-7 bg-brand-primary rounded-full relative cursor-pointer">
                              <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-8 bg-brand-bg/30 rounded-[2.5rem] border-2 border-transparent">
                      <h3 className="font-bold text-brand-primary text-lg mb-4">Preferences</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between py-3">
                          <div>
                            <p className="font-bold text-brand-primary text-sm">Dark Mode</p>
                            <p className="text-xs text-brand-primary/40">Switch to dark theme</p>
                          </div>
                          <div className="w-12 h-7 bg-brand-bg rounded-full relative cursor-pointer border-2 border-brand-primary/10">
                            <div className="absolute left-1 top-1 w-5 h-5 bg-brand-primary/20 rounded-full" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between py-3">
                          <div>
                            <p className="font-bold text-brand-primary text-sm">Language</p>
                            <p className="text-xs text-brand-primary/40">Choose your preferred language</p>
                          </div>
                          <select className="px-4 py-2 bg-brand-bg rounded-xl text-sm font-bold text-brand-primary border-none focus:outline-none">
                            <option>English</option>
                            <option>Hindi</option>
                            <option>Tamil</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="p-8 bg-brand-coral/5 rounded-[2.5rem] border-2 border-brand-coral/10">
                      <h3 className="font-bold text-brand-coral text-lg mb-2">Danger Zone</h3>
                      <p className="text-sm text-brand-primary/40 mb-6">Permanently delete your account and all associated data.</p>
                      <button className="px-8 py-3 bg-brand-coral text-white rounded-full text-sm font-bold hover:bg-brand-coral/80 transition-all">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
