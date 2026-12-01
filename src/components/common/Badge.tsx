import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/theme';

interface BadgeProps {
  label: string;
  tone?: 'primary' | 'ai' | 'success' | 'warning' | 'danger' | 'neutral';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  tone = 'primary',
  style,
}) => {
  const { colors } = useTheme();

  const paletteMap = {
    primary: { bg: colors.primaryMuted, text: colors.primary },
    ai: { bg: 'rgba(167, 139, 250, 0.16)', text: colors.accentAI },
    success: { bg: 'rgba(52, 211, 153, 0.16)', text: colors.accentSuccess },
    warning: { bg: 'rgba(251, 191, 36, 0.16)', text: colors.accentWarning },
    danger: { bg: 'rgba(251, 113, 133, 0.16)', text: colors.accentDanger },
    neutral: { bg: colors.surfaceHighlight, text: colors.textSecondary },
  };

  const current = paletteMap[tone];

  return (
    <View style={[styles.badge, { backgroundColor: current.bg }, style]}>
      <Text style={[styles.text, { color: current.text }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});

