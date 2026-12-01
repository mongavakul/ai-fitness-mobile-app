import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Plus, Search } from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { AppInput } from '../../components/inputs/AppInput';
import { HomeStackParamList } from '../../navigation/types';
import { searchFoodItems } from '../../services/mockNutritionService';
import { useNutritionStore } from '../../store/nutritionStore';
import { useTheme } from '../../theme/theme';
import { FoodItem, MealCategory } from '../../types/nutrition';

type Props = NativeStackScreenProps<HomeStackParamList, 'ManualFoodLog'>;

const CATEGORIES: MealCategory[] = ['breakfast', 'lunch', 'dinner', 'snacks'];

export const ManualFoodLogScreen: React.FC<Props> = ({ route, navigation }) => {
  const { colors, typography, radius } = useTheme();
  const logMeal = useNutritionStore(s => s.logMeal);

  const [category, setCategory] = useState<MealCategory>(
    route.params?.defaultCategory ?? 'lunch',
  );
  const [query, setQuery] = useState('');
  const [customName, setCustomName] = useState('');
  const [customCalories, setCustomCalories] = useState('');
  const [customProtein, setCustomProtein] = useState('');

  const items = searchFoodItems(query);

  const handleLogFood = (food: FoodItem) => {
    logMeal({
      name: food.name,
      category,
      servingLabel: food.servingLabel,
      quantityMultiplier: 1,
      baseMacros: food.macros,
      source: 'manual',
    });
    navigation.goBack();
  };

  const handleCustomSubmit = () => {
    if (!customName.trim()) {
      return;
    }
    const cal = parseInt(customCalories, 10) || 350;
    const protein = parseInt(customProtein, 10) || 25;
    logMeal({
      name: customName.trim(),
      category,
      servingLabel: 'Custom serving',
      quantityMultiplier: 1,
      baseMacros: {
        calories: cal,
        protein,
        carbs: Math.round((cal * 0.4) / 4),
        fat: Math.round((cal * 0.25) / 9),
      },
      source: 'manual',
    });
    navigation.goBack();
  };

  return (
    <ScreenContainer keyboardAvoiding>
      <Text style={[typography.label, { color: colors.textSecondary, marginTop: 8, marginBottom: 8 }]}>
        MEAL CATEGORY
      </Text>
      <View style={styles.catRow}>
        {CATEGORIES.map(cat => {
          const active = category === cat;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setCategory(cat)}
              style={[
                styles.catPill,
                {
                  backgroundColor: active ? colors.primary : colors.surface,
                  borderColor: active ? colors.primary : colors.borderSubtle,
                },
              ]}>
              <Text
                style={[
                  styles.catText,
                  { color: active ? colors.primaryText : colors.textPrimary },
                ]}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <AppInput
        placeholder="Search foods (e.g. chicken, oats, salmon)..."
        value={query}
        onChangeText={setQuery}
        leftIcon={<Search size={17} color={colors.textMuted} />}
      />

      {items.map(item => (
        <TouchableOpacity
          key={item.id}
          onPress={() => handleLogFood(item)}
          style={[
            styles.foodRow,
            { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.md },
          ]}>
          <View style={styles.flex}>
            <Text style={[typography.bodySemibold, { color: colors.textPrimary }]}>
              {item.name}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
              {item.servingLabel} • {item.macros.calories} kcal • P {item.macros.protein}g
            </Text>
          </View>
          <View style={[styles.plusBtn, { backgroundColor: colors.primaryMuted }]}>
            <Plus size={16} color={colors.primary} />
          </View>
        </TouchableOpacity>
      ))}

      {/* Custom Food Entry */}
      <View
        style={[
          styles.customBox,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        <Text style={[typography.subtitle, { color: colors.textPrimary, marginBottom: 10 }]}>
          Quick Custom Entry
        </Text>
        <AppInput
          label="Food Name"
          placeholder="e.g. Post-Workout Berry Smoothie"
          value={customName}
          onChangeText={setCustomName}
        />
        <View style={styles.row2}>
          <AppInput
            label="Calories (kcal)"
            placeholder="350"
            value={customCalories}
            onChangeText={setCustomCalories}
            keyboardType="numeric"
            containerStyle={styles.flex}
          />
          <AppInput
            label="Protein (g)"
            placeholder="28"
            value={customProtein}
            onChangeText={setCustomProtein}
            keyboardType="numeric"
            containerStyle={styles.flex}
          />
        </View>
        <PrimaryButton
          label="Add Custom Food"
          onPress={handleCustomSubmit}
          disabled={!customName.trim()}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  catRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  catPill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  catText: { fontSize: 12, fontWeight: '700' },
  foodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderWidth: 1,
    marginBottom: 8,
    gap: 10,
  },
  plusBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customBox: { padding: 16, borderWidth: 1, marginTop: 16 },
  row2: { flexDirection: 'row', gap: 10 },
});

