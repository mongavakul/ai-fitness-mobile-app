export const BRAND = {
  name: 'VITALFIT AI',
  shortName: 'VITALFIT',
  tagline: 'Intelligent Performance. Connected Momentum.',
  aiDisclaimer: 'Simulated AI Coach • Responses use local profile & mock training history',
  version: '1.0.0-prototype',
} as const;

export interface ColorPalette {
  mode: 'dark' | 'light';
  background: string;
  backgroundSecondary: string;
  surface: string;
  surfaceElevated: string;
  surfaceHighlight: string;
  border: string;
  borderSubtle: string;
  primary: string;
  primaryDark: string;
  primaryMuted: string;
  primaryBorder: string;
  primaryText: string;
  secondary: string;
  accentAI: string;
  accentWarning: string;
  accentDanger: string;
  accentSuccess: string;
  accentWater: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  tabBarBackground: string;
  overlay: string;
  gradientPrimary: [string, string];
  gradientAI: [string, string];
  gradientCard: [string, string];
  gradientHero: [string, string];
}

export const darkColors: ColorPalette = {
  mode: 'dark',
  background: '#0A0D12',
  backgroundSecondary: '#10151E',
  surface: '#141A24',
  surfaceElevated: '#1B2230',
  surfaceHighlight: '#242D3F',
  border: '#2B3548',
  borderSubtle: '#1E2636',
  primary: '#2DD4BF',
  primaryDark: '#14B8A6',
  primaryMuted: 'rgba(45, 212, 191, 0.14)',
  primaryBorder: 'rgba(45, 212, 191, 0.30)',
  primaryText: '#061316',
  secondary: '#60A5FA',
  accentAI: '#A78BFA',
  accentWarning: '#F59E0B',
  accentDanger: '#F43F5E',
  accentSuccess: '#34D399',
  accentWater: '#38BDF8',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  textInverse: '#061316',
  tabBarBackground: 'rgba(13, 17, 24, 0.97)',
  overlay: 'rgba(6, 8, 12, 0.78)',
  gradientPrimary: ['#2DD4BF', '#0D9488'],
  gradientAI: ['#261F47', '#151C2B'],
  gradientCard: ['#19202D', '#121722'],
  gradientHero: ['#13272B', '#111620'],
};

export const lightColors: ColorPalette = {
  mode: 'light',
  background: '#F5F7FA',
  backgroundSecondary: '#EAEFF5',
  surface: '#FFFFFF',
  surfaceElevated: '#F8FAFC',
  surfaceHighlight: '#EEF2F7',
  border: '#CBD5E1',
  borderSubtle: '#E2E8F0',
  primary: '#0D9488',
  primaryDark: '#0F766E',
  primaryMuted: 'rgba(13, 148, 136, 0.12)',
  primaryBorder: 'rgba(13, 148, 136, 0.28)',
  primaryText: '#FFFFFF',
  secondary: '#2563EB',
  accentAI: '#7C3AED',
  accentWarning: '#D97706',
  accentDanger: '#E11D48',
  accentSuccess: '#059669',
  accentWater: '#0284C7',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  textInverse: '#FFFFFF',
  tabBarBackground: 'rgba(255, 255, 255, 0.97)',
  overlay: 'rgba(15, 23, 42, 0.55)',
  gradientPrimary: ['#14B8A6', '#0F766E'],
  gradientAI: ['#312E81', '#1E293B'],
  gradientCard: ['#FFFFFF', '#F3F6FA'],
  gradientHero: ['#E6FAF6', '#FFFFFF'],
};
