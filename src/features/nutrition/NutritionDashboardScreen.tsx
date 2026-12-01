import React, { useMemo } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Camera, Droplets, Minus, Plus, Trash2, Utensils } from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { MacroBar } from '../../components/charts/MacroBar';
import { ProgressRing } from '../../components/charts/ProgressRing';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { SectionHeader } from '../../components/common/SectionHeader';
import { HomeStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { useFitnessStore } from '../../store/fitnessStore';
import { useNutritionStore } from '../../store/nutritionStore';
import { useTheme } from '../../theme/theme';
import { MealCategory } from '../../types/nutrition';
import { calculateDailyTargets, sumMealMacros } from '../../utils/calculations';

type Props = NativeStackScreenProps<HomeStackParamList, 'NutritionDashboard'>;

const MEAL_CATEGORIES: { id: MealCategory; label: string }[] = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'dinner', label: 'Dinner' },
  { id: 'snacks', label: 'Snacks' },
];

export const NutritionDashboardScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, typography, radius } = useTheme();
  const user = useAuthStore(s => s.user);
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
  const deleteMeal = useNutritionStore(s => s.deleteMeal);
  const updateMealQuantity = useNutritionStore(s => s.updateMealQuantity);
  const waterLiters = useFitnessStore(s => s.waterLiters);
  const addWater = useFitnessStore(s => s.addWater);

  const remaining = Math.max(0, targets.calories - totals.calories);
  const calPct = Math.min(1, totals.calories / Math.max(1, targets.calories));

  return (
    <ScreenContainer>
      <GradientCard variant="hero" style={styles.hero}>
        <View style={styles.heroRow}>
          <View style={styles.flex}>
            <Badge label="DAILY NUTRITION" tone="primary" />
            <Text style={[typography.h2, { color: colors.textPrimary, marginTop: 8 }]}>
              {remaining.toLocaleString()} kcal left
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
              {totals.calories.toLocaleString()} consumed of {targets.calories.toLocaleString()} kcal target
            </Text>
          </View>
          <ProgressRing
            size={98}
            strokeWidth={9}
            progress={calPct}
            centerLabel={`${Math.round(calPct * 100)}%`}
            centerSublabel="Goal"
          />
        </View>

        <View style={styles.macrosWrap}>
          <MacroBar label="Protein" current={totals.protein} target={targets.protein} color={colors.primary} />
          <MacroBar label="Carbohydrates" current={totals.carbs} target={targets.carbs} color={colors.secondary} />
          <MacroBar label="Fat" current={totals.fat} target={targets.fat} color={colors.accentWarning} />
        </View>

        <View style={styles.heroBtns}>
          <PrimaryButton
            label="AI Meal Scanner"
            icon={<Camera size={16} color={colors.primaryText} />}
            onPress={() => navigation.navigate('MealScanner')}
            size="sm"
            style={styles.flex}
          />
          <PrimaryButton
            label="Manual Log"
            variant="secondary"
            icon={<Utensils size={15} color={colors.textPrimary} />}
            onPress={() => navigation.navigate('ManualFoodLog')}
            size="sm"
          />
        </View>
      </GradientCard>

      {/* Water Intake */}
      <View
        style={[
          styles.waterCard,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        <View style={styles.waterLeft}>
          <View style={[styles.waterIcon, { backgroundColor: 'rgba(56,189,248,0.16)' }]}>
            <Droplets size={20} color={colors.accentWater} />
          </View>
          <View>
            <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
              Hydration Tracker
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              {waterLiters.toFixed(2)}L / {targets.waterLiters}L daily goal
            </Text>
          </View>
        </View>
        <View style={styles.waterBtns}>
          <TouchableOpacity
            onPress={() => addWater(-0.25)}
            style={[styles.circleBtn, { backgroundColor: colors.surfaceElevated }]}>
            <Minus size={15} color={colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => addWater(0.25)}
            style={[styles.circleBtn, { backgroundColor: colors.primary }]}>
            <Plus size={15} color={colors.primaryText} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Meal Categories */}
      <View style={styles.section}>
        <SectionHeader title="Today's Meals" subtitle="Tap + on any category to add food" />
        {MEAL_CATEGORIES.map(cat => {
          const catMeals = meals.filter(m => m.category === cat.id);
          const catCalories = catMeals.reduce((sum, m) => sum + m.macros.calories, 0);

          return (
            <View
              key={cat.id}
              style={[
                styles.catCard,
                { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
              ]}>
              <View style={styles.catHeader}>
                <View>
                  <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                    {cat.label}
                  </Text>
                  <Text style={[typography.caption, { color: colors.textSecondary }]}>
                    {catCalories} kcal • {catMeals.length} item{catMeals.length === 1 ? '' : 's'}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('ManualFoodLog', { defaultCategory: cat.id })
                  }
                  style={[styles.addSmall, { backgroundColor: colors.primaryMuted }]}>
                  <Plus size={15} color={colors.primary} />
                  <Text style={[styles.addSmallText, { color: colors.primary }]}>Add</Text>
                </TouchableOpacity>
              </View>

              {catMeals.map(meal => (
                <View
                  key={meal.id}
                  style={[styles.mealRow, { borderTopColor: colors.borderSubtle }]}>
                  <View style={styles.flex}>
                    <View style={styles.mealTitleRow}>
                      <Text style={[typography.bodyMedium, { color: colors.textPrimary, flex: 1 }]}>
                        {meal.name}
                      </Text>
                      {meal.source === 'ai_scan' ? (
                        <Badge label="AI SCAN" tone="ai" />
                      ) : null}
                    </View>
                    <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                      {meal.macros.calories} kcal • P {meal.macros.protein}g • C {meal.macros.carbs}g • F {meal.macros.fat}g ({meal.quantityMultiplier}x)
                    </Text>
                  </View>
                  <View style={styles.mealActions}>
                    <TouchableOpacity
                      onPress={() =>
                        updateMealQuantity(meal.id, meal.quantityMultiplier + 0.5)
                      }
                      style={[styles.qtyBtn, { backgroundColor: colors.surfaceElevated }]}>
                      <Text style={[styles.qtyText, { color: colors.primary }]}>+0.5x</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => deleteMeal(meal.id)}
                      style={styles.trashBtn}>
                      <Trash2 size={15} color={colors.accentDanger} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          );
        })}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { marginTop: 8 },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  macrosWrap: { marginTop: 14 },
  heroBtns: { flexDirection: 'row', gap: 10, marginTop: 10 },
  waterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderWidth: 1,
    marginTop: 14,
  },
  waterLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  waterIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waterBtns: { flexDirection: 'row', gap: 8 },
  circleBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: { marginTop: 20 },
  catCard: { padding: 14, borderWidth: 1, marginBottom: 12 },
  catHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  addSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  addSmallText: { fontSize: 12, fontWeight: '700' },
  mealRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    marginTop: 10,
    borderTopWidth: 1,
    gap: 8,
  },
  mealTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  mealActions: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  qtyBtn: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8 },
  qtyText: { fontSize: 11, fontWeight: '700' },
  trashBtn: { padding: 6 },
});

