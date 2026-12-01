export type MealCategory = 'breakfast' | 'lunch' | 'dinner' | 'snacks';

export interface MacroBreakdown {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodItem {
  id: string;
  name: string;
  servingLabel: string;
  macros: MacroBreakdown;
  categoryHint?: MealCategory;
  tags?: string[];
}

export interface LoggedMeal {
  id: string;
  name: string;
  category: MealCategory;
  servingLabel: string;
  quantityMultiplier: number;
  macros: MacroBreakdown;
  loggedAt: string;
  source: 'manual' | 'ai_scan';
  confidence?: number;
}

export interface AIScanPreset {
  id: string;
  label: string;
  description: string;
  imageTag: string;
  detectedItems: {
    name: string;
    servingLabel: string;
    confidence: number;
    macros: MacroBreakdown;
  }[];
  suggestedCategory: MealCategory;
  aiTip: string;
}

export interface DailyNutritionTargets {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  waterLiters: number;
}

