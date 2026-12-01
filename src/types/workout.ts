export type WorkoutCategory =
  | 'strength'
  | 'muscle_building'
  | 'weight_loss'
  | 'running'
  | 'endurance'
  | 'home'
  | 'gym';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  secondaryMuscles: string[];
  equipment: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  coachingCues: string[];
  defaultSets: number;
  defaultReps: string;
  defaultWeightKg: number;
  restSeconds: number;
  caloriesPerSet: number;
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: number;
  targetReps: string;
  recommendedWeightKg: number;
  restSeconds: number;
}

export interface WorkoutPlan {
  id: string;
  title: string;
  subtitle: string;
  category: WorkoutCategory;
  tags: WorkoutCategory[];
  durationMinutes: number;
  estimatedCalories: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  location: 'gym' | 'home' | 'outdoor';
  aiRecommended?: boolean;
  aiReason?: string;
  targetMuscles: string[];
  exercises: WorkoutExercise[];
}

export interface ExerciseSetLog {
  setNumber: number;
  reps: number;
  weightKg: number;
  completed: boolean;
}

export interface ActiveExerciseProgress {
  exerciseId: string;
  sets: ExerciseSetLog[];
  completed: boolean;
}

export interface ActiveWorkoutSession {
  workoutId: string;
  workoutTitle: string;
  startedAt: string;
  elapsedSeconds: number;
  isPaused: boolean;
  currentExerciseIndex: number;
  restRemainingSeconds: number;
  isResting: boolean;
  exercises: ActiveExerciseProgress[];
}

export interface CompletedWorkout {
  id: string;
  workoutId: string;
  title: string;
  category: WorkoutCategory;
  completedAt: string;
  durationMinutes: number;
  caloriesBurned: number;
  totalVolumeKg: number;
  exercisesCompleted: number;
  totalExercises: number;
  prsAchieved: string[];
  rating: number;
}

export interface WeeklyActivityPoint {
  day: string;
  caloriesBurned: number;
  activeMinutes: number;
  steps: number;
  workoutCompleted: boolean;
}

