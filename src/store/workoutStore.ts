import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  INITIAL_WEEKLY_ACTIVITY,
  INITIAL_WORKOUT_HISTORY,
  WORKOUT_PLANS,
} from '../mockData/workouts';
import {
  ActiveWorkoutSession,
  CompletedWorkout,
  WeeklyActivityPoint,
  WorkoutPlan,
} from '../types/workout';

interface WorkoutState {
  plans: WorkoutPlan[];
  history: CompletedWorkout[];
  weeklyActivity: WeeklyActivityPoint[];
  activeSession: ActiveWorkoutSession | null;
  lastCompletedWorkout: CompletedWorkout | null;
  startWorkout: (workoutId: string) => void;
  pauseWorkout: () => void;
  resumeWorkout: () => void;
  selectExerciseIndex: (index: number) => void;
  toggleSetComplete: (exerciseIndex: number, setIndex: number) => void;
  updateSetValues: (
    exerciseIndex: number,
    setIndex: number,
    reps: number,
    weightKg: number,
  ) => void;
  completeExercise: (exerciseIndex: number) => void;
  startRestTimer: (seconds: number) => void;
  skipRestTimer: () => void;
  tickTimers: () => void;
  finishWorkout: () => CompletedWorkout | null;
  cancelWorkout: () => void;
  rateWorkout: (completedId: string, rating: number) => void;
  resetWorkoutDemo: () => void;
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      plans: WORKOUT_PLANS,
      history: INITIAL_WORKOUT_HISTORY,
      weeklyActivity: INITIAL_WEEKLY_ACTIVITY,
      activeSession: null,
      lastCompletedWorkout: null,

      startWorkout: workoutId => {
        const plan = get().plans.find(p => p.id === workoutId) ?? get().plans[0];
        const session: ActiveWorkoutSession = {
          workoutId: plan.id,
          workoutTitle: plan.title,
          startedAt: new Date().toISOString(),
          elapsedSeconds: 0,
          isPaused: false,
          currentExerciseIndex: 0,
          restRemainingSeconds: 0,
          isResting: false,
          exercises: plan.exercises.map(ex => ({
            exerciseId: ex.exerciseId,
            completed: false,
            sets: Array.from({ length: ex.sets }, (_, idx) => ({
              setNumber: idx + 1,
              reps: parseInt(ex.targetReps, 10) || 10,
              weightKg: ex.recommendedWeightKg,
              completed: false,
            })),
          })),
        };
        set({ activeSession: session });
      },

      pauseWorkout: () =>
        set(state =>
          state.activeSession
            ? { activeSession: { ...state.activeSession, isPaused: true } }
            : state,
        ),

      resumeWorkout: () =>
        set(state =>
          state.activeSession
            ? { activeSession: { ...state.activeSession, isPaused: false } }
            : state,
        ),

      selectExerciseIndex: index =>
        set(state =>
          state.activeSession
            ? {
                activeSession: {
                  ...state.activeSession,
                  currentExerciseIndex: Math.max(
                    0,
                    Math.min(index, state.activeSession.exercises.length - 1),
                  ),
                },
              }
            : state,
        ),

      toggleSetComplete: (exerciseIndex, setIndex) =>
        set(state => {
          const session = state.activeSession;
          if (!session) {
            return state;
          }
          const plan = state.plans.find(p => p.id === session.workoutId);
          const restSecs = plan?.exercises[exerciseIndex]?.restSeconds ?? 60;
          let becameCompleted = false;

          const updatedExercises = session.exercises.map((ex, eIdx) => {
            if (eIdx !== exerciseIndex) {
              return ex;
            }
            const sets = ex.sets.map((s, sIdx) => {
              if (sIdx !== setIndex) {
                return s;
              }
              becameCompleted = !s.completed;
              return { ...s, completed: !s.completed };
            });
            return {
              ...ex,
              sets,
              completed: sets.every(s => s.completed),
            };
          });

          return {
            activeSession: {
              ...session,
              exercises: updatedExercises,
              isResting: becameCompleted ? true : session.isResting,
              restRemainingSeconds: becameCompleted ? restSecs : session.restRemainingSeconds,
            },
          };
        }),

      updateSetValues: (exerciseIndex, setIndex, reps, weightKg) =>
        set(state => {
          const session = state.activeSession;
          if (!session) {
            return state;
          }
          const updatedExercises = session.exercises.map((ex, eIdx) => {
            if (eIdx !== exerciseIndex) {
              return ex;
            }
            return {
              ...ex,
              sets: ex.sets.map((s, sIdx) =>
                sIdx === setIndex
                  ? {
                      ...s,
                      reps: Math.max(1, reps),
                      weightKg: Math.max(0, weightKg),
                    }
                  : s,
              ),
            };
          });
          return {
            activeSession: {
              ...session,
              exercises: updatedExercises,
            },
          };
        }),

