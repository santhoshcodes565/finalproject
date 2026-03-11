import React from 'react';
import { Package, Calendar, MapPin, ChevronRight, Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../data';

export const OrderHistory = () => {
  const orders = [
    {
      id: 'FC-8291',
      date: 'March 12, 2026',
      status: 'In Transit',
      total: '1,240',
      items: [
        { id: '1', quantity: 1, price: 450 },
        { id: '2', quantity: 2, price: 395 }
      ],
      address: '123, Green Valley, Bangalore'
    },
    {
      id: 'FC-8290',
      date: 'March 05, 2026',
      status: 'Delivered',
      total: '850',
      items: [
        { id: '4', quantity: 1, price: 850 }
      ],
      address: '123, Green Valley, Bangalore'
    },
    {
      id: 'FC-8289',
      date: 'February 28, 2026',
      status: 'Delivered',
      total: '2,100',
      items: [
        { id: '1', quantity: 1, price: 1200 },
        { id: '6', quantity: 1, price: 900 }
      ],
      address: '123, Green Valley, Bangalore'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-serif font-bold text-brand-primary">Order History</h1>
          <p className="text-brand-primary/40 font-bold text-xs uppercase tracking-widest mt-2">Manage and track your past orders</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search orders..."
              className="pl-10 pr-6 py-3 bg-white rounded-full soft-shadow text-sm focus:outline-none w-64"
            />
            <Search className="absolute left-4 top-3.5 text-brand-primary/20" size={16} />
          </div>
          <button className="p-3 bg-white rounded-full soft-shadow text-brand-primary hover:text-brand-accent transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="space-y-8">
        {orders.map((order, idx) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-[2.5rem] soft-shadow overflow-hidden border-2 border-transparent hover:border-brand-primary/5 transition-all"
          >
            <div className="p-8">
              {/* Order Header */}
              <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-bg rounded-2xl flex items-center justify-center text-brand-primary">
                    <Package size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-primary text-lg">Order #{order.id}</h3>
                    <div className="flex items-center space-x-3 text-brand-primary/40 text-xs font-bold uppercase tracking-widest mt-1">
                      <div className="flex items-center space-x-1">
                        <Calendar size={12} />
                        <span>{order.date}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center space-x-1">
                        <MapPin size={12} />
                        <span>{order.address}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${order.status === 'In Transit'
                      ? 'bg-brand-accent/10 text-brand-accent'
                      : 'bg-brand-primary/10 text-brand-primary'
                    }`}>
                    {order.status}
                  </span>
                  <button className="p-2 hover:bg-brand-bg rounded-full transition-colors">
                    <ChevronRight size={20} className="text-brand-primary/20" />
                  </button>
                </div>
              </div>

              {/* Order Items List */}
              <div className="space-y-4 mb-8">
                {order.items.map((item, i) => {
                  const product = PRODUCTS.find(p => p.id === item.id) || PRODUCTS[0];
                  return (
                    <div key={i} className="flex items-center justify-between py-4 border-b border-brand-bg last:border-0">
                      <div className="flex items-center space-x-4">
                        <img
                          src={product.image}
                          className="w-16 h-16 rounded-2xl object-cover shadow-sm"
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const target = e.currentTarget;
                            target.onerror = null;
                            target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
                          }}
                        />
                        <div>
                          <h4 className="font-bold text-brand-primary text-sm">{product.name}</h4>
                          <p className="text-xs text-brand-primary/40 font-bold uppercase tracking-widest mt-1">
                            Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-brand-primary text-sm">₹{item.price}</p>
                        <p className="text-[10px] text-brand-primary/40 font-bold uppercase tracking-widest">Per Unit</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Footer Info */}
              <div className="flex items-center justify-between pt-6 border-t border-brand-bg">
                <div className="flex items-center space-x-6">
                  <div className="flex flex-col">
                    <p className="text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest mb-1">Payment</p>
                    <p className="text-xs font-bold text-brand-primary">Cash on Delivery</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest mb-1">Total Amount</p>
                  <p className="text-2xl font-bold text-brand-primary">₹{order.total}</p>
                </div>
              </div>
            </div>

            <div className="bg-brand-bg/50 px-8 py-4 flex justify-between items-center">
              <div className="flex space-x-6">
                <button className="text-xs font-bold text-brand-primary/60 hover:text-brand-primary transition-colors">Track Order</button>
                <button className="text-xs font-bold text-brand-primary/60 hover:text-brand-primary transition-colors">Download Invoice</button>
              </div>
              <button className="text-xs font-bold text-brand-accent hover:underline">Reorder Items</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
