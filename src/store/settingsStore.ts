import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { INITIAL_NOTIFICATION_PREFERENCES } from '../mockData/notifications';
import { NotificationPreferences, PrivacySettings } from '../types/user';

const INITIAL_PRIVACY_SETTINGS: PrivacySettings = {
  publicProfile: true,
  shareWorkoutsToFeed: true,
  showOnLeaderboard: true,
  allowFriendRequests: true,
};

interface SettingsState {
  themeMode: 'dark' | 'light';
  notificationPrefs: NotificationPreferences;
  privacySettings: PrivacySettings;
  setThemeMode: (mode: 'dark' | 'light') => void;
  toggleTheme: () => void;
  updateNotificationPref: <K extends keyof NotificationPreferences>(
    key: K,
    value: NotificationPreferences[K],
  ) => void;
  updatePrivacySetting: <K extends keyof PrivacySettings>(
    key: K,
    value: PrivacySettings[K],
  ) => void;
  resetSettingsDemo: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    set => ({
      themeMode: 'dark',
      notificationPrefs: INITIAL_NOTIFICATION_PREFERENCES,
      privacySettings: INITIAL_PRIVACY_SETTINGS,

      setThemeMode: mode => set({ themeMode: mode }),

      toggleTheme: () =>
        set(state => ({
          themeMode: state.themeMode === 'dark' ? 'light' : 'dark',
        })),

      updateNotificationPref: (key, value) =>
        set(state => ({
          notificationPrefs: {
            ...state.notificationPrefs,
            [key]: value,
          },
        })),

      updatePrivacySetting: (key, value) =>
        set(state => ({
          privacySettings: {
            ...state.privacySettings,
            [key]: value,
          },
        })),

      resetSettingsDemo: () =>
        set({
          themeMode: 'dark',
          notificationPrefs: INITIAL_NOTIFICATION_PREFERENCES,
          privacySettings: INITIAL_PRIVACY_SETTINGS,
        }),
    }),
    {
      name: 'vitalfit-settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

