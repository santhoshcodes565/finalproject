import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, Plus, Star, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data';
import { useCartStore } from '../store';
import { Product3D } from '../components/Product3D';
import { ProductCard } from '../components/ProductCard';

const HeroCard = ({ product, className, rotate }: { product: any, className?: string, rotate?: number }) => (
  <motion.div
    whileHover={{
      scale: 1.05,
      rotateY: 10,
      rotateX: -5,
      z: 50
    }}
    initial={{ opacity: 0, y: 50, rotate: rotate || 0 }}
    animate={{ opacity: 1, y: 0, rotate: rotate || 0 }}
    transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    className={cn("bg-white p-4 rounded-2xl shadow-xl w-48 transition-all duration-300 cursor-pointer", className)}
    style={{ transformStyle: 'preserve-3d' }}
  >
    <img
      alt={product.name}
      className="w-full h-32 object-cover rounded-xl mb-3"
      src={product.image}
      referrerPolicy="no-referrer"
      onError={(e) => {
        const target = e.currentTarget;
        target.onerror = null;
        target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
      }}
    />
    <p className="font-bold text-brand-primary">{product.name}</p>
    <p className="text-brand-accent font-bold">₹{product.price} <span className="text-stone-400 text-xs font-normal">/{product.weight}</span></p>
  </motion.div>
);

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

