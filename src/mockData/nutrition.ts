import { AIScanPreset, FoodItem, LoggedMeal } from '../types/nutrition';

export const FOOD_DATABASE: FoodItem[] = [
  {
    id: 'food-oats',
    name: 'Protein Overnight Oats & Berries',
    servingLabel: '1 bowl (320 g)',
    categoryHint: 'breakfast',
    macros: { calories: 420, protein: 34, carbs: 52, fat: 9 },
  },
  {
    id: 'food-eggs-toast',
    name: 'Scrambled Eggs & Sourdough Avocado',
    servingLabel: '3 eggs + 2 slices',
    categoryHint: 'breakfast',
    macros: { calories: 510, protein: 28, carbs: 38, fat: 26 },
  },
  {
    id: 'food-chicken-bowl',
    name: 'Grilled Chicken Quinoa Power Bowl',
    servingLabel: '1 bowl (440 g)',
    categoryHint: 'lunch',
    macros: { calories: 610, protein: 52, carbs: 58, fat: 17 },
  },
  {
    id: 'food-salmon-rice',
    name: 'Teriyaki Salmon, Jasmine Rice & Greens',
    servingLabel: '1 plate (460 g)',
    categoryHint: 'dinner',
    macros: { calories: 670, protein: 46, carbs: 64, fat: 24 },
  },
  {
    id: 'food-steak-sweetpotato',
    name: 'Lean Sirloin Steak & Roasted Sweet Potato',
    servingLabel: '1 plate (420 g)',
    categoryHint: 'dinner',
    macros: { calories: 620, protein: 49, carbs: 48, fat: 23 },
  },
  {
    id: 'food-greek-yogurt',
    name: 'Greek Yogurt, Whey & Almonds',
    servingLabel: '1 cup (240 g)',
    categoryHint: 'snacks',
    macros: { calories: 290, protein: 30, carbs: 16, fat: 11 },
  },
  {
    id: 'food-protein-shake',
    name: 'Double Whey Isolate Shake & Banana',
    servingLabel: '1 shaker (400 ml)',
    categoryHint: 'snacks',
    macros: { calories: 330, protein: 42, carbs: 32, fat: 3 },
  },
  {
    id: 'food-turkey-wrap',
    name: 'Smoked Turkey & Hummus Wholegrain Wrap',
    servingLabel: '1 wrap (280 g)',
    categoryHint: 'lunch',
    macros: { calories: 460, protein: 36, carbs: 44, fat: 14 },
  },
];

export const INITIAL_LOGGED_MEALS: LoggedMeal[] = [
  {
    id: 'meal-1',
    name: 'Protein Overnight Oats & Berries',
    category: 'breakfast',
    servingLabel: '1 bowl (320 g)',
    quantityMultiplier: 1,
    macros: { calories: 420, protein: 34, carbs: 52, fat: 9 },
    loggedAt: '8:15 AM',
    source: 'manual',
  },
  {
    id: 'meal-2',
    name: 'Grilled Chicken Quinoa Power Bowl',
    category: 'lunch',
    servingLabel: '1 bowl (440 g)',
    quantityMultiplier: 1,
    macros: { calories: 610, protein: 52, carbs: 58, fat: 17 },
    loggedAt: '1:10 PM',
    source: 'ai_scan',
    confidence: 0.96,
  },
  {
    id: 'meal-3',
    name: 'Greek Yogurt, Whey & Almonds',
    category: 'snacks',
    servingLabel: '1 cup (240 g)',
    quantityMultiplier: 1,
    macros: { calories: 290, protein: 30, carbs: 16, fat: 11 },
    loggedAt: '4:25 PM',
    source: 'manual',
  },
];

export const AI_SCAN_PRESETS: AIScanPreset[] = [
  {
    id: 'scan-salmon',
    label: 'Salmon Avocado Poke Bowl',
    description: 'Wild salmon, sushi rice, edamame, avocado & sesame',
    imageTag: 'AI Vision • Bowl Detection',
    suggestedCategory: 'dinner',
    aiTip: 'High omega-3 fats + 44g bioavailable protein — ideal post-training dinner.',
    detectedItems: [
      {
        name: 'Wild Atlantic Salmon (170 g)',
        servingLabel: '170 g fillet',
        confidence: 0.97,
        macros: { calories: 350, protein: 36, carbs: 0, fat: 22 },
      },
      {
        name: 'Steamed Jasmine Rice & Edamame',
        servingLabel: '180 g portion',
        confidence: 0.94,
        macros: { calories: 245, protein: 9, carbs: 46, fat: 2 },
      },
      {
        name: 'Sliced Avocado & Sesame Dressing',
        servingLabel: '60 g',
        confidence: 0.91,
        macros: { calories: 115, protein: 2, carbs: 5, fat: 10 },
      },
    ],
  },
  {
    id: 'scan-steak',
    label: 'Sirloin Steak & Sweet Potato',
    description: 'Chargrilled sirloin, roasted sweet potato & asparagus',
    imageTag: 'AI Vision • Plate Segmentation',
    suggestedCategory: 'dinner',
    aiTip: 'Strong glycogen replenishment & iron boost for tomorrow’s strength block.',
    detectedItems: [
      {
        name: 'Lean Sirloin Steak (200 g)',
        servingLabel: '200 g grilled',
        confidence: 0.96,
        macros: { calories: 380, protein: 46, carbs: 0, fat: 20 },
      },
      {
        name: 'Roasted Sweet Potato & Asparagus',
        servingLabel: '220 g side',
        confidence: 0.93,
        macros: { calories: 240, protein: 5, carbs: 48, fat: 3 },
      },
    ],
  },
  {
    id: 'scan-acai',
    label: 'Whey Protein Smoothie Bowl',
    description: 'Banana, whey isolate, granola, chia & blueberries',
    imageTag: 'AI Vision • Macro Estimator',
    suggestedCategory: 'breakfast',
    aiTip: 'Fast-digesting carbs + 36g protein for pre-workout energy.',
    detectedItems: [
      {
        name: 'Whey Isolate & Berry Base',
        servingLabel: '300 ml blend',
        confidence: 0.95,
        macros: { calories: 280, protein: 34, carbs: 32, fat: 2 },
      },
      {
        name: 'Toasted Granola & Chia Topping',
        servingLabel: '45 g topping',
        confidence: 0.89,
        macros: { calories: 170, protein: 4, carbs: 24, fat: 6 },
      },
    ],
  },
];

