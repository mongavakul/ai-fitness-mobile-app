import { AICoachInsightCard, AICoachMessage } from '../types/social';

export const SUGGESTED_COACH_PROMPTS: string[] = [
  'What should I train today?',
  'I am feeling tired.',
  'How can I lose 5 kg?',
  'Optimize my protein & macros',
  'Review my recovery readiness',
];

export const INITIAL_AI_MESSAGES: AICoachMessage[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    text: 'Welcome back, Alex. Your 9-day streak is active and your upper-body recovery score is 92%. Ready for Upper Body Power & Hypertrophy or want to adjust today’s load?',
    timestamp: '9:00 AM',
    recommendedWorkoutId: 'wk-upper-power',
    cardType: 'workout',
    suggestions: [
      'What should I train today?',
      'I am feeling tired.',
      'How can I lose 5 kg?',
    ],
  },
];

export const AI_CONTEXTUAL_CARDS: AICoachInsightCard[] = [
  {
    id: 'card-rec',
    type: 'recommendation',
    title: "Today's Recommendation",
    summary: 'Upper Body Power & Hypertrophy (45 min) — bench +2.5 kg progression unlocked.',
    metric: '92% Ready',
    actionLabel: 'Start Session',
    targetScreen: 'Training',
  },
  {
    id: 'card-recovery',
    type: 'recovery',
    title: 'Recovery Insights',
    summary: 'Lower-body soreness expected post-squats. Prioritize 7.5h sleep and 3.0L hydration.',
    metric: 'HRV Optimal',
    actionLabel: 'Light Mobility',
    targetScreen: 'AICoach',
  },
  {
    id: 'card-training',
    type: 'training',
    title: 'Training Insights',
    summary: 'Weekly lifting volume is up +11% vs last week with 4/4 planned sessions on track.',
    metric: '+11% Vol',
    actionLabel: 'View Plan',
    targetScreen: 'Training',
  },
  {
    id: 'card-nutrition',
    type: 'nutrition',
    title: 'Nutrition Suggestion',
    summary: '116g protein logged so far — add a 40g protein dinner to hit your daily muscle target.',
    metric: '44g Left',
    actionLabel: 'Log Dinner',
    targetScreen: 'Nutrition',
  },
];

