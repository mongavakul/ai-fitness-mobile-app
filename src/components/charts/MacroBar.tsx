import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../theme/theme';

interface MacroBarProps {
  label: string;
  current: number;
  target: number;
  unit?: string;
  color: string;
}

export const MacroBar: React.FC<MacroBarProps> = ({
  label,
  current,
  target,
  unit = 'g',
  color,
}) => {
  const { colors } = useTheme();
  const pct = Math.max(0, Math.min(1, target > 0 ? current / target : 0));
  const widthPct = useSharedValue(0);

  useEffect(() => {
    widthPct.value = withTiming(pct * 100, { duration: 600 });
  }, [pct, widthPct]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${widthPct.value}%`,
  }));

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
        <Text style={[styles.values, { color: colors.textPrimary }]}>
          {current}
          {unit}{' '}
          <Text style={{ color: colors.textMuted }}>
            / {target}
            {unit}
          </Text>
        </Text>
      </View>
      <View style={[styles.track, { backgroundColor: colors.surfaceHighlight }]}>
        <Animated.View
          style={[styles.fill, { backgroundColor: color }, barStyle]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { marginBottom: 10 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  label: { fontSize: 12, fontWeight: '600' },
  values: { fontSize: 12, fontWeight: '700', fontVariant: ['tabular-nums'] },
  track: { height: 7, borderRadius: 999, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 999 },
});

