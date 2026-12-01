import { AI_SCAN_PRESETS, FOOD_DATABASE } from '../mockData/nutrition';
import { AIScanPreset, FoodItem } from '../types/nutrition';

export const simulateMealScan = async (presetId?: string): Promise<AIScanPreset> => {
  await new Promise<void>(resolve => setTimeout(() => resolve(), 1100));
  if (presetId) {
    const match = AI_SCAN_PRESETS.find(p => p.id === presetId);
    if (match) {
      return match;
    }
  }
  const index = Math.floor(Math.random() * AI_SCAN_PRESETS.length);
  return AI_SCAN_PRESETS[index];
};

export const searchFoodItems = (query: string): FoodItem[] => {
  const q = query.trim().toLowerCase();
  if (!q) {
    return FOOD_DATABASE;
  }
  return FOOD_DATABASE.filter(
    item =>
      item.name.toLowerCase().includes(q) ||
      item.servingLabel.toLowerCase().includes(q) ||
      (item.categoryHint && item.categoryHint.toLowerCase().includes(q)),
  );
};

