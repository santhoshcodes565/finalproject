import React from 'react';
import { Check, CreditCard, Truck, MapPin, Clock, ArrowRight, ChevronRight, Banknote, Smartphone } from 'lucide-react';
import { useCartStore } from '../store';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export const Checkout = () => {
  const [step, setStep] = React.useState(1);
  const { cart, totalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = React.useState(false);
  const [orderNumber, setOrderNumber] = React.useState('');
  const [selectedSlot, setSelectedSlot] = React.useState(0);
  const [selectedPayment, setSelectedPayment] = React.useState('cod');

  // Form state
  const [form, setForm] = React.useState({
    fullName: '', phone: '', addressLine1: '', city: '', pincode: ''
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^\+?\d{10,13}$/.test(form.phone.replace(/\s+/g, ''))) errs.phone = 'Enter a valid phone number';
    if (!form.addressLine1.trim()) errs.addressLine1 = 'Address is required';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.pincode.trim()) errs.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(form.pincode.trim())) errs.pincode = 'Enter a valid 6-digit pincode';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    const num = `FC-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(num);
    setTimeout(() => {
      clearCart();
      navigate('/order-tracking');
    }, 3000);
  };

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-24 h-24 bg-brand-primary text-white rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <Check size={48} />
        </motion.div>
        <h1 className="text-4xl font-serif font-bold text-brand-primary mb-4">Order Placed! 🎉</h1>
        <p className="text-brand-primary/60 text-lg mb-2">Your order <strong>{orderNumber}</strong> has been confirmed.</p>
        <p className="text-brand-primary/40 mb-8">Redirecting to order tracking...</p>
        <div className="w-16 h-1 bg-brand-accent rounded-full mx-auto animate-pulse" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-16">
        <div className="flex-1">
          {/* Progress Bar */}
          <div className="flex items-center justify-between mb-16 max-w-md mx-auto">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= s ? 'bg-brand-primary text-white' : 'bg-brand-bg text-brand-primary/20'
                    }`}>
                    {step > s ? <Check size={18} /> : s}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest mt-2 ${step >= s ? 'text-brand-primary' : 'text-brand-primary/20'
                    }`}>
                    {s === 1 && 'Address'}
                    {s === 2 && 'Delivery'}
                    {s === 3 && 'Payment'}
                  </span>
                </div>
                {s < 3 && (
                  <div className={`flex-1 h-1 mx-4 rounded-full ${step > s ? 'bg-brand-primary' : 'bg-brand-bg'
                    }`} />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Step Content */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[2.5rem] soft-shadow"
          >
            {step === 1 && (
              <div className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-brand-primary">Delivery Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Full Name *</label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={`w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 ${errors.fullName ? 'ring-2 ring-red-500/50' : ''}`}
                      placeholder="John Doe"
                    />
                    {errors.fullName && <p className="text-[#E85D3A] text-xs ml-2">{errors.fullName}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Phone Number *</label>
                    <input
                      type="text"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={`w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 ${errors.phone ? 'ring-2 ring-red-500/50' : ''}`}
                      placeholder="+91 98765 43210"
                    />
                    {errors.phone && <p className="text-[#E85D3A] text-xs ml-2">{errors.phone}</p>}
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Address Line 1 *</label>
                    <input
                      type="text"
                      value={form.addressLine1}
                      onChange={(e) => setForm({ ...form, addressLine1: e.target.value })}
                      className={`w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 ${errors.addressLine1 ? 'ring-2 ring-red-500/50' : ''}`}
                      placeholder="123, Green Valley Apartments"
                    />
                    {errors.addressLine1 && <p className="text-[#E85D3A] text-xs ml-2">{errors.addressLine1}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">City *</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className={`w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 ${errors.city ? 'ring-2 ring-red-500/50' : ''}`}
                      placeholder="Bangalore"
                    />
                    {errors.city && <p className="text-[#E85D3A] text-xs ml-2">{errors.city}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Pincode *</label>
                    <input
                      type="text"
                      value={form.pincode}
                      onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                      className={`w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 ${errors.pincode ? 'ring-2 ring-red-500/50' : ''}`}
                      placeholder="560001"
                    />
                    {errors.pincode && <p className="text-[#E85D3A] text-xs ml-2">{errors.pincode}</p>}
                  </div>
                </div>
                <button
                  onClick={() => { if (validateStep1()) setStep(2); }}
                  className="w-full bg-brand-primary text-white py-5 rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-brand-accent hover:text-brand-primary transition-all"
                >
                  <span>Continue to Delivery</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-brand-primary">Delivery Time</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { time: 'Today, 2:00 PM - 4:00 PM', price: '₹40' },
                    { time: 'Today, 6:00 PM - 8:00 PM', price: '₹40' },
                    { time: 'Tomorrow, 8:00 AM - 10:00 AM', price: '₹20' },
                    { time: 'Tomorrow, 10:00 AM - 12:00 PM', price: '₹20' },
                  ].map((slot, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSlot(i)}
                      className={`p-6 rounded-2xl border-2 text-left transition-all ${selectedSlot === i ? 'border-brand-primary bg-brand-primary/5' : 'border-brand-bg hover:border-brand-primary/20'
                        }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <Clock size={18} className="text-brand-accent" />
                        <span className="font-bold text-brand-primary">{slot.price}</span>
                      </div>
                      <p className="font-bold text-brand-primary">{slot.time}</p>
                    </button>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <button onClick={() => setStep(1)} className="flex-1 py-5 rounded-full font-bold border-2 border-brand-bg hover:bg-brand-bg transition-all">Back</button>
                  <button onClick={() => setStep(3)} className="flex-[2] bg-brand-primary text-white py-5 rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-brand-accent hover:text-brand-primary transition-all">
                    <span>Continue to Payment</span>
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-brand-primary">Payment Method</h2>
                <div className="space-y-4">
                  {[
                    { id: 'cod', name: 'Cash on Delivery', icon: <Banknote size={20} /> },
                    { id: 'card', name: 'Credit / Debit Card', icon: <CreditCard size={20} /> },
                    { id: 'upi', name: 'UPI Payment', icon: <Smartphone size={20} /> },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`w-full p-6 rounded-2xl border-2 flex items-center justify-between transition-all ${selectedPayment === method.id
                          ? 'border-brand-primary bg-brand-primary/5'
                          : 'border-brand-bg hover:border-brand-primary/20'
                        }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand-primary soft-shadow">
                          {method.icon}
                        </div>
                        <span className="font-bold text-brand-primary">{method.name}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 transition-all ${selectedPayment === method.id
                          ? 'border-brand-primary bg-brand-primary'
                          : 'border-brand-primary/20'
                        }`}>
                        {selectedPayment === method.id && <Check size={12} className="text-white m-auto" />}
                      </div>
                    </button>
                  ))}
                </div>

                {selectedPayment === 'card' && (
                  <div className="space-y-4 bg-brand-bg p-6 rounded-2xl">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Card Number</label>
                      <input type="text" className="w-full px-6 py-4 bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20" placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Expiry</label>
                        <input type="text" className="w-full px-6 py-4 bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20" placeholder="MM/YY" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">CVV</label>
                        <input type="text" className="w-full px-6 py-4 bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20" placeholder="123" />
                      </div>
                    </div>
                  </div>
                )}

                {selectedPayment === 'upi' && (
                  <div className="space-y-2 bg-brand-bg p-6 rounded-2xl">
                    <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">UPI ID</label>
                    <input type="text" className="w-full px-6 py-4 bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20" placeholder="yourname@paytm" />
                  </div>
                )}

                {selectedPayment === 'cod' && (
                  <div className="bg-brand-bg p-6 rounded-2xl text-center">
                    <p className="text-brand-primary/60">Pay in cash when your order is delivered.</p>
                  </div>
                )}

                <div className="flex space-x-4">
                  <button onClick={() => setStep(2)} className="flex-1 py-5 rounded-full font-bold border-2 border-brand-bg hover:bg-brand-bg transition-all">Back</button>
                  <button onClick={handlePlaceOrder} className="flex-[2] bg-brand-primary text-white py-5 rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-brand-accent hover:text-brand-primary transition-all">
                    <span>Place Order</span>
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Sidebar Summary */}
        <div className="w-full lg:w-96">
          <div className="bg-white p-8 rounded-[2.5rem] soft-shadow sticky top-32">
            <h3 className="text-2xl font-serif font-bold text-brand-primary mb-8">Order Summary</h3>
            <div className="space-y-4 mb-8 max-h-60 overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-brand-primary/60 truncate mr-2">{item.quantity}x {item.name}</span>
                  <span className="font-bold text-brand-primary whitespace-nowrap">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="space-y-4 pt-6 border-t border-brand-bg">
              <div className="flex justify-between text-sm text-brand-primary/60">
                <span>Subtotal</span>
                <span className="font-bold text-brand-primary">₹{totalPrice()}</span>
              </div>
              <div className="flex justify-between text-sm text-brand-primary/60">
                <span>Delivery</span>
                <span className={`font-bold ${totalPrice() >= 500 ? 'text-green-600' : 'text-brand-primary'}`}>
                  {totalPrice() >= 500 ? 'FREE' : '₹40'}
                </span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-brand-bg">
                <span className="text-lg font-serif font-bold text-brand-primary">Total</span>
                <span className="text-2xl font-bold text-brand-primary">₹{totalPrice() + (totalPrice() >= 500 ? 0 : 40)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