export const Home = () => {
  const { setMode } = useCartStore();
  const navigate = useNavigate();
  const [homeDish, setHomeDish] = React.useState('');
  const featuredProducts = PRODUCTS.slice(0, 4);
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -500]);

  return (
    <div className="bg-brand-bg min-h-screen antialiased">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-4 bg-brand-bg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/5 text-brand-primary text-sm font-semibold mb-6">
              🌿 AI-Powered Grocery Shopping
            </span>
            <h1 className="font-serif text-6xl lg:text-7xl font-black text-brand-primary leading-[1.1] mb-8">
              Fresh food, your recipe — delivered in 30 mins
            </h1>
            <p className="text-xl text-stone-600 mb-10 max-w-xl leading-relaxed">
              The premium market experience enhanced by AI. Shop your favorite pantry staples or let our AI build your cart based on any recipe idea.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="px-8 py-4 bg-brand-primary text-white rounded-xl font-bold hover:bg-opacity-90 transition-all flex items-center gap-2">
                Start Shopping
                <ArrowRight size={20} />
              </Link>
              <button
                onClick={() => { setMode('ai'); navigate('/ai-mode'); }}
                className="px-8 py-4 border-2 border-brand-primary text-brand-primary rounded-xl font-bold hover:bg-brand-primary hover:text-white transition-all"
              >
                Try AI Mode ✦
              </button>
            </div>
          </motion.div>

          <div className="relative h-[600px] perspective-1000">
            {/* Amber background circles */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-brand-accent rounded-full opacity-10"
            />
            <div className="absolute right-12 top-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-brand-accent rounded-full" />

            {/* Overlapping Product Cards with 3D feel */}
            <HeroCard
              product={PRODUCTS[0]}
              className="absolute top-10 left-10 z-30"
              rotate={-5}
            />
            <HeroCard
              product={PRODUCTS[4]}
              className="absolute bottom-10 right-0 z-20"
              rotate={5}
            />

            <motion.div
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-80 h-80 transition-all duration-500"
            >
              <Product3D imageUrl={PRODUCTS[7].image} />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white p-4 rounded-2xl shadow-2xl w-56 transform rotate-3 transition-transform hover:rotate-0">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-brand-primary">{PRODUCTS[7].name}</p>
                    <p className="text-brand-accent font-bold">₹{PRODUCTS[7].price} <span className="text-stone-400 text-xs font-normal">/{PRODUCTS[7].weight}</span></p>
                  </div>
                  <div className="bg-brand-primary text-white p-2 rounded-full">
                    <Plus size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 px-4 bg-brand-bg overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="inline-block text-2xl font-bold relative pb-2">
              Shop by Category
              <div className="absolute bottom-0 left-0 w-2/3 h-1 bg-brand-accent rounded-full"></div>
            </h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat}
                to={`/shop?cat=${cat}`}
                className={cn(
                  "shrink-0 px-6 py-3 rounded-full font-bold transition-all",
                  i === 0 ? "bg-brand-primary text-white shadow-md" : "bg-white text-brand-primary border border-stone-200 hover:bg-stone-50"
                )}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-4xl font-bold text-brand-primary mb-2">Fresh Picks Today</h2>
              <p className="text-stone-500">Curated daily specials just for you.</p>
            </div>
            <Link to="/shop" className="text-brand-primary font-bold hover:underline flex items-center gap-2">
              View all products
              <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3D Showcase Section */}
      <section className="py-24 px-4 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 h-[500px] bg-brand-bg rounded-[3rem] overflow-hidden relative">
              <Product3D imageUrl={PRODUCTS[1].image} />
              <div className="absolute top-8 left-8 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg">
                <p className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest mb-1">Interactive 3D</p>
                <p className="font-bold text-brand-primary">Drag to rotate</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block px-4 py-2 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">
                Premium Experience
              </span>
              <h2 className="font-serif text-5xl font-bold text-brand-primary mb-8 leading-tight">
                Experience your food in <span className="italic text-brand-accent">3D</span>
              </h2>
              <p className="text-lg text-stone-600 mb-10 leading-relaxed">
                We believe in complete transparency. Our 3D product viewer allows you to inspect every detail of our premium selection before you buy. It's the closest thing to being at the market.
              </p>
              <div className="space-y-6">
                {[
                  { title: 'Interactive Inspection', desc: 'Rotate and zoom to see the freshness for yourself.' },
                  { title: 'Real-time Textures', desc: 'High-resolution images mapped to 3D surfaces.' },
                  { title: 'Premium Feel', desc: 'A shopping experience designed for the modern era.' },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 bg-brand-primary text-white rounded-full flex items-center justify-center shrink-0">
                      <Plus size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-primary mb-1">{item.title}</h4>
                      <p className="text-sm text-stone-500">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Mode */}
      <section className="py-24 px-4 bg-brand-primary text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-5xl font-bold mb-8 leading-tight">Tell me what you'd like to cook.</h2>
            <div className="relative max-w-lg">
              <input
                value={homeDish}
                onChange={e => setHomeDish(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && homeDish) {
                    navigate(`/ai-mode?dish=${encodeURIComponent(homeDish)}`)
                  }
                }}
                className="w-full bg-brand-primary border-2 border-white/20 rounded-2xl py-6 px-8 text-xl focus:border-brand-accent transition-all focus:ring-0 placeholder:text-white/40 outline-none pr-32"
                placeholder="e.g. Chicken Biryani..."
                type="text"
              />
              <button
                onClick={() => {
                  if (homeDish) {
                    navigate(`/ai-mode?dish=${encodeURIComponent(homeDish)}`)
                  } else {
                    navigate('/ai-mode')
                  }
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand-accent text-brand-primary font-black py-3 px-6 rounded-xl hover:scale-105 transition-transform whitespace-nowrap"
              >
                Find →
              </button>
            </div>
            <p className="mt-6 text-white/60 font-medium">I'll find all the ingredients and add them to your cart.</p>
          </motion.div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {['Organic Salmon Fillet', 'Baby Asparagus', 'Lemon Zest', 'Virgin Olive Oil'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    "bg-white/10 backdrop-blur-md p-4 rounded-xl flex items-center gap-3 border border-white/10",
                    i === 1 ? "translate-y-8" : i === 2 ? "-translate-y-4" : i === 3 ? "translate-y-4" : ""
                  )}
                >
                  <div className="w-6 h-6 bg-brand-accent rounded-full flex items-center justify-center">
                    <Plus size={14} className="text-brand-primary" />
                  </div>
                  <span className="font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 bg-brand-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl font-black mb-4">How FreshCart Works</h2>
            <p className="text-stone-500">Your groceries, redefined by technology.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { num: '01', title: 'Enter Dish', desc: 'Tell us what you want to cook or browse our premium market manually.' },
              { num: '02', title: 'AI Selects', desc: 'Our AI creates the perfect cart with the freshest seasonal ingredients.' },
              { num: '03', title: 'Delivered', desc: 'Everything arrives at your doorstep in 30 minutes, ready to cook.' },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center group"
              >
                <div className="font-serif text-8xl text-brand-accent opacity-20 font-black mb-[-40px] group-hover:opacity-40 transition-opacity">{step.num}</div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-stone-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 bg-brand-bg border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { val: '30m', label: 'Avg. Delivery' },
            { val: '50k+', label: 'Premium Items' },
            { val: '4.9/5', label: 'User Rating' },
            { val: '12k+', label: 'Recipes Generated' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-5xl font-black text-brand-primary mb-2">{stat.val}</div>
              <div className="text-stone-500 font-bold uppercase text-xs tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-brand-bg">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl font-black text-center mb-16">What our customers say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Jenkins', role: 'Verified Chef', text: '"The AI Mode is a life-changer. I just typed \'Chicken Biryani\' and it added all the necessary ingredients to my cart instantly."', img: 'https://i.pravatar.cc/150?u=1' },
              { name: 'Marcus Miller', role: 'Regular Customer', text: '"I\'ve never seen fresh produce delivered this quickly and in such good condition. The organic selection is better than my local high-end grocery."', img: 'https://i.pravatar.cc/150?u=2' },
              { name: 'Elena Rodriguez', role: 'Designer', text: '"I love the sticky navbar and the clean layout. It makes grocery shopping feel like a premium boutique experience rather than a chore."', img: 'https://i.pravatar.cc/150?u=3' },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-2xl shadow-sm border border-stone-100"
              >
                <div className="flex gap-1 text-brand-accent mb-6">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} className="fill-current" />)}
                </div>
                <p className="text-stone-600 italic leading-relaxed mb-8">{t.text}</p>
                <div className="flex items-center gap-4">
                  <img alt={t.name} className="w-12 h-12 rounded-full" src={t.img} referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop"; }} />
                  <div>
                    <p className="font-bold text-brand-primary">{t.name}</p>
                    <p className="text-xs text-stone-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
