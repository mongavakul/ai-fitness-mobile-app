import { ColorPalette, darkColors, lightColors } from './colors';
import { radius, shadows, spacing } from './spacing';
import { typography } from './typography';
import { useSettingsStore } from '../store/settingsStore';

export interface AppTheme {
  colors: ColorPalette;
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  shadows: typeof shadows;
}

export const darkTheme: AppTheme = {
  colors: darkColors,
  typography,
  spacing,
  radius,
  shadows,
};

export const lightTheme: AppTheme = {
  colors: lightColors,
  typography,
  spacing,
  radius,
  shadows,
};

export const useTheme = (): AppTheme => {
  const themeMode = useSettingsStore(state => state.themeMode);
  return themeMode === 'light' ? lightTheme : darkTheme;
};

