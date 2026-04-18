import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { ArrowRight, Loader2 } from 'lucide-react';

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const { login, register, isAuthLoading } = useStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    let res;
    if (isLogin) {
      res = await login(formData.email, formData.password);
    } else {
      res = await register(formData.name, formData.email, formData.password);
    }

    if (!res.success) {
      setError(res.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass p-8 rounded-[2rem] w-full max-w-md relative overflow-hidden"
      >
        {/* Decorative ambient blur */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-brand-lime/20 rounded-full blur-3xl pointer-events-none" />

        <div className="mb-8 relative z-10">
          <h1 className="text-3xl font-semibold tracking-tight text-white mb-2">
            fitvibe<span className="text-brand-lime">.ai</span>
          </h1>
          <p className="text-gray-400 font-light">
            {isLogin ? "Welcome back. Fuel your goals." : "Join the future of fitness tracking."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <AnimatePresence mode="popLayout">
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-lime/50 transition-colors"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <input
            type="email"
            placeholder="Email Address"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-lime/50 transition-colors"
          />

          <input
            type="password"
            placeholder="Password"
            required
            minLength={6}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-lime/50 transition-colors"
          />

          {error && (
            <p className="text-red-400 text-sm font-medium pt-1">{error}</p>
          )}

          <button
            type="submit"
            disabled={isAuthLoading}
            className="w-full mt-4 flex items-center justify-center gap-2 bg-brand-lime text-black p-4 rounded-xl font-medium hover:bg-brand-lime/90 disabled:opacity-50 transition-all group"
          >
            {isAuthLoading ? (
               <Loader2 className="animate-spin" size={20} />
            ) : (
               <>
                 {isLogin ? "Sign In" : "Create Account"}
                 <ArrowRight size={18} strokeWidth={2} className="group-hover:translate-x-1 transition-transform" />
               </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center relative z-10">
          <button 
            onClick={() => { setIsLogin(!isLogin); setError(null); }}
            className="text-gray-400 font-light hover:text-white transition-colors"
          >
            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
