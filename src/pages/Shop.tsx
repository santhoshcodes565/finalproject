import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, ChevronDown, SlidersHorizontal, LayoutGrid, List, Zap, ShoppingBag } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data';
import { ProductCard } from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('cat') || 'All';
  const [searchQuery, setSearchQuery] = React.useState('');
  const [priceRange, setPriceRange] = React.useState(2000);
  const [sortBy, setSortBy] = React.useState('featured');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [shoppingMode, setShoppingMode] = React.useState<'standard' | 'express'>('standard');
  const itemsPerPage = shoppingMode === 'express' ? 40 : 20;

  // Sync viewMode with shoppingMode
  React.useEffect(() => {
    if (shoppingMode === 'express') {
      setViewMode('list');
    } else {
      setViewMode('grid');
    }
  }, [shoppingMode]);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [category, searchQuery, priceRange, sortBy, shoppingMode]);

  const filteredProducts = React.useMemo(() => {
    let result = PRODUCTS.filter(p => {
      const matchesCategory = category === 'All' || p.category === category;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = p.price <= priceRange;
      return matchesCategory && matchesSearch && matchesPrice;
    });

    // Apply Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // 'featured' - keep original order or implement specific logic
        break;
    }

    return result;
  }, [category, searchQuery, priceRange, sortBy]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-10">
          <div>
            <h3 className="text-lg font-serif font-bold mb-6 flex items-center space-x-2">
              <Filter size={18} />
              <span>Categories</span>
            </h3>
            <div className="space-y-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSearchParams({ cat })}
                  className={`block w-full text-left px-4 py-2 rounded-xl text-sm font-medium transition-all ${category === cat
                    ? 'bg-brand-primary text-white'
                    : 'hover:bg-brand-bg text-brand-primary/70'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-serif font-bold mb-6 flex items-center space-x-2">
              <SlidersHorizontal size={18} />
              <span>Price Range</span>
            </h3>
            <input
              type="range"
              min="0"
              max="2000"
              step="50"
              value={priceRange}
              onChange={(e) => setPriceRange(parseInt(e.target.value))}
              className="w-full accent-brand-accent mb-4"
            />
            <div className="flex justify-between text-xs font-bold text-brand-primary/40 uppercase tracking-widest">
              <span>₹0</span>
              <span>₹{priceRange}</span>
            </div>
          </div>

          <div className="bg-brand-primary rounded-2xl p-6 text-white overflow-hidden relative">
            <div className="relative z-10">
              <p className="text-brand-accent font-bold text-[10px] uppercase tracking-widest mb-2">Special Offer</p>
              <h4 className="font-serif text-xl font-bold mb-4">Get 20% Off on Organic Fruits</h4>
              <button className="text-xs font-bold underline hover:text-brand-accent transition-colors">Shop Now</button>
            </div>
            <div className="absolute -bottom-4 -right-4 opacity-20 transform rotate-12">
              <span className="text-6xl">🍎</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 overflow-hidden">
          {/* Toolbar */}
          <div className="flex flex-col space-y-6 mb-10">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
              <div className="relative w-full lg:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
                <input
                  type="text"
                  placeholder="Search 600+ products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white rounded-full border border-brand-primary/10 focus:outline-none focus:border-brand-accent soft-shadow"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
                {/* Shopping Mode Toggle */}
                <div className="flex bg-brand-bg p-1 rounded-full soft-shadow">
                  <button
                    onClick={() => setShoppingMode('standard')}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${shoppingMode === 'standard' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-primary/40 hover:text-brand-primary'
                      }`}
                  >
                    <ShoppingBag size={14} />
                    <span>Standard</span>
                  </button>
                  <button
                    onClick={() => setShoppingMode('express')}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${shoppingMode === 'express' ? 'bg-brand-primary text-white shadow-sm' : 'text-brand-primary/40 hover:text-brand-primary'
                      }`}
                  >
                    <Zap size={14} />
                    <span>Express</span>
                  </button>
                </div>

                {/* View Mode Toggle */}
                <div className="flex bg-brand-bg p-1 rounded-full soft-shadow">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-full transition-all ${viewMode === 'grid' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-primary/40 hover:text-brand-primary'
                      }`}
                  >
                    <LayoutGrid size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-full transition-all ${viewMode === 'list' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-primary/40 hover:text-brand-primary'
                      }`}
                  >
                    <List size={18} />
                  </button>
                </div>

                <div className="flex items-center space-x-4 flex-1 lg:flex-none">
                  <span className="text-sm font-medium text-brand-primary/40 whitespace-nowrap hidden sm:inline">Sort:</span>
                  <div className="relative flex-1 sm:flex-none">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none w-full sm:w-40 bg-white border border-brand-primary/10 rounded-full px-6 py-3 text-sm font-bold focus:outline-none focus:border-brand-accent cursor-pointer soft-shadow"
                    >
                      <option value="featured">Featured</option>
                      <option value="price-low">Price: Low-High</option>
                      <option value="price-high">Price: High-Low</option>
                      <option value="rating">Top Rated</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-primary/40 pointer-events-none" size={16} />
                  </div>
                </div>
              </div>
            </div>

            {shoppingMode === 'express' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-brand-primary/5 border border-brand-primary/10 p-4 rounded-2xl flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center">
                    <Zap size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-primary">Express Mode Active</p>
                    <p className="text-xs text-brand-primary/60">Optimized for quick bulk shopping. List view enabled.</p>
                  </div>
                </div>
                <button
                  onClick={() => setShoppingMode('standard')}
                  className="text-xs font-bold text-brand-primary underline hover:text-brand-accent"
                >
                  Switch to Standard
                </button>
              </motion.div>
            )}
          </div>

          {/* Grid/List */}
          <div className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"}>
            <AnimatePresence mode="popLayout">
              {paginatedProducts.length > 0 ? (
                paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} viewMode={viewMode} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="text-6xl mb-6">🔍</div>
                  <h3 className="text-2xl font-serif font-bold mb-2">No products found</h3>
                  <p className="text-brand-primary/60 mb-8">Try adjusting your filters or search query.</p>
                  <button
                    onClick={() => {
                      setSearchParams({ cat: 'All' });
                      setSearchQuery('');
                      setPriceRange(2000);
                      setSortBy('featured');
                    }}
                    className="bg-brand-primary text-white px-8 py-3 rounded-full font-bold hover:bg-brand-accent hover:text-brand-primary transition-all"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-16 flex justify-center space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-10 h-10 rounded-full font-bold text-sm transition-all ${page === currentPage ? 'bg-brand-primary text-white' : 'bg-white text-brand-primary hover:bg-brand-bg'
                    }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
