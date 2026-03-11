import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Contact = () => {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = React.useState(false);
  const faqs = [
    { q: 'How does AI Mode work?', a: 'AI Mode uses advanced machine learning to analyze dish names and match them with our product catalog. It considers standard recipes and your previous preferences to select the best ingredients for you.' },
    { q: 'What is the delivery time?', a: 'We offer hyper-local delivery within 15-30 minutes for most areas. You can also schedule deliveries for a later time that suits you.' },
    { q: 'Are all products organic?', a: 'Yes, we specialize in 100% certified organic produce. We source directly from farms that follow sustainable and ethical practices.' },
    { q: 'What if I am not happy with the quality?', a: 'We have a "No Questions Asked" refund policy. If any item doesn\'t meet your freshness standards, just let us know through the app for an instant refund or replacement.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl font-serif font-bold text-brand-primary mb-6">We're here to <span className="italic text-brand-accent">help</span></h1>
        <p className="text-brand-primary/60 text-lg">Have a question, feedback, or just want to say hello? Our team is always ready to assist you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-32">
        {[
          { icon: <Mail />, title: 'Email Us', info: 'hello@freshcart.ai', desc: 'We usually respond within 2 hours.' },
          { icon: <Phone />, title: 'Call Us', info: '+91 800 123 4567', desc: 'Available 8 AM - 10 PM daily.' },
          { icon: <MapPin />, title: 'Visit Us', info: 'Koramangala, Bangalore', desc: 'Our main fulfillment center.' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-10 rounded-[2.5rem] soft-shadow text-center">
            <div className="w-16 h-16 bg-brand-bg rounded-2xl flex items-center justify-center text-brand-primary mx-auto mb-8">
              {item.icon}
            </div>
            <h3 className="text-xl font-serif font-bold text-brand-primary mb-2">{item.title}</h3>
            <p className="text-brand-accent font-bold mb-4">{item.info}</p>
            <p className="text-sm text-brand-primary/40">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Contact Form */}
        <div className="bg-white p-12 rounded-[3rem] soft-shadow">
          <h2 className="text-3xl font-serif font-bold text-brand-primary mb-8">Send a Message</h2>
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); setTimeout(() => setFormSubmitted(false), 5000); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Name</label>
                <input type="text" required className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20" placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Email</label>
                <input type="email" required className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20" placeholder="your@email.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Subject</label>
              <select className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 appearance-none">
                <option>General Inquiry</option>
                <option>Order Support</option>
                <option>Product Feedback</option>
                <option>Partnership</option>
                <option>Bug Report</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Message</label>
              <textarea rows={5} required className="w-full px-6 py-4 bg-brand-bg rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 resize-none" placeholder="Tell us more..."></textarea>
            </div>
            {formSubmitted && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-2xl text-sm font-medium flex items-center gap-2">
                <span className="text-lg">✓</span>
                <span>Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.</span>
              </div>
            )}
            <button type="submit" className="w-full bg-brand-primary text-white py-5 rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-brand-accent hover:text-brand-primary transition-all soft-shadow">
              <MessageCircle size={20} />
              <span>Send Message</span>
            </button>
          </form>
        </div>

        {/* FAQ Accordion */}
        <div>
          <h2 className="text-3xl font-serif font-bold text-brand-primary mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-3xl soft-shadow overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-8 flex items-center justify-between text-left"
                >
                  <span className="text-lg font-bold text-brand-primary">{faq.q}</span>
                  <ChevronDown className={`text-brand-accent transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-8 pb-8"
                    >
                      <p className="text-brand-primary/60 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
