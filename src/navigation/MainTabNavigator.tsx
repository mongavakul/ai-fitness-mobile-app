import React from 'react';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CustomTabBar } from '../components/navigation/CustomTabBar';
import { AICoachScreen } from '../features/aiCoach/AICoachScreen';
import { CommunityScreen } from '../features/community/CommunityScreen';
import { SocialProfileScreen } from '../features/community/SocialProfileScreen';
import { HomeDashboardScreen } from '../features/dashboard/HomeDashboardScreen';
import { NotificationsScreen } from '../features/notifications/NotificationsScreen';
import { ManualFoodLogScreen } from '../features/nutrition/ManualFoodLogScreen';
import { MealScannerScreen } from '../features/nutrition/MealScannerScreen';
import { NutritionDashboardScreen } from '../features/nutrition/NutritionDashboardScreen';
import { EditProfileScreen } from '../features/profile/EditProfileScreen';
import { ProfileScreen } from '../features/profile/ProfileScreen';
import { SettingsScreen } from '../features/profile/SettingsScreen';
import { SubscriptionScreen } from '../features/subscription/SubscriptionScreen';
import { ActiveWorkoutScreen } from '../features/training/ActiveWorkoutScreen';
import { ExerciseDetailScreen } from '../features/training/ExerciseDetailScreen';
import { TrainingDashboardScreen } from '../features/training/TrainingDashboardScreen';
import { TrainingHistoryScreen } from '../features/training/TrainingHistoryScreen';
import { WorkoutCategoriesScreen } from '../features/training/WorkoutCategoriesScreen';
import { WorkoutPlanDetailScreen } from '../features/training/WorkoutPlanDetailScreen';
import { WorkoutSummaryScreen } from '../features/training/WorkoutSummaryScreen';
import { useTheme } from '../theme/theme';
import {
  AICoachStackParamList,
  CommunityStackParamList,
  HomeStackParamList,
  MainTabParamList,
  ProfileStackParamList,
  TrainStackParamList,
} from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const TrainStack = createNativeStackNavigator<TrainStackParamList>();
const AICoachStack = createNativeStackNavigator<AICoachStackParamList>();
const CommunityStack = createNativeStackNavigator<CommunityStackParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

const useStackScreenOptions = () => {
  const { colors } = useTheme();
  return {
    headerStyle: { backgroundColor: colors.background },
    headerTintColor: colors.textPrimary,
    headerShadowVisible: false,
    contentStyle: { backgroundColor: colors.background },
    animation: 'slide_from_right' as const,
  };
};