      completeExercise: exerciseIndex =>
        set(state => {
          const session = state.activeSession;
          if (!session) {
            return state;
          }
          const updatedExercises = session.exercises.map((ex, eIdx) =>
            eIdx === exerciseIndex
              ? {
                  ...ex,
                  completed: true,
                  sets: ex.sets.map(s => ({ ...s, completed: true })),
                }
              : ex,
          );
          const nextIndex = Math.min(
            session.exercises.length - 1,
            exerciseIndex + 1,
          );
          return {
            activeSession: {
              ...session,
              exercises: updatedExercises,
              currentExerciseIndex: nextIndex,
              isResting: false,
              restRemainingSeconds: 0,
            },
          };
        }),

      startRestTimer: seconds =>
        set(state =>
          state.activeSession
            ? {
                activeSession: {
                  ...state.activeSession,
                  isResting: true,
                  restRemainingSeconds: seconds,
                },
              }
            : state,
        ),

      skipRestTimer: () =>
        set(state =>
          state.activeSession
            ? {
                activeSession: {
                  ...state.activeSession,
                  isResting: false,
                  restRemainingSeconds: 0,
                },
              }
            : state,
        ),

      tickTimers: () =>
        set(state => {
          const session = state.activeSession;
          if (!session || session.isPaused) {
            return state;
          }
          const nextRest =
            session.isResting && session.restRemainingSeconds > 1
              ? session.restRemainingSeconds - 1
              : 0;
          return {
            activeSession: {
              ...session,
              elapsedSeconds: session.elapsedSeconds + 1,
              isResting: session.isResting && nextRest > 0,
              restRemainingSeconds: nextRest,
            },
          };
        }),

      finishWorkout: () => {
        const session = get().activeSession;
        if (!session) {
          return null;
        }
        const plan = get().plans.find(p => p.id === session.workoutId) ?? get().plans[0];
        const totalVolumeKg = session.exercises.reduce(
          (sum, ex) =>
            sum +
            ex.sets.reduce(
              (setSum, s) => setSum + (s.completed ? s.reps * s.weightKg : 0),
              0,
            ),
          0,
        );
        const exercisesCompleted = session.exercises.filter(
          e => e.completed || e.sets.some(s => s.completed),
        ).length;
        const durationMinutes = Math.max(
          1,
          Math.round(session.elapsedSeconds / 60) || plan.durationMinutes,
        );
        const caloriesBurned = Math.max(
          120,
          Math.round(
            plan.estimatedCalories *
              Math.max(0.45, exercisesCompleted / Math.max(1, session.exercises.length)),
          ),
        );

        const completed: CompletedWorkout = {
          id: `hist-${Date.now()}`,
          workoutId: plan.id,
          title: plan.title,
          category: plan.category,
          completedAt: 'Just now',
          durationMinutes,
          caloriesBurned,
          totalVolumeKg: Math.round(totalVolumeKg),
          exercisesCompleted: Math.max(1, exercisesCompleted),
          totalExercises: session.exercises.length,
          prsAchieved: totalVolumeKg > 0 ? ['Progressive Overload Target Met'] : [],
          rating: 5,
        };

        set(state => {
          const updatedWeekly = state.weeklyActivity.map((point, idx) =>
            idx === state.weeklyActivity.length - 1
              ? {
                  ...point,
                  caloriesBurned: point.caloriesBurned + caloriesBurned,
                  activeMinutes: point.activeMinutes + durationMinutes,
                  workoutCompleted: true,
                }
              : point,
          );
          return {
            history: [completed, ...state.history],
            weeklyActivity: updatedWeekly,
            activeSession: null,
            lastCompletedWorkout: completed,
          };
        });

        return completed;
      },

      cancelWorkout: () => set({ activeSession: null }),

      rateWorkout: (completedId, rating) =>
        set(state => ({
          history: state.history.map(item =>
            item.id === completedId ? { ...item, rating } : item,
          ),
          lastCompletedWorkout:
            state.lastCompletedWorkout?.id === completedId
              ? { ...state.lastCompletedWorkout, rating }
              : state.lastCompletedWorkout,
        })),

      resetWorkoutDemo: () =>
        set({
          plans: WORKOUT_PLANS,
          history: INITIAL_WORKOUT_HISTORY,
          weeklyActivity: INITIAL_WEEKLY_ACTIVITY,
          activeSession: null,
          lastCompletedWorkout: null,
        }),
    }),
    {
      name: 'vitalfit-workout-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        history: state.history,
        weeklyActivity: state.weeklyActivity,
        lastCompletedWorkout: state.lastCompletedWorkout,
      }),
    },
  ),
);

