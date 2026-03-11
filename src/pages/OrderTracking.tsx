import React from 'react';
import { Truck, MapPin, Phone, Check, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const OrderTracking = () => {
  const [timeLeft, setTimeLeft] = React.useState(15 * 60); // 15 minutes

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Arriving Banner */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-brand-primary text-white p-10 rounded-[2.5rem] soft-shadow mb-12 relative overflow-hidden"
      >
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <span className="inline-block bg-brand-accent text-brand-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
              On the way
            </span>
            <h1 className="text-4xl font-serif font-bold mb-2">Arriving in {formatTime(timeLeft)}</h1>
            <p className="text-white/60">Your order #FC-8291 is being delivered by Rahul.</p>
          </div>
          <div className="text-center">
            <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 mb-2">
              <Truck size={40} className="text-brand-accent animate-bounce" />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">Live Tracking</p>
          </div>
        </div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Status Timeline */}
        <div className="md:col-span-2 space-y-10">
          <h2 className="text-2xl font-serif font-bold text-brand-primary mb-8">Order Status</h2>
          <div className="space-y-0">
            {[
              { status: 'Order Placed', time: '2:10 PM', desc: 'We have received your order.', completed: true },
              { status: 'Order Confirmed', time: '2:12 PM', desc: 'Your order has been confirmed.', completed: true },
              { status: 'Picked Up', time: '2:18 PM', desc: 'Rahul has picked up your order.', completed: true },
              { status: 'On the Way', time: '2:20 PM', desc: 'Delivery partner is heading to your location.', active: true },
              { status: 'Delivered', time: 'Est. 2:35 PM', desc: 'Order will be delivered at your doorstep.' },
            ].map((step, i, arr) => (
              <div key={i} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                    step.completed ? 'bg-brand-primary text-white' : 
                    step.active ? 'bg-brand-accent text-brand-primary ring-4 ring-brand-accent/20' : 
                    'bg-brand-bg text-brand-primary/20'
                  }`}>
                    {step.completed ? <Check size={16} /> : <div className={`w-2 h-2 rounded-full ${step.active ? 'bg-brand-primary animate-pulse' : 'bg-current'}`} />}
                  </div>
                  {i < arr.length - 1 && (
                    <div className={`w-1 h-16 -my-1 ${step.completed ? 'bg-brand-primary' : 'bg-brand-bg'}`} />
                  )}
                </div>
                <div className="pb-10">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className={`font-bold ${step.active ? 'text-brand-primary' : 'text-brand-primary/60'}`}>{step.status}</h4>
                    <span className="text-[10px] font-bold text-brand-primary/20 uppercase tracking-widest">{step.time}</span>
                  </div>
                  <p className="text-sm text-brand-primary/40">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Agent Card */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2rem] soft-shadow">
            <h3 className="text-lg font-serif font-bold text-brand-primary mb-6">Delivery Partner</h3>
            <div className="flex items-center gap-4 mb-8">
              <img src="https://i.pravatar.cc/150?u=rahul" className="w-16 h-16 rounded-2xl object-cover" alt="Agent" referrerPolicy="no-referrer" />
              <div>
                <p className="font-bold text-brand-primary">Rahul Sharma</p>
                <div className="flex items-center text-brand-accent">
                  <span className="text-xs font-bold">4.9</span>
                  <ChevronRight size={12} />
                </div>
              </div>
            </div>
            <button className="w-full bg-brand-bg text-brand-primary py-4 rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-brand-primary hover:text-white transition-all">
              <Phone size={18} />
              <span>Call Rahul</span>
            </button>
          </div>

          <div className="bg-white p-8 rounded-[2rem] soft-shadow">
            <h3 className="text-lg font-serif font-bold text-brand-primary mb-6">Delivery Address</h3>
            <div className="flex gap-4">
              <MapPin size={20} className="text-brand-accent flex-shrink-0" />
              <p className="text-sm text-brand-primary/60 leading-relaxed">
                123, Green Valley Apartments, <br />
                Koramangala 4th Block, <br />
                Bangalore - 560034
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
