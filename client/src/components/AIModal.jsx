import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import api from '../services/api';

export function AIModal({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const { isAILoading, setAILoading, addLog } = useStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setAILoading(true);
    try {
      // Calling Kritik's backend!
      const response = await api.post('/logs', { mealInput: input });
      const newLog = response.data;
      
      addLog(newLog); // Adds the newly saved log to the global state
      setAILoading(false);
      setInput('');
      onClose();
    } catch (error) {
      console.error(error);
      setAILoading(false);
      alert("Failed to hit backend! (Did you start MongoDB, add the Gemini Key, and Login?)");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass border border-white/10 rounded-[2rem] w-full max-w-lg p-6 relative"
            >
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-colors"
              >
                <X size={20} strokeWidth={1.5} />
              </button>

              <div className="mb-6 flex items-center gap-2 text-brand-lime">
                <Sparkles size={24} strokeWidth={1.5} />
                <h2 className="text-xl font-medium text-white tracking-tight">AI Logger</h2>
              </div>

              <form onSubmit={handleSubmit} className="relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="What did you do or eat? e.g., 'I ran 3 miles' or 'Ate 2 eggs'"
                  className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 min-h-[120px] text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-lime/50 transition-colors resize-none"
                  autoFocus
                />
                
                {isAILoading ? (
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-brand-lime font-medium tracking-wide flex items-center gap-2"
                    >
                      <Sparkles size={16} /> Generating Insights...
                    </motion.div>
                  </div>
                ) : null}

                <div className="mt-4 flex justify-end">
                  <button 
                    disabled={!input.trim() || isAILoading}
                    type="submit"
                    className="flex items-center gap-2 bg-brand-lime text-black px-6 py-3 rounded-xl font-medium hover:bg-brand-lime/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Send <Send size={18} strokeWidth={1.5} />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
