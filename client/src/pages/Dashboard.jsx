import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Activity } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { AIModal } from '../components/AIModal';
import { useStore } from '../store/useStore';

const MacroRing = ({ value, max, label, colorClass, size = 80 }) => {
  const percentage = Math.min((value / max) * 100, 100);
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90 w-full h-full">
          <circle cx={size/2} cy={size/2} r={radius} stroke="currentColor" strokeWidth={strokeWidth} fill="transparent" className="text-white/5" />
          <circle 
            cx={size/2} cy={size/2} r={radius} stroke="currentColor" strokeWidth={strokeWidth} fill="transparent" 
            strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" 
            className={`${colorClass} transition-all duration-1000 ease-out`} 
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-sm font-medium">{value}g</span>
        </div>
      </div>
      <span className="text-xs text-gray-400 font-light tracking-wide">{label}</span>
    </div>
  );
};

export function Dashboard() {
  const { userProfile, dailyLogs, fetchDailyLogs, getDailyTotals } = useStore();
  const [isModalOpen, setModalOpen] = useState(false);

  const dailyTotals = getDailyTotals();

  useEffect(() => {
    fetchDailyLogs();
  }, [fetchDailyLogs]);

  return (
    <div className="min-h-screen pb-32 pt-8 px-4 md:px-8 max-w-5xl mx-auto overflow-hidden">
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} 
        className="flex justify-between items-center mb-10"
      >
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white mb-1">
            Hello, {userProfile.name}.
          </h1>
          <p className="text-gray-400 font-light">Let's crush today's goals.</p>
        </div>
        <div className="w-12 h-12 rounded-full glass border border-white/10 overflow-hidden">
          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userProfile.name}`} alt="Profile" className="w-full h-full object-cover" />
        </div>
      </motion.header>

      {/* Main Bento Grid */}
      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Top Left: Daily Fuel (Large) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
          className="glass rounded-[2rem] p-8 md:col-span-2 flex flex-col justify-between"
        >
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-xl font-medium text-white mb-1">Daily Fuel</h2>
              <p className="text-gray-400 font-light text-sm">Remaining Macros</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-semibold text-brand-lime">{userProfile.macros.calories - dailyTotals.calories}</span>
              <span className="text-gray-500 font-light text-sm ml-1">/ {userProfile.macros.calories} kcal</span>
            </div>
          </div>
          
          <div className="flex justify-around items-center">
            <MacroRing value={dailyTotals.protein} max={userProfile.macros.protein} label="PROTEIN" colorClass="text-brand-lime" />
            <MacroRing value={dailyTotals.carbs} max={userProfile.macros.carbs} label="CARBS" colorClass="text-blue-400" />
            <MacroRing value={dailyTotals.fats} max={userProfile.macros.fats} label="FATS" colorClass="text-orange-400" />
          </div>
        </motion.div>

        {/* Top Right: Quick Action (Small) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
          className="glass rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-white/5 transition-colors group"
          onClick={() => setModalOpen(true)}
        >
          <div className="w-16 h-16 rounded-full bg-brand-lime text-black flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus size={32} strokeWidth={1.5} />
          </div>
          <span className="font-medium text-gray-300">Quick Log</span>
        </motion.div>

        {/* Bottom: Recent Activity (Full Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass rounded-[2rem] p-8 md:col-span-3 min-h-[250px]"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-medium text-white flex items-center gap-2">
              <Activity size={20} className="text-brand-lime" strokeWidth={1.5}/> Recent Activity
            </h2>
            <button className="text-sm text-brand-lime hover:underline font-light">View All</button>
          </div>
          
          <div className="space-y-4">
            {dailyLogs.length === 0 ? (
               <p className="text-gray-500 font-light text-center py-8">No activity logged today yet.</p>
            ) : dailyLogs.map((log, i) => (
              <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-white/5 border border-white/5">
                <div>
                  <h3 className="font-medium text-gray-200">{log.title}</h3>
                  <p className="text-sm text-gray-500 font-light mt-1">{log.type === 'workout' ? 'Workout' : 'Meal'} • {log.time || 'Just now'}</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-medium text-brand-lime">
                    {log.type === 'workout' ? '-' : '+'}{log.calories}
                  </span>
                  <span className="text-xs text-gray-500 ml-1">kcal</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </main>

      <AIModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
      <Navigation />
    </div>
  );
}
