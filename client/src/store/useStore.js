import { create } from 'zustand';
import api from '../services/api';

export const useStore = create((set, get) => ({
  // Auth State (Bypassed for MVP Testing)
  isAuthenticated: true,
  isAuthLoading: false,
  
  userProfile: {
    name: 'Rajesh',
    goal: 'Build Muscle',
    macros: { protein: 150, carbs: 200, fats: 65, calories: 2000 },
  },
  
  dailyLogs: [],
  isAILoading: false,

  setDailyLogs: (logs) => set({ dailyLogs: logs }),
  addLog: (log) => set((state) => ({ dailyLogs: [log, ...state.dailyLogs] })),
  setAILoading: (loading) => set({ isAILoading: loading }),

  // --- Auth Actions ---
  login: async (email, password) => {
    set({ isAuthLoading: true });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      set({ 
        isAuthenticated: true, 
        userProfile: { 
           name: data.user.name, 
           goal: data.user.fitnessGoal,
           macros: data.user.targetMacros 
        },
        isAuthLoading: false 
      });
      get().fetchDailyLogs();
      return { success: true };
    } catch (error) {
      set({ isAuthLoading: false });
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  },

  register: async (name, email, password) => {
    set({ isAuthLoading: true });
    try {
      const { data } = await api.post('/auth/register', { 
        name, email, password, 
        fitnessGoal: 'maintain', 
        targetMacros: { calories: 2000, protein: 150, carbs: 200, fats: 65 } 
      });
      localStorage.setItem('token', data.token);
      set({ 
        isAuthenticated: true, 
        userProfile: { 
           name: data.user.name, 
           goal: data.user.fitnessGoal,
           macros: data.user.targetMacros 
        },
        isAuthLoading: false 
      });
      return { success: true };
    } catch (error) {
      set({ isAuthLoading: false });
      const errs = error.response?.data?.errors;
      let msg = error.response?.data?.message || 'Registration failed';
      if(errs && errs.length > 0) msg = errs[0].msg;
      return { success: false, message: msg };
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ isAuthenticated: false, dailyLogs: [] });
  },
  
  // --- Data Actions ---
  fetchDailyLogs: async () => {
    if (!get().isAuthenticated) return;
    try {
      const response = await api.get('/logs');
      set({ dailyLogs: response.data });
    } catch (error) {
      console.error("Failed to fetch logs.", error);
    }
  },

  getDailyTotals: () => {
    const { dailyLogs } = get();
    return dailyLogs.reduce((acc, log) => {
      const polarity = log.type === 'workout' ? -1 : 1; 
      // Workouts subtract from net calories tracked
      return {
        calories: acc.calories + ((log.calories || 0) * polarity),
        protein: acc.protein + (log.protein || 0),
        carbs: acc.carbs + (log.carbs || 0),
        fats: acc.fats + (log.fats || 0),
      };
    }, { calories: 0, protein: 0, carbs: 0, fats: 0 });
  }
}));
