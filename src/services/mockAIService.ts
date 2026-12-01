import { AICoachMessage } from '../types/social';
import { UserProfile } from '../types/user';
import { CompletedWorkout } from '../types/workout';
import { formatGoalLabel } from '../utils/formatters';

interface AIContext {
  user: UserProfile;
  recentWorkouts: CompletedWorkout[];
  caloriesConsumed: number;
  proteinConsumed: number;
  calorieTarget: number;
}

export const generateAIResponse = (
  query: string,
  ctx: AIContext,
): Omit<AICoachMessage, 'id' | 'timestamp'> => {
  const normalized = query.trim().toLowerCase();
  const goalLabel = formatGoalLabel(ctx.user.goal);
  const lastWorkout = ctx.recentWorkouts[0];
  const remainingCalories = Math.max(0, ctx.calorieTarget - ctx.caloriesConsumed);

  if (
    normalized.includes('train today') ||
    normalized.includes('what should i') ||
    normalized.includes('workout') ||
    normalized.includes('recommend')
  ) {
    const recText =
      ctx.user.goal === 'half_marathon' || ctx.user.goal === 'marathon' || ctx.user.goal === 'endurance'
        ? `Based on your ${goalLabel} focus and your recent ${lastWorkout?.title ?? 'training'}, I recommend **VO2 Max & Threshold Intervals** today (38 min) to sharpen aerobic pace without overloading joints.`
        : `Based on your recent training sessions (${lastWorkout ? `last completed: ${lastWorkout.title}` : '4 sessions this week'}) and your **${goalLabel}** goal, I recommend an **Upper Body Power & Hypertrophy** workout today. Your upper-body readiness is 92% and Bench Press is ready for +2.5 kg progression.`;

    return {
      sender: 'ai',
      text: recText,
      recommendedWorkoutId:
        ctx.user.goal === 'half_marathon' || ctx.user.goal === 'marathon' || ctx.user.goal === 'endurance'
          ? 'wk-tempo-intervals'
          : 'wk-upper-power',
      cardType: 'workout',
      suggestions: ['Start this workout', 'I am feeling tired.', 'Optimize my protein & macros'],
    };
  }

  if (
    normalized.includes('tired') ||
    normalized.includes('sore') ||
    normalized.includes('fatigue') ||
    normalized.includes('exhausted') ||
    normalized.includes('recovery')
  ) {
    return {
      sender: 'ai',
      text: `Let's reduce your training intensity today. Consider a light 20-minute recovery session with thoracic mobility, hip openers, and an easy walk — plus aim for +500 ml extra water and 7.5+ hours of sleep tonight so your ${ctx.user.streakDays}-day streak stays sustainable.`,
      recommendedWorkoutId: 'wk-home-metabolic',
      cardType: 'recovery',
      suggestions: ['What should I eat for recovery?', 'What should I train today?', 'How can I lose 5 kg?'],
    };
  }

  if (
    normalized.includes('lose') ||
    normalized.includes('5 kg') ||
    normalized.includes('weight loss') ||
    normalized.includes('fat') ||
    normalized.includes('cut')
  ) {
    const deficitTarget = Math.max(1650, ctx.calorieTarget - 400);
    return {
      sender: 'ai',
      text: `Let's work towards a sustainable 400–450 kcal daily calorie deficit (around **${deficitTarget.toLocaleString()} kcal/day**) paired with 3–4 strength sessions per week to preserve lean muscle and 9,500+ daily steps. At 0.5 kg/week, losing 5 kg takes roughly 10 weeks safely.`,
      cardType: 'progress',
      suggestions: ['Optimize my protein & macros', 'What should I train today?', 'How do I stay consistent?'],
    };
  }

  if (
    normalized.includes('protein') ||
    normalized.includes('macro') ||
    normalized.includes('eat') ||
    normalized.includes('nutrition') ||
    normalized.includes('calorie')
  ) {
    return {
      sender: 'ai',
      text: `You've logged **${ctx.caloriesConsumed.toLocaleString()} kcal** and **${ctx.proteinConsumed}g protein** so far today (${remainingCalories.toLocaleString()} kcal remaining). For your **${goalLabel}** target at ${ctx.user.weightKg} kg, aim for a 40–45g lean protein dinner such as Salmon Avocado Poke Bowl or Sirloin Steak.`,
      cardType: 'nutrition',
      suggestions: ['What should I train today?', 'How can I lose 5 kg?', 'Review my recovery readiness'],
    };
  }

  return {
    sender: 'ai',
    text: `Got it, ${ctx.user.fullName.split(' ')[0]}. Keeping your **${goalLabel}** plan (${ctx.user.experience} • ${ctx.user.weeklyDays}x/week) in mind: you have ${remainingCalories.toLocaleString()} kcal remaining today and ${ctx.recentWorkouts.length} logged sessions in your recent block. Want me to queue your next workout or dial in today's macros?`,
    cardType: 'progress',
    suggestions: ['What should I train today?', 'I am feeling tired.', 'Optimize my protein & macros'],
  };
};

