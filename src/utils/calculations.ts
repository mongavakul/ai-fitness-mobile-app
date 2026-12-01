import {
  DietaryPreference,
  FitnessGoal,
  GeneratedFitnessPlan,
  OnboardingData,
} from '../types/user';
import { DailyNutritionTargets, LoggedMeal, MacroBreakdown } from '../types/nutrition';

export const calculateBMI = (weightKg: number, heightCm: number): number => {
  if (heightCm <= 0) {
    return 0;
  }
  const heightM = heightCm / 100;
  return Number((weightKg / (heightM * heightM)).toFixed(1));
};

export const calculateDailyTargets = (
  weightKg: number,
  heightCm: number,
  age: number,
  goal: FitnessGoal,
  weeklyDays: number,
  diet: DietaryPreference,
): DailyNutritionTargets => {
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  const activityFactor = weeklyDays >= 5 ? 1.55 : weeklyDays >= 3 ? 1.42 : 1.3;
  const maintenance = bmr * activityFactor;

  let calorieDelta = 0;
  if (goal === 'weight_loss') {
    calorieDelta = -450;
  } else if (goal === 'muscle_building') {
    calorieDelta = 300;
  } else if (goal === 'half_marathon' || goal === 'marathon') {
    calorieDelta = 250;
  } else if (goal === 'endurance') {
    calorieDelta = 150;
  }

  const calories = Math.max(1500, Math.round((maintenance + calorieDelta) / 10) * 10);

  let proteinPerKg = goal === 'muscle_building' ? 2.1 : goal === 'weight_loss' ? 2.0 : 1.7;
  if (diet === 'high_protein') {
    proteinPerKg += 0.2;
  }
  const protein = Math.round(weightKg * proteinPerKg);

  const fatRatio = diet === 'keto' ? 0.55 : 0.27;
  const fat = Math.round((calories * fatRatio) / 9);
  const carbs = Math.max(40, Math.round((calories - protein * 4 - fat * 9) / 4));
  const waterLiters = Number((Math.max(2.2, weightKg * 0.036)).toFixed(1));

  return { calories, protein, carbs, fat, waterLiters };
};

export const generatePersonalizedPlan = (
  data: OnboardingData,
): GeneratedFitnessPlan => {
  const targets = calculateDailyTargets(
    data.weightKg,
    data.heightCm,
    data.age,
    data.goal,
    data.weeklyDays,
    data.dietaryPreference,
  );

  const planTitles: Record<FitnessGoal, string> = {
    weight_loss: 'Metabolic Burn & Lean Strength',
    muscle_building: 'Hypertrophy Progressive Overload',
    general_fitness: 'Balanced Hybrid Conditioning',
    endurance: 'Aerobic Engine & Threshold Block',
    half_marathon: '12-Week Half-Marathon Blueprint',
    marathon: '16-Week Marathon Peak Protocol',
  };

  const splits: Record<FitnessGoal, string[]> = {
    weight_loss: ['Full Body Metabolic', 'Zone 2 Cardio', 'Upper Power', 'HIIT Conditioning'],
    muscle_building: ['Upper Hypertrophy', 'Lower Strength', 'Push / Pull', 'Core & Mobility'],
    general_fitness: ['Functional Strength', 'Tempo Run', 'Upper & Core', 'Active Recovery'],
    endurance: ['Intervals & VO2', 'Tempo Steady State', 'Runner Strength', 'Long Aerobic'],
    half_marathon: ['Speed Intervals', 'Easy Recovery Run', 'Strength Stability', 'Long Progression'],
    marathon: ['Threshold Cruise', 'Mid-Long Aerobic', 'Mobility & Core', 'Marathon Pace Long'],
  };

  const weightDiff = Math.abs(data.weightKg - data.targetWeightKg);
  const estimatedWeeksToGoal =
    data.goal === 'marathon'
      ? 16
      : data.goal === 'half_marathon'
        ? 12
        : Math.max(6, Math.min(24, Math.round(weightDiff * 2.2) || 8));

  const locationsText = data.workoutLocations.join(' & ');

  return {
    planTitle: planTitles[data.goal],
    dailyCalories: targets.calories,
    proteinGrams: targets.protein,
    carbsGrams: targets.carbs,
    fatGrams: targets.fat,
    weeklyWorkouts: data.weeklyDays,
    focusSplit: splits[data.goal].slice(0, Math.min(4, Math.max(2, data.weeklyDays))),
    estimatedWeeksToGoal,
    aiSummary: `Built for ${data.fullName || 'you'} at ${data.experience} level (${data.weeklyDays}x/week, ${data.sessionMinutes} min via ${locationsText}). Daily ${targets.calories.toLocaleString()} kcal target with ${targets.protein}g protein.`,
  };
};

export const scaleMacros = (macros: MacroBreakdown, multiplier: number): MacroBreakdown => ({
  calories: Math.round(macros.calories * multiplier),
  protein: Math.round(macros.protein * multiplier),
  carbs: Math.round(macros.carbs * multiplier),
  fat: Math.round(macros.fat * multiplier),
});

export const sumMealMacros = (meals: LoggedMeal[]): MacroBreakdown =>
  meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.macros.calories,
      protein: acc.protein + meal.macros.protein,
      carbs: acc.carbs + meal.macros.carbs,
      fat: acc.fat + meal.macros.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );

export const getProgressiveOverloadTip = (
  exerciseName: string,
  previousWeightKg: number,
): string => {
  if (previousWeightKg <= 0) {
    return `Add +2 reps per set on ${exerciseName} compared to last session.`;
  }
  const nextWeight = Number((previousWeightKg + 2.5).toFixed(1));
  return `Progressive overload ready: try ${nextWeight} kg (+2.5 kg) for 8–10 clean reps on ${exerciseName}.`;
};

