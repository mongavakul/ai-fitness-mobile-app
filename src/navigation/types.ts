import { NavigatorScreenParams } from '@react-navigation/native';
import { MealCategory } from '../types/nutrition';

export type AuthStackParamList = {
  Onboarding: undefined;
  PlanGeneration: undefined;
};

export type HomeStackParamList = {
  HomeDashboard: undefined;
  NutritionDashboard: undefined;
  MealScanner: { defaultCategory?: MealCategory } | undefined;
  ManualFoodLog: { defaultCategory?: MealCategory } | undefined;
  NotificationsCenter: undefined;
  WorkoutPlanDetail: { workoutId: string };
  ExerciseDetail: { exerciseId: string };
  ActiveWorkout: { workoutId: string };
  WorkoutSummary: undefined;
};

export type TrainStackParamList = {
  TrainingDashboard: undefined;
  WorkoutCategories: { initialCategory?: string } | undefined;
  WorkoutPlanDetail: { workoutId: string };
  ExerciseDetail: { exerciseId: string };
  ActiveWorkout: { workoutId: string };
  WorkoutSummary: undefined;
  TrainingHistory: undefined;
};

export type AICoachStackParamList = {
  AICoachMain: { initialPrompt?: string } | undefined;
};

export type CommunityStackParamList = {
  CommunityFeed: undefined;
  SocialProfile: { userId: string };
};

export type ProfileStackParamList = {
  ProfileMain: undefined;
  SettingsScreen: undefined;
  EditProfileScreen: undefined;
  SubscriptionScreen: undefined;
  NotificationsCenter: undefined;
  TrainingHistory: undefined;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  TrainTab: NavigatorScreenParams<TrainStackParamList>;
  AICoachTab: NavigatorScreenParams<AICoachStackParamList>;
  CommunityTab: NavigatorScreenParams<CommunityStackParamList>;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

