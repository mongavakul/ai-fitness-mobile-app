export const formatNumber = (value: number): string => {
  return Math.round(value).toLocaleString('en-US');
};

export const formatCalories = (calories: number): string => {
  return `${formatNumber(calories)} kcal`;
};

export const formatTimer = (totalSeconds: number): string => {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const formatDurationMinutes = (minutes: number): string => {
  if (minutes < 60) {
    return `${Math.round(minutes)} min`;
  }
  const hrs = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
};

export const formatGoalLabel = (goal: string): string => {
  const map: Record<string, string> = {
    weight_loss: 'Weight Loss',
    muscle_building: 'Muscle Building',
    general_fitness: 'General Fitness',
    endurance: 'Endurance',
    half_marathon: 'Half-Marathon Prep',
    marathon: 'Marathon Prep',
  };
  return map[goal] ?? 'General Fitness';
};

export const formatExperienceLabel = (level: string): string => {
  const map: Record<string, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
  };
  return map[level] ?? 'Intermediate';
};

export const formatDietLabel = (diet: string): string => {
  const map: Record<string, string> = {
    balanced: 'Balanced',
    high_protein: 'High Protein',
    vegetarian: 'Vegetarian',
    vegan: 'Vegan',
    keto: 'Ketogenic',
    mediterranean: 'Mediterranean',
  };
  return map[diet] ?? 'Balanced';
};

export const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) {
    return 'Good morning';
  }
  if (hour < 17) {
    return 'Good afternoon';
  }
  return 'Good evening';
};

