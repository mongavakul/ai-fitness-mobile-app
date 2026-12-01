import React from 'react';
import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useTheme } from '../../theme/theme';

interface GradientCardProps {
  children: React.ReactNode;
  variant?: 'card' | 'hero' | 'ai' | 'primary';
  onPress?: () => void;
  style?: ViewStyle;
}

export const GradientCard: React.FC<GradientCardProps> = ({
  children,
  variant = 'card',
  onPress,
  style,
}) => {
  const { colors, radius } = useTheme();
  const gradId = React.useId().replace(/:/g, '_');

  const gradientStops = {
    card: colors.gradientCard,
    hero: colors.gradientHero,
    ai: colors.gradientAI,
    primary: colors.gradientPrimary,
  }[variant];

  const borderColor =
    variant === 'hero'
      ? colors.primaryBorder
      : variant === 'ai'
        ? 'rgba(167, 139, 250, 0.35)'
        : colors.borderSubtle;

  const content = (
    <View
      style={[
        styles.container,
        {
          borderRadius: radius.lg,
          borderColor,
        },
        style,
      ]}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
        <Defs>
          <LinearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor={gradientStops[0]} />
            <Stop offset="100%" stopColor={gradientStops[1]} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${gradId})`} />
      </Svg>
      <View style={styles.inner}>{children}</View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.86} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderWidth: 1,
  },
  inner: {
    padding: 16,
  },
});

