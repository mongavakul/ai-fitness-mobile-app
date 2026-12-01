import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  Activity,
  Dumbbell,
  Flame,
  Footprints,
  Home,
  Layers,
  Zap,
} from 'lucide-react-native';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { TrainStackParamList } from '../../navigation/types';
import { useWorkoutStore } from '../../store/workoutStore';
import { useTheme } from '../../theme/theme';
import { WorkoutCategory } from '../../types/workout';

type Props = NativeStackScreenProps<TrainStackParamList, 'WorkoutCategories'>;

const CATEGORY_CARDS: {
  id: WorkoutCategory;
  title: string;
  desc: string;
  icon: React.ComponentType<{ size: number; color: string }>;
}[] = [
  { id: 'strength', title: 'Strength Training', desc: 'Compound barbell & power blocks', icon: Dumbbell },
  { id: 'muscle_building', title: 'Muscle Building', desc: 'Hypertrophy & progressive overload', icon: Layers },
  { id: 'weight_loss', title: 'Weight Loss', desc: 'High-output metabolic conditioning', icon: Flame },
  { id: 'running', title: 'Running', desc: 'Track intervals & pace progression', icon: Footprints },
  { id: 'endurance', title: 'Endurance', desc: 'Aerobic capacity & threshold', icon: Activity },
  { id: 'home', title: 'Home Workouts', desc: 'Minimal gear, high efficiency', icon: Home },
  { id: 'gym', title: 'Gym Workouts', desc: 'Full rack, cable & dumbbell splits', icon: Zap },
];

export const WorkoutCategoriesScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, typography, radius } = useTheme();
  const plans = useWorkoutStore(s => s.plans);

  return (
    <ScreenContainer>
      <Text style={[typography.h2, { color: colors.textPrimary, marginTop: 8 }]}>
        Training Categories
      </Text>
      <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4, marginBottom: 16 }]}>
        Select any discipline to jump straight into a matching program.
      </Text>

      <View style={styles.grid}>
        {CATEGORY_CARDS.map(cat => {
          const Icon = cat.icon;
          const matching = plans.filter(
            p => p.category === cat.id || p.tags.includes(cat.id),
          );
          const targetPlan = matching[0] ?? plans[0];

          return (
            <TouchableOpacity
              key={cat.id}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('WorkoutPlanDetail', { workoutId: targetPlan.id })
              }
              style={[
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.borderSubtle,
                  borderRadius: radius.lg,
                },
              ]}>
              <View style={[styles.iconWrap, { backgroundColor: colors.primaryMuted }]}>
                <Icon size={20} color={colors.primary} />
              </View>
              <Text style={[typography.subtitle, { color: colors.textPrimary, marginTop: 12 }]}>
                {cat.title}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                {cat.desc}
              </Text>
              <Text style={[styles.count, { color: colors.primary }]}>
                {matching.length} plan{matching.length === 1 ? '' : 's'} →
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: '48%', padding: 15, borderWidth: 1 },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: { fontSize: 12, fontWeight: '700', marginTop: 10 },
});

