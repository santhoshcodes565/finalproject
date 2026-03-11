import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Sparkles, Menu, X, MoreVertical, Package, Heart, MapPin, Settings, Info, Phone, LayoutDashboard, Truck } from 'lucide-react';
import { useCartStore } from '../store';
import { PRODUCTS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Navbar = () => {
  const { mode, setMode, totalItems, logout, isLoggedIn } = useCartStore();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isQuickNavOpen, setIsQuickNavOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [searchResults, setSearchResults] = React.useState<typeof PRODUCTS>([]);
  const [showSearch, setShowSearch] = React.useState(false);
  const searchRef = React.useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (location.pathname === '/ai-mode') {
      setMode('ai')
    } else {
      setMode('shop')
    }
  }, [location.pathname, setMode]);

  // Close menus on route change
  React.useEffect(() => {
    setIsMenuOpen(false);
    setIsQuickNavOpen(false);
    setSearchQuery('');
    setSearchResults([]);
    setShowSearch(false);
  }, [location.pathname]);

  // Close search dropdown on outside click
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearch(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      setShowSearch(false);
      return;
    }
    const filtered = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 8);
    setSearchResults(filtered);
    setShowSearch(true);
  };

  const quickLinks = [
    { name: 'Shop All', path: '/shop', icon: <ShoppingCart size={16} /> },
    { name: 'Order History', path: '/order-history', icon: <Package size={16} /> },
    { name: 'Track Order', path: '/order-tracking', icon: <Truck size={16} /> },
    { name: 'Favorites', path: '/favorites', icon: <Heart size={16} /> },
    { name: 'Profile', path: '/profile', icon: <User size={16} /> },
    { name: 'About Us', path: '/about', icon: <Info size={16} /> },
    { name: 'Contact', path: '/contact', icon: <Phone size={16} /> },
    { name: 'Features', path: '/features', icon: <LayoutDashboard size={16} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-stone-100 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 md:gap-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 shrink-0">
          <span className="font-serif font-black text-2xl text-brand-primary tracking-tight">FreshCart</span>
          <div className="w-6 h-6 text-brand-accent">
            <ShoppingCart size={24} fill="currentColor" />
          </div>
        </Link>

        {/* Search & Mode Toggle */}
        <div className="hidden md:flex flex-grow items-center gap-4 max-w-2xl">
          <div className="relative flex-grow" ref={searchRef}>
            <input
              className="w-full pl-10 pr-4 py-2 bg-stone-100 border-none rounded-full focus:ring-2 focus:ring-brand-primary/20 text-sm outline-none"
              placeholder="Search groceries or recipes..."
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => searchResults.length > 0 && setShowSearch(true)}
            />
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-stone-400" />

            {/* Search Results Dropdown */}
            <AnimatePresence>
              {showSearch && searchResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full mt-2 left-0 right-0 bg-white rounded-2xl shadow-2xl border border-stone-100 z-50 overflow-hidden max-h-96 overflow-y-auto"
                >
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      onClick={() => { setShowSearch(false); setSearchQuery(''); }}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-brand-bg transition-all"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-brand-primary truncate">{product.name}</p>
                        <p className="text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest">{product.category}</p>
                      </div>
                      <span className="text-sm font-bold text-brand-primary">₹{product.price}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Toggle Pill */}
          <div className="flex bg-[#F0EDE8] rounded-full p-1 gap-1 shrink-0">
            <button
              onClick={() => {
                setMode('shop')
                navigate('/shop')
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${mode === 'shop'
                ? 'bg-[#1A3C2E] text-white shadow-sm'
                : 'text-[#6B6560] hover:text-[#1A3C2E]'
                }`}>
              🛒 Shop
            </button>

            <button
              onClick={() => {
                setMode('ai')
                navigate('/ai-mode')
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${mode === 'ai'
                ? 'bg-[#E8A027] text-white shadow-sm'
                : 'text-[#6B6560] hover:text-[#E8A027]'
                }`}>
              ✦ AI Mode
            </button>
          </div>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-3 sm:gap-6 shrink-0">
          {/* Quick Nav Three Dots */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setIsQuickNavOpen(!isQuickNavOpen)}
              className="p-2 text-brand-primary/60 hover:text-brand-primary transition-colors hover:bg-brand-bg rounded-full"
            >
              <MoreVertical size={20} />
            </button>

            <AnimatePresence>
              {isQuickNavOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsQuickNavOpen(false)}
                    className="fixed inset-0 z-40"
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-stone-100 z-50 overflow-hidden py-2"
                  >
                    <div className="px-4 py-2 border-b border-stone-50 mb-2">
                      <p className="text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest">Quick Access</p>
                    </div>
                    {quickLinks.map((link) => (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setIsQuickNavOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-brand-primary/70 hover:bg-brand-bg hover:text-brand-primary transition-all"
                      >
                        <span className="text-brand-accent">{link.icon}</span>
                        {link.name}
                      </Link>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <Link to="/profile" className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-bg hover:border-brand-accent transition-all hidden sm:block">
                <img src="https://i.pravatar.cc/150?u=me" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop"; }} />
              </Link>
              <button
                onClick={logout}
                className="text-brand-primary font-bold text-sm hover:text-brand-accent transition-colors hidden sm:block uppercase tracking-widest"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-brand-primary font-bold text-sm hover:text-brand-accent transition-colors hidden sm:block uppercase tracking-widest">Login</Link>
          )}
          <Link to="/cart" className="relative p-2 text-brand-primary">
            <ShoppingCart size={24} />
            {totalItems() > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-coral text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems() > 99 ? '99+' : totalItems()}
              </span>
            )}
          </Link>
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-y-0 left-0 w-72 bg-white shadow-xl z-50 md:hidden overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <span className="font-serif text-xl font-black text-[#1A3C2E]">FreshCart</span>
                  <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-brand-bg rounded-full">
                    <X size={20} />
                  </button>
                </div>

                {/* Mobile Search */}
                <div className="relative mb-6">
                  <input
                    className="w-full pl-10 pr-4 py-2.5 bg-stone-100 border-none rounded-full text-sm outline-none"
                    placeholder="Search products..."
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                  />
                  <Search className="w-4 h-4 absolute left-3 top-3 text-stone-400" />
                </div>

                {/* Mobile search results */}
                {searchResults.length > 0 && (
                  <div className="mb-6 bg-brand-bg rounded-2xl overflow-hidden">
                    {searchResults.slice(0, 5).map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        onClick={() => { setIsMenuOpen(false); setSearchQuery(''); setSearchResults([]); }}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-white transition-all"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-8 h-8 rounded-lg object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
                          }}
                        />
                        <span className="text-sm font-medium text-brand-primary truncate">{product.name}</span>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Mode Toggle */}
                <div className="flex bg-[#F0EDE8] p-1 rounded-full gap-1 mb-8">
                  <button
                    onClick={() => { setMode('shop'); navigate('/shop'); setIsMenuOpen(false); }}
                    className={cn("flex-1 py-2.5 rounded-full text-xs font-bold transition-all", mode === 'shop' ? "bg-[#1A3C2E] text-white shadow-sm" : "text-[#6B6560] hover:text-[#1A3C2E]")}
                  >
                    🛒 Shop
                  </button>
                  <button
                    onClick={() => { setMode('ai'); navigate('/ai-mode'); setIsMenuOpen(false); }}
                    className={cn("flex-1 py-2.5 rounded-full text-xs font-bold transition-all", mode === 'ai' ? "bg-[#E8A027] text-white shadow-sm" : "text-[#6B6560] hover:text-[#E8A027]")}
                  >
                    ✦ AI Mode
                  </button>
                </div>

                <nav className="space-y-1">
                  {[
                    { label: '🛒 Shop All', path: '/shop' },
                    { label: '✦ AI Mode', path: '/ai-mode' },
                    { label: '✨ Features', path: '/features' },
                    { label: '📞 Contact', path: '/contact' },
                    { label: '👤 Profile', path: '/profile' },
                    { label: '♡ Favorites', path: '/favorites' },
                    { label: '📦 Orders', path: '/order-history' },
                    { label: '🚚 Track Order', path: '/order-tracking' },
                    { label: 'ℹ️ About', path: '/about' },
                  ].map(link => (
                    <button
                      key={link.path}
                      onClick={() => {
                        navigate(link.path);
                        setIsMenuOpen(false);
                      }}
                      className={cn(
                        "block w-full text-left py-3 px-4 rounded-xl text-[#1A3C2E] font-medium hover:bg-[#FAF8F4] transition-all",
                        location.pathname === link.path && "bg-[#FAF8F4] font-bold"
                      )}
                    >
                      {link.label}
                    </button>
                  ))}
                </nav>

                {isLoggedIn && (
                  <div className="mt-8 pt-6 border-t border-stone-100">
                    <button
                      onClick={() => { logout(); setIsMenuOpen(false); }}
                      className="w-full text-left py-3 px-4 rounded-xl text-brand-coral font-bold hover:bg-brand-coral/10 transition-all"
                    >
                      🚪 Logout
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-brand-primary text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <span className="text-brand-primary font-serif text-xl font-bold italic">F</span>
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight">FreshCart<span className="text-brand-accent">AI</span></span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed">
            Revolutionizing grocery shopping with the power of artificial intelligence. Fresh, organic, and delivered to your doorstep.
          </p>
        </div>
        <div>
          <h4 className="font-serif text-lg mb-6">Shop</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/shop" className="hover:text-brand-accent transition-colors">All Products</Link></li>
            <li><Link to="/shop?cat=Vegetables" className="hover:text-brand-accent transition-colors">Vegetables</Link></li>
            <li><Link to="/shop?cat=Fruits" className="hover:text-brand-accent transition-colors">Fruits</Link></li>
            <li><Link to="/shop?cat=Dairy" className="hover:text-brand-accent transition-colors">Dairy & Eggs</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/features" className="hover:text-brand-accent transition-colors">Features</Link></li>
            <li><Link to="/contact" className="hover:text-brand-accent transition-colors">Contact Us</Link></li>
            <li><Link to="/about" className="hover:text-brand-accent transition-colors">About Story</Link></li>
            <li><Link to="/ai-mode" className="hover:text-brand-accent transition-colors">AI Mode</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg mb-6">Newsletter</h4>
          <p className="text-sm text-white/60 mb-4">Join our community for fresh updates and exclusive offers.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Email address"
              className="bg-white/10 border border-white/20 rounded-l-full px-4 py-2 text-sm w-full focus:outline-none focus:border-brand-accent"
            />
            <button className="bg-brand-accent text-brand-primary px-6 py-2 rounded-r-full text-sm font-bold hover:bg-white transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
        <p>© 2026 FreshCart AI. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link to="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/about" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Cookie Settings</Link>
        </div>
      </div>
    </div>
  </footer>
);
