import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
        <span className="text-[30vw] font-serif font-bold">404</span>
      </div>
      
      <div className="max-w-xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-48 h-48 bg-brand-bg rounded-[3rem] flex items-center justify-center mx-auto mb-12"
        >
          <ShoppingBag size={80} className="text-brand-primary/20" />
        </motion.div>
        
        <h1 className="text-5xl font-serif font-bold text-brand-primary mb-6">Oops! Page Empty</h1>
        <p className="text-brand-primary/60 text-lg mb-12">
          Looks like the page you're looking for has been moved or doesn't exist. Let's get you back to the fresh stuff!
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/" className="w-full sm:w-auto bg-brand-primary text-white px-10 py-5 rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-brand-accent hover:text-brand-primary transition-all soft-shadow">
            <ArrowLeft size={20} />
            <span>Go Back Home</span>
          </Link>
          <Link to="/shop" className="w-full sm:w-auto bg-white text-brand-primary px-10 py-5 rounded-full font-bold flex items-center justify-center hover:bg-brand-bg transition-all">
            <span>Browse Shop</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
