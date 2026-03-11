import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBasket, Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useCartStore } from '../store';

export const Auth = () => {
  const [isLogin, setIsLogin] = React.useState(true);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({});
  const navigate = useNavigate();
  const { login } = useCartStore();

  const validateEmail = (val: string) => {
    if (!val) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) return 'Please enter a valid email address';
    return '';
  };

  const validatePassword = (val: string) => {
    if (!val) return 'Password is required';
    if (val.length < 8) return 'Password must be at least 8 characters';
    return '';
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEmail(val);
    setErrors(prev => ({ ...prev, email: validateEmail(val) }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPassword(val);
    setErrors(prev => ({ ...prev, password: validatePassword(val) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);

    if (emailErr || passwordErr) {
      setErrors({ email: emailErr, password: passwordErr });
      return;
    }

    login();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-4">
      <div className="max-w-6xl w-full bg-white rounded-[3rem] overflow-hidden soft-shadow flex flex-col md:flex-row min-h-[750px]">
        {/* Left Side - Form */}
        <div className="w-full md:w-1/2 p-12 md:p-20 flex flex-col justify-center order-2 md:order-1">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-12">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={isLogin ? 'login-header' : 'signup-header'}
              >
                <h1 className="text-4xl font-serif font-bold text-brand-primary mb-2">
                  {isLogin ? 'Welcome Back' : 'Create Account'}
                </h1>
                <p className="text-brand-primary/40 text-sm font-medium">
                  {isLogin ? 'Enter your details to access your account' : 'Join us today and start your fresh journey'}
                </p>
              </motion.div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40">Full Name</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      required
                      className="w-full bg-brand-bg border-none rounded-2xl p-4 pl-12 focus:ring-2 ring-brand-accent/20 outline-none transition-all" 
                      placeholder="John Doe" 
                    />
                    <ShoppingBasket className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/20" size={18} />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40">Email Address</label>
                <div className="relative">
                  <input 
                    type="email" 
                    value={email}
                    onChange={handleEmailChange}
                    required
                    className={`w-full bg-brand-bg border-none rounded-2xl p-4 pl-12 focus:ring-2 outline-none transition-all ${
                      errors.email ? 'ring-2 ring-red-500/50' : 'ring-brand-accent/20'
                    }`} 
                    placeholder="john@example.com" 
                  />
                  <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                    errors.email ? 'text-red-500' : 'text-brand-primary/20'
                  }`} size={18} />
                </div>
                {errors.email && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[10px] font-bold text-red-500 uppercase tracking-widest ml-4"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40">Password</label>
                  {isLogin && (
                    <button type="button" className="text-[10px] font-bold uppercase tracking-widest text-brand-accent hover:text-brand-primary transition-colors">
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input 
                    type="password" 
                    value={password}
                    onChange={handlePasswordChange}
                    required
                    className={`w-full bg-brand-bg border-none rounded-2xl p-4 pl-12 focus:ring-2 outline-none transition-all ${
                      errors.password ? 'ring-2 ring-red-500/50' : 'ring-brand-accent/20'
                    }`} 
                    placeholder="••••••••" 
                  />
                  <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                    errors.password ? 'text-red-500' : 'text-brand-primary/20'
                  }`} size={18} />
                </div>
                {errors.password && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[10px] font-bold text-red-500 uppercase tracking-widest ml-4"
                  >
                    {errors.password}
                  </motion.p>
                )}
              </div>

              <button 
                type="submit"
                className="w-full bg-brand-primary text-white py-5 rounded-full font-bold hover:bg-brand-accent hover:text-brand-primary transition-all soft-shadow flex items-center justify-center space-x-3"
              >
                <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                <ArrowRight size={20} />
              </button>
            </form>

            <div className="mt-10">
              <div className="relative flex items-center justify-center mb-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-brand-primary/5"></div>
                </div>
                <span className="relative px-4 bg-white text-[10px] font-bold uppercase tracking-widest text-brand-primary/20">Or continue with</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center space-x-3 bg-brand-bg hover:bg-brand-primary/5 py-4 rounded-2xl transition-all border border-brand-primary/5">
                  <Chrome size={20} className="text-brand-primary" />
                  <span className="text-sm font-bold text-brand-primary">Google</span>
                </button>
                <button className="flex items-center justify-center space-x-3 bg-brand-bg hover:bg-brand-primary/5 py-4 rounded-2xl transition-all border border-brand-primary/5">
                  <Github size={20} className="text-brand-primary" />
                  <span className="text-sm font-bold text-brand-primary">GitHub</span>
                </button>
              </div>
            </div>

            <p className="mt-12 text-center text-sm font-medium text-brand-primary/40">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-brand-accent font-bold hover:underline"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>

        {/* Right Side - Visual Cover */}
        <div className="hidden md:flex md:w-1/2 bg-brand-primary p-16 flex-col justify-between relative overflow-hidden order-1 md:order-2">
          {/* Background Image with Premium Overlay */}
          <div className="absolute inset-0 z-0">
            <motion.img 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ 
                scale: [1.1, 1.12, 1.1],
                opacity: 0.4,
                x: [0, -15, 0],
              }}
              transition={{ 
                duration: 25, 
                repeat: Infinity, 
                ease: "linear",
                opacity: { duration: 2 }
              }}
              src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=2000" 
              alt="Premium Organic Produce" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Grain Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/60 to-transparent" />
            <div className="absolute inset-0 bg-brand-primary/10 backdrop-blur-[1px]" />
          </div>

          <div className="relative z-10">
            <Link to="/" className="flex items-center space-x-3 mb-16 group">
              <motion.div 
                whileHover={{ rotate: -10, scale: 1.1 }}
                className="w-14 h-14 bg-white rounded-[1.25rem] flex items-center justify-center shadow-2xl transition-transform"
              >
                <ShoppingBasket className="text-brand-primary" size={32} />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold text-white tracking-tight leading-none">FreshCart<span className="text-brand-accent">AI</span></span>
                <span className="text-[10px] font-bold text-brand-accent uppercase tracking-[0.2em] mt-1">Premium Organic</span>
              </div>
            </Link>
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-7xl lg:text-9xl font-serif font-bold text-white mb-10 leading-[0.85] tracking-tighter">
                Nature's <br />
                <span className="text-brand-accent italic">Finest.</span><br />
                Smartly <span className="text-brand-accent italic">Picked.</span>
              </h2>
              <div className="max-w-sm space-y-6">
                <p className="text-white/80 text-xl leading-relaxed font-medium border-l-2 border-brand-accent/50 pl-8">
                  Join a community dedicated to sustainable living and uncompromising quality.
                </p>
                <div className="flex items-center space-x-4 pl-8">
                  <div className="h-px w-12 bg-brand-accent/30" />
                  <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest">Est. 2024</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Decorative Abstract Elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div 
              animate={{ 
                rotate: 360,
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -top-32 -right-32 w-96 h-96 border border-white/5 rounded-full"
            />
            <motion.div 
              animate={{ 
                rotate: -360,
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 -left-48 w-[600px] h-[600px] border border-brand-accent/5 rounded-full"
            />
          </div>

          <div className="relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[2rem] inline-flex items-center space-x-8"
            >
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <motion.img 
                    key={i} 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4 + (i * 0.1) }}
                    src={`https://i.pravatar.cc/100?u=${i + 60}`} 
                    className="w-12 h-12 rounded-full border-4 border-brand-primary shadow-2xl object-cover" 
                    alt="User" 
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div className="pr-4">
                <p className="text-white font-bold text-xl leading-none">2,400+</p>
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mt-1">Conscious Shoppers</p>
              </div>
            </motion.div>
          </div>

          {/* Sophisticated Glows */}
          <div className="absolute -bottom-60 -right-60 w-[700px] h-[700px] bg-brand-accent/10 rounded-full blur-[150px]" />
          <div className="absolute -top-60 -left-60 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px]" />
        </div>
      </div>
    </div>

  );
};
