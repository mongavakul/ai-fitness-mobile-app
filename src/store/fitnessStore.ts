import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { INITIAL_AI_MESSAGES } from '../mockData/conversations';
import { INITIAL_NOTIFICATIONS } from '../mockData/notifications';
import { generateAIResponse } from '../services/mockAIService';
import { createNotification } from '../services/mockNotificationService';
import { AICoachMessage, NotificationItem } from '../types/social';
import { useAuthStore } from './authStore';
import { useNutritionStore } from './nutritionStore';
import { useWorkoutStore } from './workoutStore';

interface FitnessState {
  stepsToday: number;
  stepsTarget: number;
  caloriesBurnedToday: number;
  waterLiters: number;
  aiMessages: AICoachMessage[];
  isAITyping: boolean;
  notifications: NotificationItem[];
  addWater: (liters: number) => void;
  addSteps: (steps: number) => void;
  addBurnedCalories: (kcal: number) => void;
  sendCoachMessage: (text: string) => Promise<void>;
  clearCoachHistory: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  pushNotification: (
    category: NotificationItem['category'],
    title: string,
    body: string,
    actionLabel?: string,
    targetTab?: string,
  ) => void;
  resetFitnessDemo: () => void;
}

export const useFitnessStore = create<FitnessState>()(
  persist(
    (set) => ({
      stepsToday: 8420,
      stepsTarget: 10000,
      caloriesBurnedToday: 485,
      waterLiters: 2.0,
      aiMessages: INITIAL_AI_MESSAGES,
      isAITyping: false,
      notifications: INITIAL_NOTIFICATIONS,

      addWater: liters =>
        set(state => ({
          waterLiters: Math.max(0, Number((state.waterLiters + liters).toFixed(2))),
        })),

      addSteps: steps =>
        set(state => ({
          stepsToday: state.stepsToday + steps,
          caloriesBurnedToday: state.caloriesBurnedToday + Math.round(steps * 0.04),
        })),

      addBurnedCalories: kcal =>
        set(state => ({
          caloriesBurnedToday: state.caloriesBurnedToday + kcal,
        })),

      sendCoachMessage: async text => {
        const trimmed = text.trim();
        if (!trimmed) {
          return;
        }
        const nowLabel = new Date().toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
        });

        const userMsg: AICoachMessage = {
          id: `msg-u-${Date.now()}`,
          sender: 'user',
          text: trimmed,
          timestamp: nowLabel,
        };

        set(state => ({
          aiMessages: [...state.aiMessages, userMsg],
          isAITyping: true,
        }));

        await new Promise<void>(resolve => setTimeout(() => resolve(), 750));

        const user = useAuthStore.getState().user;
        const recentWorkouts = useWorkoutStore.getState().history;
        const nutrition = useNutritionStore.getState().getTotals();
        const target = useNutritionStore.getState().getTargets().calories;

        const reply = generateAIResponse(trimmed, {
          user,
          recentWorkouts,
          caloriesConsumed: nutrition.calories,
          proteinConsumed: nutrition.protein,
          calorieTarget: target,
        });

        const aiMsg: AICoachMessage = {
          id: `msg-ai-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit',
          }),
          ...reply,
        };

        set(state => ({
          aiMessages: [...state.aiMessages, aiMsg],
          isAITyping: false,
        }));
      },

      clearCoachHistory: () =>
        set({
          aiMessages: INITIAL_AI_MESSAGES,
          isAITyping: false,
        }),

      markNotificationRead: id =>
        set(state => ({
          notifications: state.notifications.map(n =>
            n.id === id ? { ...n, read: true } : n,
          ),
        })),

      markAllNotificationsRead: () =>
        set(state => ({
          notifications: state.notifications.map(n => ({ ...n, read: true })),
        })),

      pushNotification: (category, title, body, actionLabel, targetTab) =>
        set(state => ({
          notifications: [
            createNotification(category, title, body, actionLabel, targetTab),
            ...state.notifications,
          ],
        })),

      resetFitnessDemo: () =>
        set({
          stepsToday: 8420,
          stepsTarget: 10000,
          caloriesBurnedToday: 485,
          waterLiters: 2.0,
          aiMessages: INITIAL_AI_MESSAGES,
          isAITyping: false,
          notifications: INITIAL_NOTIFICATIONS,
        }),
    }),
    {
      name: 'vitalfit-fitness-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        stepsToday: state.stepsToday,
        stepsTarget: state.stepsTarget,
        caloriesBurnedToday: state.caloriesBurnedToday,
        waterLiters: state.waterLiters,
        aiMessages: state.aiMessages,
        notifications: state.notifications,
      }),
    },
  ),
);
