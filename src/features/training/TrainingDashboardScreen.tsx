import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Clock,
  Dumbbell,
  Flame,
  History,
  LayoutGrid,
  Play,
  Sparkles,
} from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { SectionHeader } from '../../components/common/SectionHeader';
import { WORKOUT_CATEGORIES } from '../../mockData/workouts';
import { TrainStackParamList } from '../../navigation/types';
import { useWorkoutStore } from '../../store/workoutStore';
import { useTheme } from '../../theme/theme';
import { WorkoutCategory } from '../../types/workout';

type Props = NativeStackScreenProps<TrainStackParamList, 'TrainingDashboard'>;

export const TrainingDashboardScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, typography, radius } = useTheme();
  const plans = useWorkoutStore(s => s.plans);
  const history = useWorkoutStore(s => s.history);
  const [selectedCat, setSelectedCat] = useState<WorkoutCategory | 'all'>('all');

  const filteredPlans =
    selectedCat === 'all'
      ? plans
      : plans.filter(p => p.category === selectedCat || p.tags.includes(selectedCat));

  const recommended = plans.find(p => p.aiRecommended) ?? plans[0];

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View>
          <Text style={[typography.label, { color: colors.primary }]}>
            TRAINING HUB
          </Text>
          <Text style={[typography.h1, { color: colors.textPrimary, marginTop: 2 }]}>
            Workouts & Plans
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={() => navigation.navigate('WorkoutCategories')}
            style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.borderSubtle }]}>
            <LayoutGrid size={18} color={colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('TrainingHistory')}
            style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.borderSubtle }]}>
            <History size={18} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* AI Spotlight */}
      <GradientCard
        variant="hero"
        onPress={() => navigation.navigate('WorkoutPlanDetail', { workoutId: recommended.id })}>
        <View style={styles.rowBetween}>
          <View style={styles.aiTag}>
            <Sparkles size={14} color={colors.primary} />
            <Text style={[styles.aiTagText, { color: colors.primary }]}>
              RECOMMENDED FOR TODAY
            </Text>
          </View>
          <Badge label={recommended.location.toUpperCase()} tone="neutral" />
        </View>
        <Text style={[typography.h2, { color: colors.textPrimary, marginTop: 10 }]}>
          {recommended.title}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
          {recommended.aiReason ?? recommended.subtitle}
        </Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Clock size={14} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {recommended.durationMinutes} min
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Flame size={14} color={colors.accentWarning} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {recommended.estimatedCalories} kcal
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Dumbbell size={14} color={colors.primary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {recommended.exercises.length} exercises
            </Text>
          </View>
        </View>
        <View style={styles.heroBtns}>
          <PrimaryButton
            label="Start Session"
            icon={<Play size={15} color={colors.primaryText} />}
            onPress={() => navigation.navigate('ActiveWorkout', { workoutId: recommended.id })}
            size="sm"
            style={styles.flex}
          />
          <PrimaryButton
            label="Details"
            variant="secondary"
            onPress={() => navigation.navigate('WorkoutPlanDetail', { workoutId: recommended.id })}
            size="sm"
          />
        </View>
      </GradientCard>

      {/* Category Filter Strip */}
      <View style={styles.section}>
        <SectionHeader
          title="Categories"
          actionLabel="Browse All"
          onActionPress={() => navigation.navigate('WorkoutCategories')}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catScroll}>
          {WORKOUT_CATEGORIES.map(cat => {
            const active = selectedCat === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCat(cat.id)}
                style={[
                  styles.catChip,
                  {
                    backgroundColor: active ? colors.primary : colors.surface,
                    borderColor: active ? colors.primary : colors.borderSubtle,
                  },
                ]}>
                <Text
                  style={[
                    styles.catChipText,
                    { color: active ? colors.primaryText : colors.textPrimary },
                  ]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Workout Plans */}
      <View style={styles.section}>
        <SectionHeader
          title="Workout Programs"
          subtitle={`${filteredPlans.length} matching plans`}
        />
        {filteredPlans.map(plan => (
          <TouchableOpacity
            key={plan.id}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('WorkoutPlanDetail', { workoutId: plan.id })}
            style={[
              styles.planCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
                borderRadius: radius.lg,
              },
            ]}>
            <View style={styles.rowBetween}>
              <Badge
                label={plan.category.replace('_', ' ').toUpperCase()}
                tone={plan.aiRecommended ? 'primary' : 'neutral'}
              />
              <Text style={[typography.caption, { color: colors.textMuted }]}>
                {plan.difficulty.toUpperCase()} • {plan.location.toUpperCase()}
              </Text>
            </View>
            <Text style={[typography.h3, { color: colors.textPrimary, marginTop: 10 }]}>
              {plan.title}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 3 }]}>
              {plan.subtitle}
            </Text>
            <View style={[styles.metaRow, { marginTop: 12 }]}>
              <Text style={[styles.planMeta, { color: colors.primary }]}>
                {plan.durationMinutes} min
              </Text>
              <Text style={[styles.planMeta, { color: colors.textSecondary }]}>
                • {plan.estimatedCalories} kcal
              </Text>
              <Text style={[styles.planMeta, { color: colors.textSecondary }]}>
                • {plan.exercises.length} exercises
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recent History */}
      <View style={styles.section}>
        <SectionHeader
          title="Recent History"
          actionLabel="Full Log"
          onActionPress={() => navigation.navigate('TrainingHistory')}
        />
        {history.slice(0, 2).map(item => (
          <View
            key={item.id}
            style={[
              styles.historyRow,
              {
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
                borderRadius: radius.md,
              },
            ]}>
            <View style={styles.flex}>
              <Text style={[typography.bodySemibold, { color: colors.textPrimary }]}>
                {item.title}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                {item.completedAt} • {item.durationMinutes} min • {item.caloriesBurned} kcal
              </Text>
            </View>
            {item.totalVolumeKg > 0 ? (
              <Badge label={`${item.totalVolumeKg.toLocaleString()} kg`} tone="success" />
            ) : (
              <Badge label="CARDIO" tone="ai" />
            )}
          </View>
        ))}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 16,
  },
  headerActions: { flexDirection: 'row', gap: 8 },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  aiTag: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  aiTagText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.6 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 10 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metaText: { fontSize: 12, fontWeight: '600' },
  heroBtns: { flexDirection: 'row', gap: 10, marginTop: 14 },
  section: { marginTop: 22 },
  catScroll: { gap: 8 },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
  },
  catChipText: { fontSize: 13, fontWeight: '700' },
  planCard: { padding: 16, borderWidth: 1, marginBottom: 12 },
  planMeta: { fontSize: 12, fontWeight: '700' },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderWidth: 1,
    marginBottom: 8,
    gap: 10,
  },
});

