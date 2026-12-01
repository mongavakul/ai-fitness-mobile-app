export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  plan: 'Free' | 'Pro Annual';
  goal: string;
  streakDays: number;
  workoutsCompleted: number;
  status: 'Active' | 'Paused';
  platform: 'iOS' | 'Android';
  joinedAt: string;
}

export interface AdminChallengeRecord {
  id: string;
  title: string;
  type: 'Group' | 'Individual';
  participants: number;
  completionRate: number;
  daysRemaining: number;
  status: 'Active' | 'Draft' | 'Archived';
}

export interface AdminNotificationCampaign {
  id: string;
  title: string;
  segment: 'All Users' | 'Pro Annual' | 'Free Tier' | 'At-Risk 7d';
  channel: 'Push + In-App' | 'Push Only';
  sentAt: string;
  delivered: number;
  openRate: string;
}

export const ADMIN_KPI = {
  totalUsers: 48290,
  monthlyActiveUsers: 31840,
  dailyActiveUsers: 14620,
  proSubscribers: 9410,
  conversionRate: 19.5,
  mrrUsd: 76420,
  arrUsd: 917040,
  avgWorkoutsWeek: 3.8,
  aiCoachQueriesToday: 42810,
  aiMealScansToday: 18940,
  estimatedDailyAiCostUsd: 186.4,
  estimatedMonthlyAiCostUsd: 5592,
  monthlyBudgetUsd: 7500,
};

export const REVENUE_SERIES = [
  { label: 'Jun', mrr: 44200, dau: 8900 },
  { label: 'Jul', mrr: 51800, dau: 10200 },
  { label: 'Aug', mrr: 58400, dau: 11450 },
  { label: 'Sep', mrr: 64100, dau: 12600 },
  { label: 'Oct', mrr: 70900, dau: 13800 },
  { label: 'Nov', mrr: 76420, dau: 14620 },
];

export const WORKOUT_CATEGORY_ANALYTICS = [
  { label: 'Strength & Hypertrophy', sessions: 18420, pct: 84, color: '#2dd4bf' },
  { label: 'Running & Half-Marathon', sessions: 12910, pct: 68, color: '#60a5fa' },
  { label: 'Weight Loss Conditioning', sessions: 10450, pct: 59, color: '#a78bfa' },
  { label: 'Home Bodyweight', sessions: 8620, pct: 48, color: '#34d399' },
];

export const NUTRITION_ANALYTICS = [
  { label: 'AI Meal Vision Scans / Day', value: '18,940', pct: 76, color: '#a78bfa' },
  { label: 'Protein Target Adherence', value: '71%', pct: 71, color: '#2dd4bf' },
  { label: 'Daily Hydration Goal Met', value: '64%', pct: 64, color: '#60a5fa' },
];

export const AI_COST_BREAKDOWN = [
  {
    feature: 'AI Fitness Coach Conversations',
    requestsToday: '42,810',
    avgTokens: '1,180',
    dailyCostUsd: 98.4,
    sharePct: 53,
  },
  {
    feature: 'AI Meal Scanner Vision Pipeline',
    requestsToday: '18,940',
    avgTokens: '1,640',
    dailyCostUsd: 69.2,
    sharePct: 37,
  },
  {
    feature: 'Adaptive Workout Plan Generation',
    requestsToday: '3,420',
    avgTokens: '2,100',
    dailyCostUsd: 18.8,
    sharePct: 10,
  },
];

export const INITIAL_ADMIN_USERS: AdminUserRecord[] = [
  {
    id: 'u-1',
    name: 'Alex Mercer',
    email: 'alex.mercer@vitalfit.ai',
    plan: 'Pro Annual',
    goal: 'Muscle Building',
    streakDays: 9,
    workoutsCompleted: 48,
    status: 'Active',
    platform: 'iOS',
    joinedAt: 'Aug 14, 2026',
  },
  {
    id: 'u-2',
    name: 'Maya Lin',
    email: 'maya.lin@vitalfit.ai',
    plan: 'Pro Annual',
    goal: 'Half-Marathon Prep',
    streakDays: 14,
    workoutsCompleted: 72,
    status: 'Active',
    platform: 'iOS',
    joinedAt: 'Jul 02, 2026',
  },
  {
    id: 'u-3',
    name: 'Marcus Vance',
    email: 'marcus.v@vitalfit.ai',
    plan: 'Pro Annual',
    goal: 'Strength',
    streakDays: 11,
    workoutsCompleted: 64,
    status: 'Active',
    platform: 'Android',
    joinedAt: 'Jul 19, 2026',
  },
  {
    id: 'u-4',
    name: 'Elena Rostova',
    email: 'elena.r@vitalfit.ai',
    plan: 'Free',
    goal: 'Endurance',
    streakDays: 8,
    workoutsCompleted: 31,
    status: 'Active',
    platform: 'Android',
    joinedAt: 'Sep 05, 2026',
  },
  {
    id: 'u-5',
    name: 'Devon Brooks',
    email: 'devon.b@vitalfit.ai',
    plan: 'Free',
    goal: 'Weight Loss',
    streakDays: 6,
    workoutsCompleted: 27,
    status: 'Paused',
    platform: 'iOS',
    joinedAt: 'Oct 01, 2026',
  },
];

export const INITIAL_ADMIN_CHALLENGES: AdminChallengeRecord[] = [
  {
    id: 'ch-1',
    title: 'November 100K Hybrid Club',
    type: 'Group',
    participants: 1420,
    completionRate: 68,
    daysRemaining: 6,
    status: 'Active',
  },
  {
    id: 'ch-2',
    title: '14-Day Iron Consistency',
    type: 'Individual',
    participants: 890,
    completionRate: 74,
    daysRemaining: 5,
    status: 'Active',
  },
  {
    id: 'ch-3',
    title: 'Protein Precision Squad',
    type: 'Group',
    participants: 615,
    completionRate: 61,
    daysRemaining: 4,
    status: 'Active',
  },
];

export const INITIAL_CAMPAIGNS: AdminNotificationCampaign[] = [
  {
    id: 'cmp-1',
    title: 'Weekend 10K Hybrid Push',
    segment: 'All Users',
    channel: 'Push + In-App',
    sentAt: 'Today, 8:00 AM',
    delivered: 31420,
    openRate: '41.2%',
  },
  {
    id: 'cmp-2',
    title: 'AI Recovery Check-In Digest',
    segment: 'Pro Annual',
    channel: 'Push Only',
    sentAt: 'Yesterday, 7:30 PM',
    delivered: 9380,
    openRate: '56.8%',
  },
  {
    id: 'cmp-3',
    title: 'Re-ignite Your 7-Day Streak',
    segment: 'At-Risk 7d',
    channel: 'Push + In-App',
    sentAt: 'Nov 22',
    delivered: 4120,
    openRate: '29.4%',
  },
];

