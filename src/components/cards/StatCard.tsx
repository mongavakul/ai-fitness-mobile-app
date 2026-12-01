import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/theme';

interface StatCardProps {
  label: string;
  value: string;
  sublabel?: string;
  icon: React.ReactNode;
  accentColor?: string;
  onPress?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  sublabel,
  icon,
  accentColor,
  onPress,
}) => {
  const { colors, radius, typography } = useTheme();

  const inner = (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.borderSubtle,
          borderRadius: radius.lg,
        },
      ]}>
      <View style={styles.topRow}>
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: accentColor ? `${accentColor}20` : colors.primaryMuted },
          ]}>
          {icon}
        </View>
        <Text style={[typography.caption, { color: colors.textSecondary }]} numberOfLines={1}>
          {label}
        </Text>
      </View>
      <Text style={[typography.statMedium, { color: colors.textPrimary, marginTop: 10 }]}>
        {value}
      </Text>
      {sublabel ? (
        <Text style={[styles.sublabel, { color: colors.textMuted }]} numberOfLines={1}>
          {sublabel}
        </Text>
      ) : null}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.82} onPress={onPress} style={styles.flex}>
        {inner}
      </TouchableOpacity>
    );
  }

  return <View style={styles.flex}>{inner}</View>;
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: {
    padding: 14,
    borderWidth: 1,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sublabel: { fontSize: 12, marginTop: 3, fontWeight: '500' },
});

