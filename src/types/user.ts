export type FitnessGoal =
  | 'weight_loss'
  | 'muscle_building'
  | 'general_fitness'
  | 'endurance'
  | 'half_marathon'
  | 'marathon';

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export type WorkoutLocation = 'gym' | 'home' | 'outdoor';

export type DietaryPreference =
  | 'balanced'
  | 'high_protein'
  | 'vegetarian'
  | 'vegan'
  | 'keto'
  | 'mediterranean';

export type MotivationType =
  | 'look_feel_better'
  | 'build_strength'
  | 'race_goal'
  | 'energy_longevity'
  | 'consistency';

export type SubscriptionTier = 'free' | 'premium_annual';

export interface OnboardingData {
  fullName: string;
  age: number;
  gender: 'male' | 'female' | 'non_binary' | 'prefer_not_to_say';
  goal: FitnessGoal;
  experience: ExperienceLevel;
  workoutLocations: WorkoutLocation[];
  weeklyDays: number;
  sessionMinutes: number;
  heightCm: number;
  weightKg: number;
  targetWeightKg: number;
  dietaryPreference: DietaryPreference;
  motivations: MotivationType[];
}

export interface GeneratedFitnessPlan {
  planTitle: string;
  dailyCalories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  weeklyWorkouts: number;
  focusSplit: string[];
  estimatedWeeksToGoal: number;
  aiSummary: string;
}

export interface PersonalRecord {
  id: string;
  exerciseName: string;
  value: string;
  unit: string;
  achievedAt: string;
  delta: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  target: number;
}

export interface UserProfile {
  id: string;
  fullName: string;
  handle: string;
  email: string;
  avatarInitials: string;
  avatarColor: string;
  age: number;
  gender: OnboardingData['gender'];
  goal: FitnessGoal;
  experience: ExperienceLevel;
  workoutLocations: WorkoutLocation[];
  weeklyDays: number;
  sessionMinutes: number;
  heightCm: number;
  weightKg: number;
  targetWeightKg: number;
  dietaryPreference: DietaryPreference;
  motivations: MotivationType[];
  subscriptionTier: SubscriptionTier;
  subscriptionRenewsAt?: string;
  streakDays: number;
  totalWorkouts: number;
  totalMinutes: number;
  upcomingGoalTitle: string;
  upcomingGoalDate: string;
  upcomingGoalProgress: number;
  joinedAt: string;
}

export interface NotificationPreferences {
  workoutReminders: boolean;
  aiCoachCheckIns: boolean;
  recoveryAlerts: boolean;
  weeklyReports: boolean;
  friendActivity: boolean;
  challengeReminders: boolean;
}

export interface PrivacySettings {
  publicProfile: boolean;
  shareWorkoutsToFeed: boolean;
  showOnLeaderboard: boolean;
  allowFriendRequests: boolean;
}

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: string;
  badge?: string;
  priceLabel: string;
  billingCycle: string;
  monthlyEquivalent: string;
  description: string;
  features: string[];
}

