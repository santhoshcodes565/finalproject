import React from 'react';
import { motion } from 'motion/react';
import { Check, X, ArrowRight, Sparkles, Leaf, Truck, ShieldCheck, Clock, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Features = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero */}
      <section className="bg-brand-primary text-white py-32 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-8"
          >
            The Future of <br /> <span className="italic text-brand-accent">Grocery Shopping</span>
          </motion.h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            We've combined the freshest organic produce with powerful AI to create a shopping experience like no other.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 text-8xl">🥦</div>
          <div className="absolute bottom-10 right-10 text-8xl">🍎</div>
          <div className="absolute top-1/2 left-1/4 text-8xl">🥛</div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            { icon: <Sparkles />, title: 'AI Mode', desc: 'Shop for entire dishes in one click. Our AI finds all ingredients for you instantly.' },
            { icon: <Leaf />, title: '100% Organic', desc: 'Every item is sourced from certified organic farms that care about the earth.' },
            { icon: <Truck />, title: '15-Min Delivery', desc: 'Hyper-local fulfillment centers ensure your groceries arrive in record time.' },
            { icon: <ShieldCheck />, title: 'Quality Guarantee', desc: 'Not happy? Instant refund or replacement. We stand by our freshness.' },
            { icon: <Clock />, title: 'Smart Scheduling', desc: 'Choose delivery slots that fit your busy life perfectly.' },
            { icon: <Heart />, title: 'Health Tracking', desc: 'Get insights into your nutritional habits based on your shopping cart.' },
          ].map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[2.5rem] soft-shadow group hover:bg-brand-primary transition-all duration-500"
            >
              <div className="w-16 h-16 bg-brand-bg rounded-2xl flex items-center justify-center text-brand-primary mb-8 group-hover:bg-brand-accent transition-colors">
                {f.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-primary mb-4 group-hover:text-white transition-colors">{f.title}</h3>
              <p className="text-brand-primary/60 group-hover:text-white/60 transition-colors leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-brand-primary mb-4">How we compare</h2>
          <p className="text-brand-primary/60">The difference is in the details.</p>
        </div>
        <div className="bg-white rounded-[3rem] soft-shadow overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-bg">
                <th className="p-10 font-serif text-2xl font-bold text-brand-primary">Features</th>
                <th className="p-10 text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-brand-primary font-bold text-xl">FreshCart AI</span>
                    <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest">Premium</span>
                  </div>
                </th>
                <th className="p-10 text-center text-brand-primary/40 font-bold">Standard Apps</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-bg">
              {[
                { name: 'AI Dish-to-Cart', fc: true, std: false },
                { name: '15-Min Delivery', fc: true, std: false },
                { name: '100% Organic Sourcing', fc: true, std: 'Partial' },
                { name: 'Eco-friendly Packaging', fc: true, std: false },
                { name: 'Instant Quality Refund', fc: true, std: '2-3 Days' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-brand-bg/30 transition-colors">
                  <td className="p-10 font-bold text-brand-primary">{row.name}</td>
                  <td className="p-10 text-center">
                    {row.fc === true ? <Check className="mx-auto text-brand-primary" /> : <span className="font-bold text-sm">{row.fc}</span>}
                  </td>
                  <td className="p-10 text-center">
                    {row.std === false ? <X className="mx-auto text-brand-primary/20" /> : <span className="font-bold text-sm text-brand-primary/40">{row.std}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-accent rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-serif font-bold text-brand-primary mb-8">Ready to eat better?</h2>
            <p className="text-brand-primary/70 text-xl mb-12 max-w-2xl mx-auto">Join thousands of happy customers who have switched to a smarter, healthier way of shopping.</p>
            <Link to="/shop" className="bg-brand-primary text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-white hover:text-brand-primary transition-all inline-flex items-center space-x-4 soft-shadow">
              <span>Get Started Now</span>
              <ArrowRight size={24} />
            </Link>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-primary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        </div>
      </section>
    </div>
  );
};
