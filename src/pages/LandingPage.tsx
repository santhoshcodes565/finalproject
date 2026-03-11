import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBasket, ShieldCheck, Truck, Zap, ArrowRight, Star, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store';

export const LandingPage = () => {
  const navigate = useNavigate();
  const { login } = useCartStore();

  const handleStart = () => {
    login();
    navigate('/');
  };

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center">
                <ShoppingBasket className="text-brand-accent" size={24} />
              </div>
              <span className="text-2xl font-serif font-bold text-brand-primary tracking-tight">FreshCart<span className="text-brand-accent">AI</span></span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-sm font-bold text-brand-primary/60 hover:text-brand-primary uppercase tracking-widest transition-colors">Features</a>
              <a href="#about" className="text-sm font-bold text-brand-primary/60 hover:text-brand-primary uppercase tracking-widest transition-colors">About</a>
              <a href="#contact" className="text-sm font-bold text-brand-primary/60 hover:text-brand-primary uppercase tracking-widest transition-colors">Contact</a>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/login')}
                className="text-sm font-bold text-brand-primary hover:text-brand-accent transition-colors px-4 py-2"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('/login')}
                className="bg-brand-primary text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-brand-accent hover:text-brand-primary transition-all soft-shadow"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-brand-accent/20 text-brand-primary text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.2em] mb-6">
              The Future of Grocery Shopping
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-brand-primary mb-8 leading-[1.1]">
              Freshness Delivered <br />
              <span className="text-brand-accent italic">Powered by AI</span>
            </h1>
            <p className="text-xl text-brand-primary/60 max-w-2xl mx-auto mb-12 leading-relaxed">
              Experience the next generation of grocery shopping. Smart recommendations, 3D product viewing, and farm-to-table freshness at your fingertips.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button
                onClick={() => navigate('/login')}
                className="w-full sm:w-auto bg-brand-primary text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-brand-accent hover:text-brand-primary transition-all soft-shadow flex items-center justify-center space-x-3"
              >
                <span>Start Shopping</span>
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto bg-white text-brand-primary px-10 py-5 rounded-full text-lg font-bold hover:bg-brand-bg transition-all soft-shadow border border-brand-primary/5"
              >
                View Features
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="aspect-[21/9] rounded-[3rem] overflow-hidden soft-shadow border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=2000"
                alt="Fresh Produce"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl soft-shadow hidden lg:block">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-brand-accent/20 rounded-full flex items-center justify-center text-brand-primary">
                  <Star className="fill-brand-accent" size={24} />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-brand-primary">4.9/5</p>
                  <p className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">User Rating</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary mb-6">Why Choose FreshCart AI?</h2>
            <p className="text-brand-primary/60 max-w-xl mx-auto">We've combined cutting-edge technology with the freshest produce to redefine your shopping experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Zap className="text-brand-accent" size={32} />,
                title: "AI Recommendations",
                desc: "Our smart AI learns your preferences and suggests the perfect ingredients for your favorite dishes."
              },
              {
                icon: <ShieldCheck className="text-brand-accent" size={32} />,
                title: "Quality Guaranteed",
                desc: "Every item is hand-picked and quality-checked by our experts before it leaves the farm."
              },
              {
                icon: <Truck className="text-brand-accent" size={32} />,
                title: "Express Delivery",
                desc: "Get your groceries delivered to your doorstep in as little as 30 minutes with our express fleet."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[2.5rem] bg-brand-bg border border-brand-primary/5 transition-all"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center soft-shadow mb-8">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-brand-primary mb-4">{feature.title}</h3>
                <p className="text-brand-primary/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden soft-shadow">
                <img
                  src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=1000"
                  alt="Organic Farming"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-accent rounded-full -z-10 opacity-20 blur-3xl" />
            </div>
            <div>
              <span className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.2em] mb-6 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary mb-8">Rooted in Quality, Driven by Innovation</h2>
              <p className="text-lg text-brand-primary/60 mb-8 leading-relaxed">
                FreshCart AI started with a simple mission: to make high-quality, organic produce accessible to everyone through the power of technology. We partner directly with local farmers to ensure that every item you receive is as fresh as if you picked it yourself.
              </p>
              <div className="space-y-4 mb-10">
                {['Direct Farm Sourcing', 'Sustainable Packaging', 'Zero Waste Initiative'].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-brand-accent rounded-full flex items-center justify-center">
                      <ShieldCheck size={12} className="text-brand-primary" />
                    </div>
                    <span className="font-bold text-brand-primary">{item}</span>
                  </div>
                ))}
              </div>
              <button className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold hover:bg-brand-accent hover:text-brand-primary transition-all soft-shadow">
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-brand-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Get in Touch</h2>
              <p className="text-white/60 mb-12 text-lg">Have questions? We're here to help. Reach out to our team anytime.</p>

              <div className="space-y-8">
                <div className="flex items-center space-x-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                    <Mail className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Email Us</p>
                    <p className="text-xl font-bold">hello@freshcart.ai</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                    <Phone className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Call Us</p>
                    <p className="text-xl font-bold">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                    <MapPin className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Visit Us</p>
                    <p className="text-xl font-bold">123 Fresh Way, Organic Valley</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[3rem] p-12 text-brand-primary">
              <h3 className="text-2xl font-serif font-bold mb-8">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40">Full Name</label>
                    <input type="text" className="w-full bg-brand-bg border-none rounded-2xl p-4 focus:ring-2 ring-brand-accent/20 outline-none" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40">Email Address</label>
                    <input type="email" className="w-full bg-brand-bg border-none rounded-2xl p-4 focus:ring-2 ring-brand-accent/20 outline-none" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40">Message</label>
                  <textarea rows={4} className="w-full bg-brand-bg border-none rounded-2xl p-4 focus:ring-2 ring-brand-accent/20 outline-none resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <button className="w-full bg-brand-primary text-white py-5 rounded-full font-bold hover:bg-brand-accent hover:text-brand-primary transition-all soft-shadow">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-brand-bg border-t border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-8">
                <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center">
                  <ShoppingBasket className="text-brand-accent" size={24} />
                </div>
                <span className="text-2xl font-serif font-bold text-brand-primary tracking-tight">FreshCart<span className="text-brand-accent">AI</span></span>
              </div>
              <p className="text-brand-primary/60 max-w-sm mb-8">The future of grocery shopping is here. Experience freshness like never before with our AI-powered platform.</p>
              <div className="flex space-x-4">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-primary hover:bg-brand-accent transition-all soft-shadow">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-serif font-bold text-brand-primary mb-8">Quick Links</h4>
              <ul className="space-y-4">
                {['Shop All', 'AI Mode', 'Features', 'About Us', 'Contact'].map((item) => (
                  <li key={item}><a href="#" className="text-sm font-bold text-brand-primary/60 hover:text-brand-primary transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-brand-primary mb-8">Support</h4>
              <ul className="space-y-4">
                {['Help Center', 'Shipping Info', 'Returns', 'Privacy Policy', 'Terms'].map((item) => (
                  <li key={item}><a href="#" className="text-sm font-bold text-brand-primary/60 hover:text-brand-primary transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-brand-primary/5 flex flex-col md:flex-row justify-between items-center text-brand-primary/40 text-xs font-bold uppercase tracking-widest">
            <p>© 2026 FreshCart AI. All rights reserved.</p>
            <div className="flex space-x-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-brand-primary">Privacy</a>
              <a href="#" className="hover:text-brand-primary">Terms</a>
              <a href="#" className="hover:text-brand-primary">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
