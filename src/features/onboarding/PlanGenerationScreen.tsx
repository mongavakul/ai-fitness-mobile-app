import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CheckCircle2, Sparkles } from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { ProgressRing } from '../../components/charts/ProgressRing';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { useAuthStore } from '../../store/authStore';
import { useTheme } from '../../theme/theme';
import { formatGoalLabel } from '../../utils/formatters';

const BUILDING_PHASES = [
  'Analyzing goal & training history...',
  'Calibrating weekly strength & cardio split...',
  'Calculating daily calories & macro targets...',
  'Finalising VITALFIT AI Coach memory...',
];

export const PlanGenerationScreen: React.FC = () => {
  const { colors, typography, radius } = useTheme();
  const generatedPlan = useAuthStore(s => s.generatedPlan);
  const user = useAuthStore(s => s.user);
  const finalizeOnboarding = useAuthStore(s => s.finalizeOnboarding);

  const [progress, setProgress] = useState(0.2);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [ready, setReady] = useState(false);

  // Keep onboarding screen mounted until user taps Enter Dashboard
  useEffect(() => {
    const t1 = setTimeout(() => {
      setProgress(0.52);
      setPhaseIdx(1);
    }, 550);
    const t2 = setTimeout(() => {
      setProgress(0.82);
      setPhaseIdx(2);
    }, 1150);
    const t3 = setTimeout(() => {
      setProgress(1);
      setPhaseIdx(3);
      setReady(true);
    }, 1750);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleEnterApp = () => {
    finalizeOnboarding();
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Badge label="STEP 10 OF 10 • AI BLUEPRINT" tone="ai" />
        <Text style={[typography.h1, { color: colors.textPrimary, marginTop: 12 }]}>
          {ready ? 'Your Plan Is Ready' : 'Building Your AI Plan'}
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 6 }]}>
          {BUILDING_PHASES[3]}
        </Text>
      </View>

      <View style={styles.ringWrap}>
        <ProgressRing
          size={156}
          strokeWidth={12}
          progress={progress}
          centerLabel={`${Math.round(progress * 100)}%`}
          centerSublabel={ready ? 'Calibrated' : 'Generating'}
        />
      </View>

      <GradientCard variant="hero" style={styles.planCard}>
        <View style={styles.rowBetween}>
          <Text style={[typography.label, { color: colors.primary }]}>
            {formatGoalLabel(user.goal)}
          </Text>
          <Sparkles size={18} color={colors.primary} />
        </View>
        <Text style={[typography.h2, { color: colors.textPrimary, marginTop: 8 }]}>
          {generatedPlan.planTitle}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 6 }]}>
          {generatedPlan.aiSummary}
        </Text>

        <View style={styles.macroGrid}>
          <View style={[styles.macroBox, { backgroundColor: colors.surface, borderRadius: radius.md }]}>
            <Text style={[typography.statMedium, { color: colors.primary }]}>
              {generatedPlan.dailyCalories}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>kcal / day</Text>
          </View>
          <View style={[styles.macroBox, { backgroundColor: colors.surface, borderRadius: radius.md }]}>
            <Text style={[typography.statMedium, { color: colors.secondary }]}>
              {generatedPlan.proteinGrams}g
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Protein</Text>
          </View>
          <View style={[styles.macroBox, { backgroundColor: colors.surface, borderRadius: radius.md }]}>
            <Text style={[typography.statMedium, { color: colors.textPrimary }]}>
              {generatedPlan.weeklyWorkouts}x
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Per week</Text>
          </View>
        </View>
      </GradientCard>

      <View
        style={[
          styles.splitCard,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        <Text style={[typography.subtitle, { color: colors.textPrimary, marginBottom: 10 }]}>
          Weekly Focus Split
        </Text>
        {generatedPlan.focusSplit.map((item, idx) => (
          <View key={idx} style={styles.splitRow}>
            <CheckCircle2 size={16} color={colors.primary} />
            <Text style={[typography.bodyMedium, { color: colors.textPrimary }]}>
              Session {idx + 1}: {item}
            </Text>
          </View>
        ))}
        <Text style={[typography.caption, { color: colors.textMuted, marginTop: 8 }]}>
          Estimated timeline to milestone: {generatedPlan.estimatedWeeksToGoal} weeks
        </Text>
      </View>

      <View style={styles.ctaWrap}>
        <PrimaryButton
          label={ready ? 'Enter VITALFIT AI Dashboard' : 'Finalising Plan...'}
          onPress={handleEnterApp}
          disabled={!ready}
          size="lg"
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: { marginTop: 12 },
  ringWrap: { alignItems: 'center', marginVertical: 24 },
  planCard: { marginBottom: 14 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  macroGrid: { flexDirection: 'row', gap: 10, marginTop: 14 },
  macroBox: { flex: 1, padding: 12, alignItems: 'center' },
  splitCard: { padding: 16, borderWidth: 1 },
  splitRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  ctaWrap: { marginTop: 22 },
});
