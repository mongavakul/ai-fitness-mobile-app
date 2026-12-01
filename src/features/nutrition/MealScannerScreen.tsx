import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Camera,
  CheckCircle2,
  Image as ImageIcon,
  ScanLine,
  Sparkles,
} from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { AI_SCAN_PRESETS } from '../../mockData/nutrition';
import { HomeStackParamList } from '../../navigation/types';
import { simulateMealScan } from '../../services/mockNutritionService';
import { useNutritionStore } from '../../store/nutritionStore';
import { useTheme } from '../../theme/theme';
import { AIScanPreset, MealCategory } from '../../types/nutrition';

type Props = NativeStackScreenProps<HomeStackParamList, 'MealScanner'>;

const CATEGORIES: MealCategory[] = ['breakfast', 'lunch', 'dinner', 'snacks'];

export const MealScannerScreen: React.FC<Props> = ({ route, navigation }) => {
  const { colors, typography, radius } = useTheme();
  const logMeal = useNutritionStore(s => s.logMeal);

  const [sourceMode, setSourceMode] = useState<'camera' | 'gallery'>('camera');
  const [selectedPresetId, setSelectedPresetId] = useState(AI_SCAN_PRESETS[0].id);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<AIScanPreset | null>(null);
  const [multiplier, setMultiplier] = useState(1);
  const [category, setCategory] = useState<MealCategory>(
    route.params?.defaultCategory ?? 'dinner',
  );

  const handleScan = async (presetId?: string) => {
    setIsScanning(true);
    setScanResult(null);
    const result = await simulateMealScan(presetId ?? selectedPresetId);
    setScanResult(result);
    setCategory(route.params?.defaultCategory ?? result.suggestedCategory);
    setMultiplier(1);
    setIsScanning(false);
  };

  const totals = scanResult
    ? scanResult.detectedItems.reduce(
        (acc, item) => ({
          calories: acc.calories + Math.round(item.macros.calories * multiplier),
          protein: acc.protein + Math.round(item.macros.protein * multiplier),
          carbs: acc.carbs + Math.round(item.macros.carbs * multiplier),
          fat: acc.fat + Math.round(item.macros.fat * multiplier),
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 },
      )
    : null;

  const handleSave = () => {
    if (!scanResult || !totals) {
      return;
    }
    const baseTotals = scanResult.detectedItems.reduce(
      (acc, item) => ({
        calories: acc.calories + item.macros.calories,
        protein: acc.protein + item.macros.protein,
        carbs: acc.carbs + item.macros.carbs,
        fat: acc.fat + item.macros.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );
    logMeal({
      name: scanResult.label,
      category,
      servingLabel: `${scanResult.detectedItems.length} recognized items`,
      quantityMultiplier: multiplier,
      baseMacros: baseTotals,
      source: 'ai_scan',
      confidence: scanResult.detectedItems[0]?.confidence ?? 0.94,
    });
    navigation.goBack();
  };

  return (
    <ScreenContainer>
      <View style={styles.modeRow}>
        <TouchableOpacity
          onPress={() => setSourceMode('camera')}
          style={[
            styles.modeBtn,
            {
              backgroundColor: sourceMode === 'camera' ? colors.primary : colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}>
          <Camera size={16} color={sourceMode === 'camera' ? colors.primaryText : colors.textPrimary} />
          <Text
            style={[
              styles.modeText,
              { color: sourceMode === 'camera' ? colors.primaryText : colors.textPrimary },
            ]}>
            Camera Capture
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setSourceMode('gallery')}
          style={[
            styles.modeBtn,
            {
              backgroundColor: sourceMode === 'gallery' ? colors.primary : colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}>
          <ImageIcon size={16} color={sourceMode === 'gallery' ? colors.primaryText : colors.textPrimary} />
          <Text
            style={[
              styles.modeText,
              { color: sourceMode === 'gallery' ? colors.primaryText : colors.textPrimary },
            ]}>
            Photo Gallery
          </Text>
        </TouchableOpacity>
      </View>

      {/* Simulated Viewfinder */}
      <GradientCard variant="card" style={styles.viewfinder}>
        <View style={[styles.scanFrame, { borderColor: colors.primary, borderRadius: radius.md }]}>
          {isScanning ? (
            <View style={styles.scanningCenter}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={[typography.subtitle, { color: colors.primary, marginTop: 12 }]}>
                Analyzing ingredients & portion mass...
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                Simulated AI Nutrition Vision
              </Text>
            </View>
          ) : (
            <View style={styles.scanningCenter}>
              <ScanLine size={42} color={colors.primary} />
              <Text style={[typography.subtitle, { color: colors.textPrimary, marginTop: 10 }]}>
                {sourceMode === 'camera' ? 'Simulated Meal Viewfinder' : 'Sample Gallery Photo Ready'}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4, textAlign: 'center' }]}>
                Select a sample meal below and tap Scan Meal to simulate AI macro recognition.
              </Text>
            </View>
          )}
        </View>

        <Text style={[typography.label, { color: colors.textSecondary, marginTop: 14, marginBottom: 8 }]}>
          CHOOSE DEMO MEAL SAMPLE
        </Text>
        {AI_SCAN_PRESETS.map(preset => {
          const active = preset.id === selectedPresetId;
          return (
            <TouchableOpacity
              key={preset.id}
              onPress={() => setSelectedPresetId(preset.id)}
              style={[
                styles.presetRow,
                {
                  backgroundColor: active ? colors.primaryMuted : colors.surfaceElevated,
                  borderColor: active ? colors.primary : colors.borderSubtle,
                  borderRadius: radius.md,
                },
              ]}>
              <View style={styles.flex}>
                <Text style={[typography.bodySemibold, { color: colors.textPrimary }]}>
                  {preset.label}
                </Text>
                <Text style={[typography.caption, { color: colors.textSecondary }]}>
                  {preset.description}
                </Text>
              </View>
              {active ? <CheckCircle2 size={18} color={colors.primary} /> : null}
            </TouchableOpacity>
          );
        })}

        <PrimaryButton
          label={isScanning ? 'Scanning...' : 'Scan Meal with AI'}
          icon={<Sparkles size={16} color={colors.primaryText} />}
          onPress={() => handleScan()}
          loading={isScanning}
          style={styles.scanBtn}
        />
      </GradientCard>

      {/* AI Recognition Output */}
      {scanResult && totals ? (
        <View
          style={[
            styles.resultCard,
            { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
          ]}>
          <View style={styles.rowBetween}>
            <Badge label={scanResult.imageTag} tone="ai" />
            <Text style={[typography.h3, { color: colors.primary }]}>
              {totals.calories} kcal
            </Text>
          </View>
          <Text style={[typography.h3, { color: colors.textPrimary, marginTop: 10 }]}>
            {scanResult.label}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
            {scanResult.aiTip}
          </Text>

          <View style={styles.macroSummary}>
            <Text style={[styles.macroItem, { color: colors.primary }]}>P {totals.protein}g</Text>
            <Text style={[styles.macroItem, { color: colors.secondary }]}>C {totals.carbs}g</Text>
            <Text style={[styles.macroItem, { color: colors.accentWarning }]}>F {totals.fat}g</Text>
          </View>

          {scanResult.detectedItems.map((item, idx) => (
            <View
              key={idx}
              style={[styles.detectedRow, { borderTopColor: colors.borderSubtle }]}>
              <View style={styles.flex}>
                <Text style={[typography.bodyMedium, { color: colors.textPrimary }]}>
                  {item.name}
                </Text>
                <Text style={[typography.caption, { color: colors.textMuted }]}>
                  {item.servingLabel} • {Math.round(item.confidence * 100)}% confidence
                </Text>
              </View>
              <Text style={[typography.bodySemibold, { color: colors.textPrimary }]}>
                {Math.round(item.macros.calories * multiplier)} kcal
              </Text>
            </View>
          ))}

          {/* Edit Quantity Multiplier */}
          <Text style={[typography.label, { color: colors.textSecondary, marginTop: 14, marginBottom: 8 }]}>
            ADJUST PORTION QUANTITY
          </Text>
          <View style={styles.pillsRow}>
            {[0.5, 1, 1.5, 2].map(val => {
              const active = multiplier === val;
              return (
                <TouchableOpacity
                  key={val}
                  onPress={() => setMultiplier(val)}
                  style={[
                    styles.multPill,
                    {
                      backgroundColor: active ? colors.primary : colors.surfaceElevated,
                      borderColor: active ? colors.primary : colors.borderSubtle,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.multText,
                      { color: active ? colors.primaryText : colors.textPrimary },
                    ]}>
                    {val}x
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Meal Category */}
          <Text style={[typography.label, { color: colors.textSecondary, marginTop: 14, marginBottom: 8 }]}>
            SAVE TO MEAL CATEGORY
          </Text>
          <View style={styles.pillsRow}>
            {CATEGORIES.map(cat => {
              const active = category === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setCategory(cat)}
                  style={[
                    styles.multPill,
                    {
                      backgroundColor: active ? colors.primaryMuted : colors.surfaceElevated,
                      borderColor: active ? colors.primary : colors.borderSubtle,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.multText,
                      { color: active ? colors.primary : colors.textSecondary },
                    ]}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <PrimaryButton
            label="Save Meal to Nutrition History"
            onPress={handleSave}
            size="lg"
            style={styles.saveBtn}
          />
        </View>
      ) : null}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  modeRow: { flexDirection: 'row', gap: 10, marginTop: 8, marginBottom: 12 },
  modeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
  },
  modeText: { fontSize: 13, fontWeight: '700' },
  viewfinder: { marginBottom: 14 },
  scanFrame: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    padding: 20,
    minHeight: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanningCenter: { alignItems: 'center' },
  presetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    marginBottom: 8,
    gap: 10,
  },
  scanBtn: { marginTop: 6 },
  resultCard: { padding: 16, borderWidth: 1 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  macroSummary: { flexDirection: 'row', gap: 16, marginTop: 10, marginBottom: 6 },
  macroItem: { fontSize: 13, fontWeight: '800' },
  detectedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
  },
  pillsRow: { flexDirection: 'row', gap: 8 },
  multPill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  multText: { fontSize: 12, fontWeight: '700' },
  saveBtn: { marginTop: 18 },
});

