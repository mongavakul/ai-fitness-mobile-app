import React, { useMemo } from 'react';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Bell,
  Bot,
  Camera,
  Droplets,
  Flame,
  Footprints,
  Play,
  Plus,
  Sparkles,
  Target,
  Utensils,
} from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { StatCard } from '../../components/cards/StatCard';
import { MacroBar } from '../../components/charts/MacroBar';
import { ProgressRing } from '../../components/charts/ProgressRing';
import { WeeklyBarChart } from '../../components/charts/WeeklyBarChart';
import { Avatar } from '../../components/common/Avatar';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { SectionHeader } from '../../components/common/SectionHeader';
import { HomeStackParamList, MainTabParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { useFitnessStore } from '../../store/fitnessStore';
import { useNutritionStore } from '../../store/nutritionStore';
import { useWorkoutStore } from '../../store/workoutStore';
import { useTheme } from '../../theme/theme';
import { calculateDailyTargets, sumMealMacros } from '../../utils/calculations';
import { formatNumber, getGreeting } from '../../utils/formatters';

type Props = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'HomeDashboard'>,
  BottomTabScreenProps<MainTabParamList>
>;

export const HomeDashboardScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, typography, radius } = useTheme();
  const user = useAuthStore(s => s.user);
  const stepsToday = useFitnessStore(s => s.stepsToday);
  const stepsTarget = useFitnessStore(s => s.stepsTarget);
  const caloriesBurnedToday = useFitnessStore(s => s.caloriesBurnedToday);
  const waterLiters = useFitnessStore(s => s.waterLiters);
  const notifications = useFitnessStore(s => s.notifications);
  const addWater = useFitnessStore(s => s.addWater);
  const addSteps = useFitnessStore(s => s.addSteps);

  const plans = useWorkoutStore(s => s.plans);
  const history = useWorkoutStore(s => s.history);
  const weeklyActivity = useWorkoutStore(s => s.weeklyActivity);

  const meals = useNutritionStore(s => s.meals);
  const targets = useMemo(
    () =>
      calculateDailyTargets(
        user.weightKg,
        user.heightCm,
        user.age,
        user.goal,
        user.weeklyDays,
        user.dietaryPreference,
      ),
    [user],
  );
  const totals = useMemo(() => sumMealMacros(meals), [meals]);

  const unreadCount = notifications.filter(n => !n.read).length;
  const recommendedWorkout = plans.find(p => p.aiRecommended) ?? plans[0];
  const workoutCompletionCount = weeklyActivity.filter(d => d.workoutCompleted).length;
  const workoutCompletionPct = Math.min(
    1,
    workoutCompletionCount / Math.max(1, user.weeklyDays),
  );
  const caloriePct = Math.min(1, totals.calories / Math.max(1, targets.calories));
  const remainingCalories = Math.max(0, targets.calories - totals.calories);

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.navigate('ProfileTab', { screen: 'ProfileMain' })}
          style={styles.profileRow}>
          <Avatar
            initials={user.avatarInitials}
            color={user.avatarColor}
            size={46}
            isPro={user.subscriptionTier === 'premium_annual'}
          />
          <View style={styles.greetingWrap}>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              {getGreeting()},
            </Text>
            <View style={styles.nameRow}>
              <Text style={[typography.h2, { color: colors.textPrimary }]}>
                {user.fullName.split(' ')[0]}
              </Text>
              <Badge
                label={user.subscriptionTier === 'premium_annual' ? 'PRO' : 'STREAK ' + user.streakDays + 'D'}
                tone="primary"
                style={styles.streakBadge}
              />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('NotificationsCenter')}
          style={[
            styles.bellBtn,
            { backgroundColor: colors.surface, borderColor: colors.borderSubtle },
          ]}>
          <Bell size={20} color={colors.textPrimary} />
          {unreadCount > 0 ? (
            <View style={[styles.unreadDot, { backgroundColor: colors.primary }]}>
              <Text style={[styles.unreadText, { color: colors.primaryText }]}>
                {unreadCount}
              </Text>
            </View>
          ) : null}
        </TouchableOpacity>
      </View>

      {/* Daily Activity Summary Hero */}
      <GradientCard variant="hero" style={styles.section}>
        <View style={styles.heroSummaryRow}>
          <View style={styles.flex}>
            <Badge label="DAILY ACTIVITY SUMMARY" tone="primary" />
            <Text style={[typography.h2, { color: colors.textPrimary, marginTop: 10 }]}>
              {Math.round(workoutCompletionPct * 100)}% Weekly Goal
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
              {workoutCompletionCount} of {user.weeklyDays} sessions completed • {history.length} recent logs
            </Text>
            <View style={styles.heroMiniStats}>
              <View>
                <Text style={[typography.label, { color: colors.textMuted }]}>BURNED</Text>
                <Text style={[typography.subtitle, { color: colors.primary }]}>
                  {formatNumber(caloriesBurnedToday)} kcal
                </Text>
              </View>
              <View>
                <Text style={[typography.label, { color: colors.textMuted }]}>REMAINING</Text>
                <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                  {formatNumber(remainingCalories)} kcal
                </Text>
              </View>
            </View>
          </View>
          <ProgressRing
            size={104}
            strokeWidth={10}
            progress={caloriePct}
            centerLabel={`${Math.round(caloriePct * 100)}%`}
            centerSublabel="Calories"
          />
        </View>
      </GradientCard>

      {/* KPI Grid: Steps, Burned, Consumed, Water */}
      <View style={styles.kpiRow}>
        <StatCard
          label="Steps"
          value={formatNumber(stepsToday)}
          sublabel={`Goal ${formatNumber(stepsTarget)} • +500 tap`}
          icon={<Footprints size={16} color={colors.secondary} />}
          accentColor={colors.secondary}
          onPress={() => addSteps(500)}
        />
        <StatCard
          label="Calories Burned"
          value={`${formatNumber(caloriesBurnedToday)}`}
          sublabel="Active kcal today"
          icon={<Flame size={16} color={colors.accentWarning} />}
          accentColor={colors.accentWarning}
          onPress={() => navigation.navigate('TrainTab', { screen: 'TrainingDashboard' })}
        />
      </View>

      <View style={[styles.kpiRow, { marginTop: 10 }]}>
        <StatCard
          label="Consumed"
          value={`${formatNumber(totals.calories)}`}
          sublabel={`Target ${formatNumber(targets.calories)} kcal`}
          icon={<Utensils size={16} color={colors.primary} />}
          accentColor={colors.primary}
          onPress={() => navigation.navigate('NutritionDashboard')}
        />
        <View
          style={[
            styles.waterCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
              borderRadius: radius.lg,
            },
          ]}>
          <View style={styles.waterTop}>
            <View style={[styles.waterIcon, { backgroundColor: 'rgba(56, 189, 248, 0.16)' }]}>
              <Droplets size={16} color={colors.accentWater} />
            </View>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Water</Text>
          </View>
          <Text style={[typography.statMedium, { color: colors.textPrimary, marginTop: 8 }]}>
            {waterLiters.toFixed(2)}L
          </Text>
          <View style={styles.waterControls}>
            <Text style={[styles.waterGoal, { color: colors.textMuted }]}>
              /{targets.waterLiters}L
            </Text>
            <TouchableOpacity
              onPress={() => addWater(0.25)}
              style={[styles.waterAddBtn, { backgroundColor: 'rgba(56, 189, 248, 0.2)' }]}>
              <Plus size={14} color={colors.accentWater} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Today's Recommended Workout */}
      <View style={styles.section}>
        <SectionHeader
          title="Today's Recommended Workout"
          actionLabel="All Plans"
          onActionPress={() => navigation.navigate('TrainTab', { screen: 'TrainingDashboard' })}
        />
        <GradientCard
          variant="card"
          onPress={() =>
            navigation.navigate('WorkoutPlanDetail', { workoutId: recommendedWorkout.id })
          }>
          <View style={styles.rowBetween}>
            <Badge label="AI ADAPTIVE PICK" tone="primary" />
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              {recommendedWorkout.durationMinutes} min • {recommendedWorkout.estimatedCalories} kcal
            </Text>
          </View>
          <Text style={[typography.h3, { color: colors.textPrimary, marginTop: 10 }]}>
            {recommendedWorkout.title}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
            {recommendedWorkout.aiReason ?? recommendedWorkout.subtitle}
          </Text>
          <View style={styles.workoutBtnRow}>
            <PrimaryButton
              label="Start Workout"
              icon={<Play size={16} color={colors.primaryText} />}
              onPress={() =>
                navigation.navigate('ActiveWorkout', { workoutId: recommendedWorkout.id })
              }
              size="sm"
              style={styles.flex}
            />
            <PrimaryButton
              label="View Plan"
              variant="secondary"
              onPress={() =>
                navigation.navigate('WorkoutPlanDetail', { workoutId: recommendedWorkout.id })
              }
              size="sm"
            />
          </View>
        </GradientCard>
      </View>

      {/* AI Coach Recommendation */}
      <View style={styles.section}>
        <GradientCard
          variant="ai"
          onPress={() => navigation.navigate('AICoachTab', { screen: 'AICoachMain' })}>
          <View style={styles.rowBetween}>
            <View style={styles.coachTitleRow}>
              <Bot size={18} color="#FFFFFF" />
              <Text style={styles.coachLabel}>VITALFIT AI COACH INSIGHT</Text>
            </View>
            <Sparkles size={16} color="#FFFFFF" />
          </View>
          <Text style={styles.coachMessage}>
            “Your upper-body readiness is 92% today. Bench Press +2.5 kg progression is unlocked — tap to chat or adjust intensity.”
          </Text>
          <Text style={[styles.coachLink, { color: colors.primary }]}>Open AI Coach →</Text>
        </GradientCard>
      </View>

      {/* Weekly Activity Graph */}
      <View style={styles.section}>
        <WeeklyBarChart data={weeklyActivity} />
      </View>

      {/* Nutrition Summary Card */}
      <View style={styles.section}>
        <SectionHeader
          title="Nutrition Summary"
          subtitle={`${meals.length} meals logged today`}
          actionLabel="Open Tracker"
          onActionPress={() => navigation.navigate('NutritionDashboard')}
        />
        <View
          style={[
            styles.cardBox,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
              borderRadius: radius.lg,
            },
          ]}>
          <MacroBar
            label="Protein"
            current={totals.protein}
            target={targets.protein}
            color={colors.primary}
          />
          <MacroBar
            label="Carbohydrates"
            current={totals.carbs}
            target={targets.carbs}
            color={colors.secondary}
          />
          <MacroBar
            label="Fat"
            current={totals.fat}
            target={targets.fat}
            color={colors.accentWarning}
          />
          <View style={styles.nutriActions}>
            <PrimaryButton
              label="AI Meal Scanner"
              icon={<Camera size={16} color={colors.primaryText} />}
              onPress={() => navigation.navigate('MealScanner')}
              size="sm"
              style={styles.flex}
            />
            <PrimaryButton
              label="Log Food"
              variant="secondary"
              onPress={() => navigation.navigate('ManualFoodLog')}
              size="sm"
            />
          </View>
        </View>
      </View>

      {/* Weekly Streak & Upcoming Goal */}
      <View style={styles.section}>
        <View
          style={[
            styles.cardBox,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
              borderRadius: radius.lg,
            },
          ]}>
          <View style={styles.rowBetween}>
            <View style={styles.goalLeft}>
              <Target size={18} color={colors.primary} />
              <Text style={[typography.subtitle, { color: colors.textPrimary, marginLeft: 8 }]}>
                Upcoming Goal
              </Text>
            </View>
            <Badge label={user.upcomingGoalDate} tone="success" />
          </View>
          <Text style={[typography.bodySemibold, { color: colors.textPrimary, marginTop: 10 }]}>
            {user.upcomingGoalTitle}
          </Text>
          <View style={[styles.goalTrack, { backgroundColor: colors.surfaceHighlight }]}>
            <View
              style={[
                styles.goalFill,
                {
                  backgroundColor: colors.primary,
                  width: `${Math.round(user.upcomingGoalProgress * 100)}%`,
                },
              ]}
            />
          </View>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 6 }]}>
            {Math.round(user.upcomingGoalProgress * 100)}% complete • {user.streakDays}-day active streak
          </Text>
        </View>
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
  profileRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  greetingWrap: { marginLeft: 12 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  streakBadge: { marginTop: 2 },
  bellBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  unreadText: { fontSize: 10, fontWeight: '900' },
  section: { marginTop: 18 },
  heroSummaryRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  heroMiniStats: { flexDirection: 'row', gap: 20, marginTop: 12 },
  kpiRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  waterCard: { flex: 1, padding: 14, borderWidth: 1 },
  waterTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  waterIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waterControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 3,
  },
  waterGoal: { fontSize: 12, fontWeight: '500' },
  waterAddBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  workoutBtnRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  coachTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  coachLabel: { color: '#FFFFFF', fontSize: 11, fontWeight: '800', letterSpacing: 0.7 },
  coachMessage: { color: '#F8FAFC', fontSize: 14, lineHeight: 20, marginTop: 10, fontWeight: '500' },
  coachLink: { fontSize: 13, fontWeight: '800', marginTop: 10 },
  cardBox: { padding: 16, borderWidth: 1 },
  nutriActions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  goalLeft: { flexDirection: 'row', alignItems: 'center' },
  goalTrack: { height: 8, borderRadius: 999, overflow: 'hidden', marginTop: 10 },
  goalFill: { height: '100%', borderRadius: 999 },
});

