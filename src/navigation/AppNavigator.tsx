import React from 'react';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { useAuthStore } from '../store/authStore';
import { useTheme } from '../theme/theme';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';

export const AppNavigator: React.FC = () => {
  const hasCompletedOnboarding = useAuthStore(s => s.hasCompletedOnboarding);
  const { colors } = useTheme();

  const navTheme =
    colors.mode === 'dark'
      ? {
          ...DarkTheme,
          colors: {
            ...DarkTheme.colors,
            background: colors.background,
            card: colors.surface,
            text: colors.textPrimary,
            border: colors.borderSubtle,
            primary: colors.primary,
          },
        }
      : {
          ...DefaultTheme,
          colors: {
            ...DefaultTheme.colors,
            background: colors.background,
            card: colors.surface,
            text: colors.textPrimary,
            border: colors.borderSubtle,
            primary: colors.primary,
          },
        };

  return (
    <NavigationContainer theme={navTheme}>
      {hasCompletedOnboarding ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