const HomeNavigator: React.FC = () => {
  const screenOptions = useStackScreenOptions();
  return (
    <HomeStack.Navigator screenOptions={screenOptions}>
      <HomeStack.Screen
        name="HomeDashboard"
        component={HomeDashboardScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen
        name="NutritionDashboard"
        component={NutritionDashboardScreen}
        options={{ title: 'AI Nutrition' }}
      />
      <HomeStack.Screen
        name="MealScanner"
        component={MealScannerScreen}
        options={{ title: 'AI Meal Scanner' }}
      />
      <HomeStack.Screen
        name="ManualFoodLog"
        component={ManualFoodLogScreen}
        options={{ title: 'Log Food' }}
      />
      <HomeStack.Screen
        name="NotificationsCenter"
        component={NotificationsScreen}
        options={{ title: 'Notifications' }}
      />
      <HomeStack.Screen
        name="WorkoutPlanDetail"
        component={WorkoutPlanDetailScreen}
        options={{ title: 'Workout Plan' }}
      />
      <HomeStack.Screen
        name="ExerciseDetail"
        component={ExerciseDetailScreen}
        options={{ title: 'Exercise Guide' }}
      />
      <HomeStack.Screen
        name="ActiveWorkout"
        component={ActiveWorkoutScreen}
        options={{ title: 'Active Session' }}
      />
      <HomeStack.Screen
        name="WorkoutSummary"
        component={WorkoutSummaryScreen}
        options={{ title: 'Workout Summary', headerBackVisible: false }}
      />
    </HomeStack.Navigator>
  );
};

const TrainNavigator: React.FC = () => {
  const screenOptions = useStackScreenOptions();
  return (
    <TrainStack.Navigator screenOptions={screenOptions}>
      <TrainStack.Screen
        name="TrainingDashboard"
        component={TrainingDashboardScreen}
        options={{ headerShown: false }}
      />
      <TrainStack.Screen
        name="WorkoutCategories"
        component={WorkoutCategoriesScreen}
        options={{ title: 'Categories' }}
      />
      <TrainStack.Screen
        name="WorkoutPlanDetail"
        component={WorkoutPlanDetailScreen}
        options={{ title: 'Workout Plan' }}
      />
      <TrainStack.Screen
        name="ExerciseDetail"
        component={ExerciseDetailScreen}
        options={{ title: 'Exercise Guide' }}
      />
      <TrainStack.Screen
        name="ActiveWorkout"
        component={ActiveWorkoutScreen}
        options={{ title: 'Active Session' }}
      />
      <TrainStack.Screen
        name="WorkoutSummary"
        component={WorkoutSummaryScreen}
        options={{ title: 'Workout Summary', headerBackVisible: false }}
      />
      <TrainStack.Screen
        name="TrainingHistory"
        component={TrainingHistoryScreen}
        options={{ title: 'Training History' }}
      />
    </TrainStack.Navigator>
  );
};

const AICoachNavigator: React.FC = () => {
  const screenOptions = useStackScreenOptions();
  return (
    <AICoachStack.Navigator screenOptions={screenOptions}>
      <AICoachStack.Screen
        name="AICoachMain"
        component={AICoachScreen}
        options={{ headerShown: false }}
      />
    </AICoachStack.Navigator>
  );
};

const CommunityNavigator: React.FC = () => {
  const screenOptions = useStackScreenOptions();
  return (
    <CommunityStack.Navigator screenOptions={screenOptions}>
      <CommunityStack.Screen
        name="CommunityFeed"
        component={CommunityScreen}
        options={{ headerShown: false }}
      />
      <CommunityStack.Screen
        name="SocialProfile"
        component={SocialProfileScreen}
        options={{ title: 'Athlete Profile' }}
      />
    </CommunityStack.Navigator>
  );
};

const ProfileNavigator: React.FC = () => {
  const screenOptions = useStackScreenOptions();
  return (
    <ProfileStack.Navigator screenOptions={screenOptions}>
      <ProfileStack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      <ProfileStack.Screen
        name="SettingsScreen"
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
      <ProfileStack.Screen
        name="EditProfileScreen"
        component={EditProfileScreen}
        options={{ title: 'Edit Profile' }}
      />
      <ProfileStack.Screen
        name="SubscriptionScreen"
        component={SubscriptionScreen}
        options={{ title: 'Membership' }}
      />
      <ProfileStack.Screen
        name="NotificationsCenter"
        component={NotificationsScreen}
        options={{ title: 'Notifications' }}
      />
      <ProfileStack.Screen
        name="TrainingHistory"
        component={TrainingHistoryScreen}
        options={{ title: 'Training History' }}
      />
    </ProfileStack.Navigator>
  );
};

const renderCustomTabBar = (props: BottomTabBarProps) => (
  <CustomTabBar {...props} />
);

export const MainTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      tabBar={renderCustomTabBar}
      screenOptions={{ headerShown: false }}>
      <Tab.Screen name="HomeTab" component={HomeNavigator} />
      <Tab.Screen name="TrainTab" component={TrainNavigator} />
      <Tab.Screen name="AICoachTab" component={AICoachNavigator} />
      <Tab.Screen name="CommunityTab" component={CommunityNavigator} />
      <Tab.Screen name="ProfileTab" component={ProfileNavigator} />
    </Tab.Navigator>
  );
};
