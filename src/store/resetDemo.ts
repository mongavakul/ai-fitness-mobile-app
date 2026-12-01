import { useAuthStore } from './authStore';
import { useFitnessStore } from './fitnessStore';
import { useNutritionStore } from './nutritionStore';
import { useSettingsStore } from './settingsStore';
import { useSocialStore } from './socialStore';
import { useWorkoutStore } from './workoutStore';

export const resetAllDemoData = () => {
  useAuthStore.getState().resetAuthDemo();
  useFitnessStore.getState().resetFitnessDemo();
  useWorkoutStore.getState().resetWorkoutDemo();
  useNutritionStore.getState().resetNutritionDemo();
  useSocialStore.getState().resetSocialDemo();
  useSettingsStore.getState().resetSettingsDemo();
};

