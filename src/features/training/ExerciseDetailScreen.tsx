import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { Award, CheckCircle2, TrendingUp } from 'lucide-react-native';
import { GradientCard } from '../../components/cards/GradientCard';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { EXERCISE_BY_ID } from '../../mockData/exercises';
import { HomeStackParamList, TrainStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { useTheme } from '../../theme/theme';
import { getProgressiveOverloadTip } from '../../utils/calculations';

type Props = NativeStackScreenProps<
  TrainStackParamList & HomeStackParamList,
  'ExerciseDetail'
>;

export const ExerciseDetailScreen: React.FC<Props> = ({ route }) => {
  const { colors, typography, radius } = useTheme();
  const personalRecords = useAuthStore(s => s.personalRecords);
  const exercise = EXERCISE_BY_ID[route.params.exerciseId] ?? Object.values(EXERCISE_BY_ID)[0];
  const matchingPr = personalRecords.find(pr =>
    pr.exerciseName.toLowerCase().includes(exercise.name.split(' ')[0].toLowerCase()),
  );

  return (
    <ScreenContainer>
      <GradientCard variant="card" style={styles.topCard}>
        <View style={styles.rowBetween}>
          <Badge label={exercise.muscleGroup.toUpperCase()} tone="primary" />
          <Badge label={exercise.difficulty.toUpperCase()} tone="neutral" />
        </View>
        <Text style={[typography.h1, { color: colors.textPrimary, marginTop: 10 }]}>
          {exercise.name}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
          Equipment: {exercise.equipment} • Secondary: {exercise.secondaryMuscles.join(', ')}
        </Text>
        <View style={styles.defaultsRow}>
          <Text style={[styles.defaultPill, { color: colors.primary }]}>
            {exercise.defaultSets} sets
          </Text>
          <Text style={[styles.defaultPill, { color: colors.textPrimary }]}>
            • {exercise.defaultReps} reps
          </Text>
          <Text style={[styles.defaultPill, { color: colors.textSecondary }]}>
            • {exercise.restSeconds}s rest
          </Text>
        </View>
      </GradientCard>

      {matchingPr ? (
        <View
          style={[
            styles.prBox,
            { backgroundColor: colors.primaryMuted, borderRadius: radius.md },
          ]}>
          <Award size={18} color={colors.primary} />
          <Text style={[typography.bodySemibold, { color: colors.textPrimary, flex: 1 }]}>
            Personal Record: {matchingPr.value} {matchingPr.unit} ({matchingPr.delta})
          </Text>
        </View>
      ) : null}

      <View
        style={[
          styles.sectionCard,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        <View style={styles.row}>
          <TrendingUp size={17} color={colors.secondary} />
          <Text style={[typography.subtitle, { color: colors.textPrimary, marginLeft: 8 }]}>
            AI Progressive Overload
          </Text>
        </View>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 8 }]}>
          {getProgressiveOverloadTip(exercise.name, exercise.defaultWeightKg)}
        </Text>
      </View>

      <View
        style={[
          styles.sectionCard,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        <Text style={[typography.subtitle, { color: colors.textPrimary, marginBottom: 10 }]}>
          Execution Steps
        </Text>
        {exercise.instructions.map((step, idx) => (
          <View key={idx} style={styles.stepRow}>
            <View style={[styles.stepNum, { backgroundColor: colors.surfaceElevated }]}>
              <Text style={[styles.stepNumText, { color: colors.primary }]}>{idx + 1}</Text>
            </View>
            <Text style={[typography.body, { color: colors.textSecondary, flex: 1 }]}>
              {step}
            </Text>
          </View>
        ))}
      </View>

      <View
        style={[
          styles.sectionCard,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        <Text style={[typography.subtitle, { color: colors.textPrimary, marginBottom: 10 }]}>
          Coaching Cues
        </Text>
        {exercise.coachingCues.map((cue, idx) => (
          <View key={idx} style={styles.cueRow}>
            <CheckCircle2 size={16} color={colors.accentSuccess} />
            <Text style={[typography.bodyMedium, { color: colors.textPrimary, flex: 1 }]}>
              {cue}
            </Text>
          </View>
        ))}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  topCard: { marginTop: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  row: { flexDirection: 'row', alignItems: 'center' },
  defaultsRow: { flexDirection: 'row', gap: 10, marginTop: 12 },
  defaultPill: { fontSize: 13, fontWeight: '700' },
  prBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    marginTop: 14,
  },
  sectionCard: { padding: 16, borderWidth: 1, marginTop: 14 },
  stepRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  stepNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepNumText: { fontSize: 12, fontWeight: '800' },
  cueRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
});

