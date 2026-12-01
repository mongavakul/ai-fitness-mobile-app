import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { INITIAL_LOGGED_MEALS } from '../mockData/nutrition';
import {
  DailyNutritionTargets,
  LoggedMeal,
  MacroBreakdown,
  MealCategory,
} from '../types/nutrition';
import { calculateDailyTargets, scaleMacros, sumMealMacros } from '../utils/calculations';
import { useAuthStore } from './authStore';

interface NutritionState {
  meals: LoggedMeal[];
  getTargets: () => DailyNutritionTargets;
  getTotals: () => MacroBreakdown;
  logMeal: (meal: {
    name: string;
    category: MealCategory;
    servingLabel: string;
    quantityMultiplier: number;
    baseMacros: MacroBreakdown;
    source: 'manual' | 'ai_scan';
    confidence?: number;
  }) => LoggedMeal;
  updateMealQuantity: (mealId: string, multiplier: number) => void;
  deleteMeal: (mealId: string) => void;
  resetNutritionDemo: () => void;
}

export const useNutritionStore = create<NutritionState>()(
  persist(
    (set, get) => ({
      meals: INITIAL_LOGGED_MEALS,

      getTargets: () => {
        const user = useAuthStore.getState().user;
        return calculateDailyTargets(
          user.weightKg,
          user.heightCm,
          user.age,
          user.goal,
          user.weeklyDays,
          user.dietaryPreference,
        );
      },

      getTotals: () => sumMealMacros(get().meals),

      logMeal: input => {
        const newMeal: LoggedMeal = {
          id: `meal-${Date.now()}`,
          name: input.name,
          category: input.category,
          servingLabel: input.servingLabel,
          quantityMultiplier: input.quantityMultiplier,
          macros: scaleMacros(input.baseMacros, input.quantityMultiplier),
          loggedAt: new Date().toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit',
          }),
          source: input.source,
          confidence: input.confidence,
        };
        set(state => ({ meals: [newMeal, ...state.meals] }));
        return newMeal;
      },

      updateMealQuantity: (mealId, multiplier) =>
        set(state => ({
          meals: state.meals.map(meal => {
            if (meal.id !== mealId) {
              return meal;
            }
            const safeMult = Math.max(0.5, multiplier);
            const ratio = safeMult / meal.quantityMultiplier;
            return {
              ...meal,
              quantityMultiplier: safeMult,
              macros: scaleMacros(meal.macros, ratio),
            };
          }),
        })),

      deleteMeal: mealId =>
        set(state => ({
          meals: state.meals.filter(m => m.id !== mealId),
        })),

      resetNutritionDemo: () => set({ meals: INITIAL_LOGGED_MEALS }),
    }),
    {
      name: 'vitalfit-nutrition-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

