import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Leaf, Users, Globe, Heart, Star } from 'lucide-react';

export const About = () => {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 px-4 bg-brand-primary text-white text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-8"
          >
            Our Mission is <br /> <span className="italic text-brand-accent">Freshness</span>
          </motion.h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            We're on a journey to bridge the gap between local farms and your kitchen table, using technology to ensure quality and sustainability.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden soft-shadow">
                <img 
                  src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000" 
                  alt="Farm" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-brand-accent p-10 rounded-3xl soft-shadow text-brand-primary">
                <p className="text-4xl font-bold mb-1">10+</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-60">Years of Experience</p>
              </div>
            </div>
            <div>
              <span className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.2em] mb-6 block">The Beginning</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary mb-8">It all started with a single organic seed.</h2>
              <div className="space-y-6 text-brand-primary/60 text-lg leading-relaxed">
                <p>
                  Founded in 2016, FreshCart AI was born out of a desire to solve the inconsistency in grocery quality. We saw that while technology was advancing everywhere else, the way we bought our daily essentials remained stagnant and often resulted in poor-quality produce.
                </p>
                <p>
                  By combining AI-driven logistics with direct farm partnerships, we've created a system where freshness isn't just a promise—it's a mathematical certainty.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif font-bold text-brand-primary mb-6">Our Core Values</h2>
            <p className="text-brand-primary/60 max-w-xl mx-auto">These principles guide every decision we make, from the farmers we partner with to the code we write.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Leaf />, title: 'Sustainability', desc: 'We prioritize eco-friendly packaging and zero-waste logistics to protect our planet.' },
              { icon: <ShieldCheck />, title: 'Transparency', desc: 'Know exactly where your food comes from with our farm-to-table tracking system.' },
              { icon: <Users />, title: 'Community', desc: 'We support local farmers and contribute to food security initiatives in our cities.' },
              { icon: <Globe />, title: 'Innovation', desc: 'Using AI to minimize food waste and optimize delivery routes for a better experience.' },
              { icon: <Heart />, title: 'Health First', desc: 'We only sell what we would feed our own families. No compromises on nutrition.' },
              { icon: <Star />, title: 'Excellence', desc: 'Striving for perfection in every delivery, every interaction, and every pixel.' }
            ].map((value, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-brand-bg border border-brand-primary/5">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-accent mb-8 soft-shadow">
                  {value.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-brand-primary mb-4">{value.title}</h3>
                <p className="text-brand-primary/60 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
