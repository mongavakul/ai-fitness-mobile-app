import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  DEFAULT_ONBOARDING_DATA,
  INITIAL_BADGES,
  INITIAL_PERSONAL_RECORDS,
  INITIAL_USER_PROFILE,
} from '../mockData/users';
import {
  AchievementBadge,
  GeneratedFitnessPlan,
  OnboardingData,
  PersonalRecord,
  UserProfile,
} from '../types/user';
import { generatePersonalizedPlan } from '../utils/calculations';

interface AuthState {
  hasCompletedOnboarding: boolean;
  onboardingData: OnboardingData;
  generatedPlan: GeneratedFitnessPlan;
  user: UserProfile;
  personalRecords: PersonalRecord[];
  badges: AchievementBadge[];
  setOnboardingField: <K extends keyof OnboardingData>(
    key: K,
    value: OnboardingData[K],
  ) => void;
  saveOnboardingPreview: (data: OnboardingData) => GeneratedFitnessPlan;
  completeOnboarding: (data: OnboardingData) => GeneratedFitnessPlan;
  finalizeOnboarding: () => void;
  reopenOnboarding: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  incrementWorkoutStats: (minutes: number, newPrLabel?: string) => void;
  upgradeToPremium: () => void;
  downgradeToFree: () => void;
  deleteAccountDemo: () => void;
  resetAuthDemo: () => void;
}

const initialPlan = generatePersonalizedPlan(DEFAULT_ONBOARDING_DATA);

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      hasCompletedOnboarding: false,
      onboardingData: DEFAULT_ONBOARDING_DATA,
      generatedPlan: initialPlan,
      user: INITIAL_USER_PROFILE,
      personalRecords: INITIAL_PERSONAL_RECORDS,
      badges: INITIAL_BADGES,

      setOnboardingField: (key, value) =>
        set(state => ({
          onboardingData: {
            ...state.onboardingData,
            [key]: value,
          },
        })),

      saveOnboardingPreview: data => {
        const plan = generatePersonalizedPlan(data);
        const initials =
          data.fullName
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map(p => p[0].toUpperCase())
            .join('') || 'VF';

        const currentUser = get().user;
        set({
          onboardingData: data,
          generatedPlan: plan,
          user: {
            ...currentUser,
            fullName: data.fullName.trim() || currentUser.fullName,
            avatarInitials: initials,
            age: data.age,
            gender: data.gender,
            goal: data.goal,
            experience: data.experience,
            workoutLocations: data.workoutLocations,
            weeklyDays: data.weeklyDays,
            sessionMinutes: data.sessionMinutes,
            heightCm: data.heightCm,
            weightKg: data.weightKg,
            targetWeightKg: data.targetWeightKg,
            dietaryPreference: data.dietaryPreference,
            motivations: data.motivations,
          },
        });
        return plan;
      },

      completeOnboarding: data => {
        const plan = get().saveOnboardingPreview(data);
        set({ hasCompletedOnboarding: true });
        return plan;
      },

      finalizeOnboarding: () => set({ hasCompletedOnboarding: true }),

      reopenOnboarding: () => set({ hasCompletedOnboarding: false }),

      updateProfile: patch =>
        set(state => {
          const updated = { ...state.user, ...patch };
          const plan = generatePersonalizedPlan({
            fullName: updated.fullName,
            age: updated.age,
            gender: updated.gender,
            goal: updated.goal,
            experience: updated.experience,
            workoutLocations: updated.workoutLocations,
            weeklyDays: updated.weeklyDays,
            sessionMinutes: updated.sessionMinutes,
            heightCm: updated.heightCm,
            weightKg: updated.weightKg,
            targetWeightKg: updated.targetWeightKg,
            dietaryPreference: updated.dietaryPreference,
            motivations: updated.motivations,
          });
          return {
            user: updated,
            generatedPlan: plan,
          };
        }),

      incrementWorkoutStats: (minutes, newPrLabel) =>
        set(state => {
          const nextPrs = newPrLabel
            ? [
                {
                  id: `pr-${Date.now()}`,
                  exerciseName: newPrLabel,
                  value: 'NEW PR',
                  unit: 'Today',
                  achievedAt: 'Just now',
                  delta: '+2.5 kg',
                },
                ...state.personalRecords,
              ]
            : state.personalRecords;

          return {
            user: {
              ...state.user,
              totalWorkouts: state.user.totalWorkouts + 1,
              totalMinutes: state.user.totalMinutes + minutes,
              streakDays: state.user.streakDays + 1,
              upcomingGoalProgress: Math.min(1, Number((state.user.upcomingGoalProgress + 0.06).toFixed(2))),
            },
            personalRecords: nextPrs,
          };
        }),

      upgradeToPremium: () =>
        set(state => ({
          user: {
            ...state.user,
            subscriptionTier: 'premium_annual',
            subscriptionRenewsAt: 'Nov 25, 2027',
          },
        })),

      downgradeToFree: () =>
        set(state => ({
          user: {
            ...state.user,
            subscriptionTier: 'free',
            subscriptionRenewsAt: undefined,
          },
        })),

      deleteAccountDemo: () =>
        set({
          hasCompletedOnboarding: false,
          onboardingData: DEFAULT_ONBOARDING_DATA,
          generatedPlan: initialPlan,
          user: INITIAL_USER_PROFILE,
          personalRecords: INITIAL_PERSONAL_RECORDS,
          badges: INITIAL_BADGES,
        }),

      resetAuthDemo: () =>
        set({
          hasCompletedOnboarding: true,
          onboardingData: DEFAULT_ONBOARDING_DATA,
          generatedPlan: initialPlan,
          user: INITIAL_USER_PROFILE,
          personalRecords: INITIAL_PERSONAL_RECORDS,
          badges: INITIAL_BADGES,
        }),
    }),
    {
      name: 'vitalfit-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
