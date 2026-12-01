import React, { useEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Check,
  CheckCircle2,
  Pause,
  Play,
  SkipForward,
  Timer,
} from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { EXERCISE_BY_ID } from '../../mockData/exercises';
import { HomeStackParamList, TrainStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { useFitnessStore } from '../../store/fitnessStore';
import { useWorkoutStore } from '../../store/workoutStore';
import { useTheme } from '../../theme/theme';
import { formatTimer } from '../../utils/formatters';

type Props = NativeStackScreenProps<
  TrainStackParamList & HomeStackParamList,
  'ActiveWorkout'
>;

export const ActiveWorkoutScreen: React.FC<Props> = ({ route, navigation }) => {
  const { colors, typography, radius } = useTheme();
  const activeSession = useWorkoutStore(s => s.activeSession);
  const startWorkout = useWorkoutStore(s => s.startWorkout);
  const pauseWorkout = useWorkoutStore(s => s.pauseWorkout);
  const resumeWorkout = useWorkoutStore(s => s.resumeWorkout);
  const selectExerciseIndex = useWorkoutStore(s => s.selectExerciseIndex);
  const toggleSetComplete = useWorkoutStore(s => s.toggleSetComplete);
  const updateSetValues = useWorkoutStore(s => s.updateSetValues);
  const completeExercise = useWorkoutStore(s => s.completeExercise);
  const skipRestTimer = useWorkoutStore(s => s.skipRestTimer);
  const tickTimers = useWorkoutStore(s => s.tickTimers);
  const finishWorkout = useWorkoutStore(s => s.finishWorkout);

  const incrementWorkoutStats = useAuthStore(s => s.incrementWorkoutStats);
  const addBurnedCalories = useFitnessStore(s => s.addBurnedCalories);
  const pushNotification = useFitnessStore(s => s.pushNotification);

  useEffect(() => {
    if (!activeSession || activeSession.workoutId !== route.params.workoutId) {
      startWorkout(route.params.workoutId);
    }
  }, [activeSession, route.params.workoutId, startWorkout]);

  useEffect(() => {
    const interval = setInterval(() => {
      tickTimers();
    }, 1000);
    return () => clearInterval(interval);
  }, [tickTimers]);

  if (!activeSession) {
    return null;
  }

  const currentIdx = activeSession.currentExerciseIndex;
  const currentProgress = activeSession.exercises[currentIdx];
  const currentExercise = EXERCISE_BY_ID[currentProgress?.exerciseId];
  const completedCount = activeSession.exercises.filter(e => e.completed).length;

  const handleCompleteWorkout = () => {
    const result = finishWorkout();
    if (result) {
      incrementWorkoutStats(result.durationMinutes, result.prsAchieved[0]);
      addBurnedCalories(result.caloriesBurned);
      pushNotification(
        'workout',
        'Workout Completed!',
        `${result.title} logged (${result.caloriesBurned} kcal burned).`,
        'View Summary',
        'Train',
      );
    }
    navigation.replace('WorkoutSummary');
  };

  return (
    <ScreenContainer scrollable={false}>
      {/* Live Timer Header */}
      <View
        style={[
          styles.topBar,
          { backgroundColor: colors.surface, borderBottomColor: colors.borderSubtle },
        ]}>
        <View style={styles.flex}>
          <Text style={[typography.label, { color: colors.primary }]}>
            ACTIVE SESSION • {completedCount}/{activeSession.exercises.length} DONE
          </Text>
          <Text style={[typography.subtitle, { color: colors.textPrimary }]} numberOfLines={1}>
            {activeSession.workoutTitle}
          </Text>
        </View>
        <View style={styles.timerBox}>
          <Text style={[styles.timerValue, { color: colors.primary }]}>
            {formatTimer(activeSession.elapsedSeconds)}
          </Text>
          <TouchableOpacity
            onPress={activeSession.isPaused ? resumeWorkout : pauseWorkout}
            style={[styles.pauseBtn, { backgroundColor: colors.surfaceElevated }]}>
            {activeSession.isPaused ? (
              <Play size={16} color={colors.primary} />
            ) : (
              <Pause size={16} color={colors.textPrimary} />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Rest Countdown Banner */}
      {activeSession.isResting ? (
        <View style={[styles.restBanner, { backgroundColor: colors.primaryMuted }]}>
          <View style={styles.restLeft}>
            <Timer size={18} color={colors.primary} />
            <Text style={[typography.bodySemibold, { color: colors.textPrimary }]}>
              Rest Timer: {formatTimer(activeSession.restRemainingSeconds)}
            </Text>
          </View>
          <TouchableOpacity
            onPress={skipRestTimer}
            style={[styles.skipRestBtn, { backgroundColor: colors.primary }]}>
            <SkipForward size={14} color={colors.primaryText} />
            <Text style={[styles.skipRestText, { color: colors.primaryText }]}>Skip</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {/* Exercise Selector Pills */}
      <View style={styles.pillsWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsScroll}>
          {activeSession.exercises.map((exProg, idx) => {
            const ex = EXERCISE_BY_ID[exProg.exerciseId];
            const active = idx === currentIdx;
            return (
              <TouchableOpacity
                key={exProg.exerciseId}
                onPress={() => selectExerciseIndex(idx)}
                style={[
                  styles.exPill,
                  {
                    backgroundColor: active
                      ? colors.primary
                      : exProg.completed
                        ? colors.primaryMuted
                        : colors.surface,
                    borderColor: active ? colors.primary : colors.borderSubtle,
                  },
                ]}>
                <Text
                  style={[
                    styles.exPillText,
                    {
                      color: active
                        ? colors.primaryText
                        : exProg.completed
                          ? colors.primary
                          : colors.textSecondary,
                    },
                  ]}>
                  {idx + 1}. {ex?.name.split(' ')[0] ?? 'Ex'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.body}>
        {currentExercise && currentProgress ? (
          <>
            <View style={styles.exHeader}>
              <Badge label={currentExercise.muscleGroup.toUpperCase()} tone="ai" />
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('ExerciseDetail', { exerciseId: currentExercise.id })
                }>
                <Text style={[styles.guideLink, { color: colors.primary }]}>
                  Form Guide →
                </Text>
              </TouchableOpacity>
            </View>
            <Text style={[typography.h2, { color: colors.textPrimary, marginTop: 8 }]}>
              {currentExercise.name}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4, marginBottom: 14 }]}>
              {currentExercise.instructions[0]}
            </Text>

            {/* Sets Logger */}
            {currentProgress.sets.map((setItem, sIdx) => (
              <View
                key={setItem.setNumber}
                style={[
                  styles.setCard,
                  {
                    backgroundColor: setItem.completed ? colors.primaryMuted : colors.surface,
                    borderColor: setItem.completed ? colors.primary : colors.borderSubtle,
                    borderRadius: radius.md,
                  },
                ]}>
                <Text style={[styles.setLabel, { color: colors.textSecondary }]}>
                  SET {setItem.setNumber}
                </Text>

                {/* Weight Stepper */}
                <View style={styles.stepperGroup}>
                  <TouchableOpacity
                    onPress={() =>
                      updateSetValues(currentIdx, sIdx, setItem.reps, setItem.weightKg - 2.5)
                    }
                    style={[styles.miniBtn, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.miniBtnText, { color: colors.textPrimary }]}>−</Text>
                  </TouchableOpacity>
                  <View style={styles.valCol}>
                    <Text style={[styles.valText, { color: colors.textPrimary }]}>
                      {setItem.weightKg}
                    </Text>
                    <Text style={[styles.unitSmall, { color: colors.textMuted }]}>kg</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() =>
                      updateSetValues(currentIdx, sIdx, setItem.reps, setItem.weightKg + 2.5)
                    }
                    style={[styles.miniBtn, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.miniBtnText, { color: colors.textPrimary }]}>+</Text>
                  </TouchableOpacity>
                </View>

                {/* Reps Stepper */}
                <View style={styles.stepperGroup}>
                  <TouchableOpacity
                    onPress={() =>
                      updateSetValues(currentIdx, sIdx, setItem.reps - 1, setItem.weightKg)
                    }
                    style={[styles.miniBtn, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.miniBtnText, { color: colors.textPrimary }]}>−</Text>
                  </TouchableOpacity>
                  <View style={styles.valCol}>
                    <Text style={[styles.valText, { color: colors.textPrimary }]}>
                      {setItem.reps}
                    </Text>
                    <Text style={[styles.unitSmall, { color: colors.textMuted }]}>reps</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() =>
                      updateSetValues(currentIdx, sIdx, setItem.reps + 1, setItem.weightKg)
                    }
                    style={[styles.miniBtn, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.miniBtnText, { color: colors.textPrimary }]}>+</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  onPress={() => toggleSetComplete(currentIdx, sIdx)}
                  style={[
                    styles.checkBtn,
                    {
                      backgroundColor: setItem.completed ? colors.primary : colors.surfaceElevated,
                    },
                  ]}>
                  <Check
                    size={18}
                    color={setItem.completed ? colors.primaryText : colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>
            ))}

            <PrimaryButton
              label={
                currentProgress.completed
                  ? 'Exercise Completed'
                  : 'Complete Exercise & Next'
              }
              variant="secondary"
              icon={<CheckCircle2 size={17} color={colors.primary} />}
              onPress={() => completeExercise(currentIdx)}
              style={styles.completeExBtn}
            />
          </>
        ) : null}
      </ScrollView>

      <View
        style={[
          styles.footer,
          { backgroundColor: colors.surface, borderTopColor: colors.borderSubtle },
        ]}>
        <PrimaryButton
          label="Complete Workout"
          onPress={handleCompleteWorkout}
          size="lg"
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 12,
  },
  timerBox: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  timerValue: { fontSize: 20, fontWeight: '800', fontVariant: ['tabular-nums'] },
  pauseBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  restLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  skipRestBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  skipRestText: { fontSize: 12, fontWeight: '800' },
  pillsWrap: { paddingVertical: 10 },
  pillsScroll: { paddingHorizontal: 16, gap: 8 },
  exPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  exPillText: { fontSize: 12, fontWeight: '700' },
  body: { paddingHorizontal: 16, paddingBottom: 24 },
  exHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  guideLink: { fontSize: 13, fontWeight: '700' },
  setCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  setLabel: { fontSize: 12, fontWeight: '800', width: 42 },
  stepperGroup: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  miniBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniBtnText: { fontSize: 16, fontWeight: '700' },
  valCol: { alignItems: 'center', minWidth: 34 },
  valText: { fontSize: 14, fontWeight: '800', fontVariant: ['tabular-nums'] },
  unitSmall: { fontSize: 10 },
  checkBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completeExBtn: { marginTop: 8 },
  footer: { padding: 16, borderTopWidth: 1 },
});

