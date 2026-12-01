import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../theme/theme';
import { WeeklyActivityPoint } from '../../types/workout';

interface WeeklyBarChartProps {
  data: WeeklyActivityPoint[];
}

export const WeeklyBarChart: React.FC<WeeklyBarChartProps> = ({ data }) => {
  const { colors, radius } = useTheme();
  const [selectedIndex, setSelectedIndex] = useState(data.length - 1);
  const maxCal = Math.max(550, ...data.map(d => d.caloriesBurned));
  const selected = data[selectedIndex] ?? data[0];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.borderSubtle,
          borderRadius: radius.lg,
        },
      ]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Weekly Activity
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {selected.day}: {selected.caloriesBurned} kcal • {selected.activeMinutes} min •{' '}
            {selected.steps.toLocaleString()} steps
          </Text>
        </View>
      </View>

      <View style={styles.barsRow}>
        {data.map((point, index) => {
          const heightPct = Math.max(14, Math.round((point.caloriesBurned / maxCal) * 100));
          const isSelected = index === selectedIndex;
          return (
            <TouchableOpacity
              key={point.day}
              activeOpacity={0.8}
              onPress={() => setSelectedIndex(index)}
              style={styles.barColumn}>
              <View style={[styles.track, { backgroundColor: colors.surfaceHighlight }]}>
                <View
                  style={[
                    styles.fill,
                    {
                      height: `${heightPct}%`,
                      backgroundColor: isSelected
                        ? colors.primary
                        : point.workoutCompleted
                          ? colors.secondary
                          : colors.textMuted,
                    },
                  ]}
                />
              </View>
              <Text
                style={[
                  styles.dayLabel,
                  {
                    color: isSelected ? colors.primary : colors.textSecondary,
                    fontWeight: isSelected ? '800' : '600',
                  },
                ]}>
                {point.day}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: { fontSize: 16, fontWeight: '700' },
  subtitle: { fontSize: 12, marginTop: 3 },
  barsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 112,
    gap: 8,
  },
  barColumn: { flex: 1, alignItems: 'center', height: '100%' },
  track: {
    flex: 1,
    width: '68%',
    borderRadius: 999,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  fill: {
    width: '100%',
    borderRadius: 999,
  },
  dayLabel: {
    fontSize: 11,
    marginTop: 6,
  },
});

