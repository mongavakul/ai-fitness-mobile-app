import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Award, Calendar, Flame } from 'lucide-react-native';
import { Badge } from '../../components/common/Badge';
import { EmptyState } from '../../components/common/EmptyState';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { useWorkoutStore } from '../../store/workoutStore';
import { useTheme } from '../../theme/theme';

export const TrainingHistoryScreen: React.FC = () => {
  const { colors, typography, radius } = useTheme();
  const history = useWorkoutStore(s => s.history);

  return (
    <ScreenContainer>
      <Text style={[typography.h2, { color: colors.textPrimary, marginTop: 8 }]}>
        Training History
      </Text>
      <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4, marginBottom: 16 }]}>
        {history.length} completed sessions stored locally
      </Text>

      {history.length === 0 ? (
        <EmptyState
          title="No workouts logged yet"
          description="Complete your first training session to see volume, calories, and personal records here."
        />
      ) : (
        history.map(item => (
          <View
            key={item.id}
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
                borderRadius: radius.lg,
              },
            ]}>
            <View style={styles.rowBetween}>
              <Badge label={item.category.replace('_', ' ').toUpperCase()} tone="primary" />
              <Text style={[typography.caption, { color: colors.textMuted }]}>
                {item.completedAt}
              </Text>
            </View>
            <Text style={[typography.h3, { color: colors.textPrimary, marginTop: 10 }]}>
              {item.title}
            </Text>
            <View style={styles.metaRow}>
              <View style={styles.meta}>
                <Calendar size={14} color={colors.textSecondary} />
                <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                  {item.durationMinutes} min
                </Text>
              </View>
              <View style={styles.meta}>
                <Flame size={14} color={colors.accentWarning} />
                <Text style={[styles.metaText, { color: colors.textSecondary }]}>
                  {item.caloriesBurned} kcal
                </Text>
              </View>
              {item.totalVolumeKg > 0 ? (
                <Text style={[styles.metaText, { color: colors.secondary }]}>
                  {item.totalVolumeKg.toLocaleString()} kg vol
                </Text>
              ) : null}
            </View>
            {item.prsAchieved.length > 0 ? (
              <View style={[styles.prRow, { backgroundColor: colors.primaryMuted }]}>
                <Award size={14} color={colors.primary} />
                <Text style={[styles.prText, { color: colors.primary }]}>
                  {item.prsAchieved[0]}
                </Text>
              </View>
            ) : null}
          </View>
        ))
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: { padding: 16, borderWidth: 1, marginBottom: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaRow: { flexDirection: 'row', gap: 16, marginTop: 10, alignItems: 'center' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metaText: { fontSize: 12, fontWeight: '600' },
  prRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  prText: { fontSize: 12, fontWeight: '700' },
});

