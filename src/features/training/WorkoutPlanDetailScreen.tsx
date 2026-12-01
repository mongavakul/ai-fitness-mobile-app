import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  ChevronRight,
  Clock,
  Dumbbell,
  Flame,
  Play,
  TrendingUp,
} from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { EXERCISE_BY_ID } from '../../mockData/exercises';
import { HomeStackParamList, TrainStackParamList } from '../../navigation/types';
import { useWorkoutStore } from '../../store/workoutStore';
import { useTheme } from '../../theme/theme';
import { getProgressiveOverloadTip } from '../../utils/calculations';

type Props = NativeStackScreenProps<
  TrainStackParamList & HomeStackParamList,
  'WorkoutPlanDetail'
>;

export const WorkoutPlanDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { colors, typography, radius } = useTheme();
  const plans = useWorkoutStore(s => s.plans);
  const plan = plans.find(p => p.id === route.params.workoutId) ?? plans[0];

  const firstExercise = EXERCISE_BY_ID[plan.exercises[0]?.exerciseId];

  return (
    <ScreenContainer>
      <GradientCard variant="hero" style={styles.hero}>
        <View style={styles.rowBetween}>
          <Badge label={plan.difficulty.toUpperCase()} tone="primary" />
          <Badge label={plan.location.toUpperCase()} tone="neutral" />
        </View>
        <Text style={[typography.h1, { color: colors.textPrimary, marginTop: 10 }]}>
          {plan.title}
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 6 }]}>
          {plan.aiReason ?? plan.subtitle}
        </Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Clock size={16} color={colors.primary} />
            <Text style={[styles.statVal, { color: colors.textPrimary }]}>
              {plan.durationMinutes} min
            </Text>
          </View>
          <View style={styles.statItem}>
            <Flame size={16} color={colors.accentWarning} />
            <Text style={[styles.statVal, { color: colors.textPrimary }]}>
              {plan.estimatedCalories} kcal
            </Text>
          </View>
          <View style={styles.statItem}>
            <Dumbbell size={16} color={colors.secondary} />
            <Text style={[styles.statVal, { color: colors.textPrimary }]}>
              {plan.exercises.length} exercises
            </Text>
          </View>
        </View>
      </GradientCard>

      {/* Progressive Overload Note */}
      {firstExercise ? (
        <View
          style={[
            styles.overloadBox,
            {
              backgroundColor: colors.primaryMuted,
              borderColor: colors.primaryBorder,
              borderRadius: radius.md,
            },
          ]}>
          <TrendingUp size={18} color={colors.primary} />
          <Text style={[typography.caption, { color: colors.textPrimary, flex: 1 }]}>
            {getProgressiveOverloadTip(
              firstExercise.name,
              firstExercise.defaultWeightKg,
            )}
          </Text>
        </View>
      ) : null}

      <Text style={[typography.h3, { color: colors.textPrimary, marginTop: 20, marginBottom: 12 }]}>
        Exercise Lineup
      </Text>

      {plan.exercises.map((item, idx) => {
        const ex = EXERCISE_BY_ID[item.exerciseId];
        if (!ex) {
          return null;
        }
        return (
          <TouchableOpacity
            key={item.exerciseId}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ExerciseDetail', { exerciseId: ex.id })}
            style={[
              styles.exCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
                borderRadius: radius.md,
              },
            ]}>
            <View style={[styles.indexBadge, { backgroundColor: colors.surfaceElevated }]}>
              <Text style={[styles.indexText, { color: colors.primary }]}>{idx + 1}</Text>
            </View>
            <View style={styles.flex}>
              <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                {ex.name}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                {item.sets} sets × {item.targetReps}
                {item.recommendedWeightKg > 0 ? ` @ ${item.recommendedWeightKg} kg` : ''} • Rest {item.restSeconds}s
              </Text>
            </View>
            <ChevronRight size={18} color={colors.textMuted} />
          </TouchableOpacity>
        );
      })}

      <View style={styles.cta}>
        <PrimaryButton
          label="Start Active Workout"
          icon={<Play size={18} color={colors.primaryText} />}
          onPress={() => navigation.navigate('ActiveWorkout', { workoutId: plan.id })}
          size="lg"
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { marginTop: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statsRow: { flexDirection: 'row', gap: 18, marginTop: 14 },
  statItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statVal: { fontSize: 13, fontWeight: '700' },
  overloadBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 13,
    borderWidth: 1,
    marginTop: 14,
  },
  exCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  indexBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexText: { fontSize: 14, fontWeight: '800' },
  cta: { marginTop: 18 },
});

