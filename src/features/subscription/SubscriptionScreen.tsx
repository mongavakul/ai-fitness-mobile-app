import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Crown,
  ShieldCheck,
} from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { SUBSCRIPTION_PLANS } from '../../mockData/subscriptions';
import { useAuthStore } from '../../store/authStore';
import { useFitnessStore } from '../../store/fitnessStore';
import { useTheme } from '../../theme/theme';
import { SubscriptionTier } from '../../types/user';

export const SubscriptionScreen: React.FC = () => {
  const { colors, typography, radius } = useTheme();
  const currentTier = useAuthStore(s => s.user.subscriptionTier);
  const upgradeToPremium = useAuthStore(s => s.upgradeToPremium);
  const downgradeToFree = useAuthStore(s => s.downgradeToFree);
  const pushNotification = useFitnessStore(s => s.pushNotification);

  const [selectedPlan, setSelectedPlan] = useState<SubscriptionTier>('premium_annual');
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState<
    'idle' | 'success' | 'failed'
  >('idle');

  const handleSimulatedCheckout = async (simulateFailure: boolean) => {
    setIsProcessing(true);
    setCheckoutStatus('idle');
    await new Promise<void>(resolve => setTimeout(() => resolve(), 1100));
    setIsProcessing(false);

    if (simulateFailure) {
      setCheckoutStatus('failed');
      return;
    }

    if (selectedPlan === 'premium_annual') {
      upgradeToPremium();
      pushNotification(
        'ai_coach',
        'Welcome to VITALFIT Pro!',
        'Your Annual Pro membership is now active (simulated checkout).',
      );
    } else {
      downgradeToFree();
    }
    setCheckoutStatus('success');
  };

  return (
    <ScreenContainer>
      <GradientCard variant="hero" style={styles.hero}>
        <View style={styles.row}>
          <Crown size={22} color={colors.primary} />
          <Badge label="MEMBERSHIP" tone="primary" />
        </View>
        <Text style={[typography.h1, { color: colors.textPrimary, marginTop: 10 }]}>
          Unlock VITALFIT Pro
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 6 }]}>
          Train with adaptive AI programming, unlimited AI meal scanning, and deep recovery telemetry.
        </Text>
      </GradientCard>

      {SUBSCRIPTION_PLANS.map(plan => {
        const isSelected = selectedPlan === plan.id;
        const isCurrent = currentTier === plan.id;
        return (
          <TouchableOpacity
            key={plan.id}
            activeOpacity={0.86}
            onPress={() => {
              setSelectedPlan(plan.id);
              setCheckoutStatus('idle');
            }}
            style={[
              styles.planCard,
              {
                backgroundColor: isSelected ? colors.primaryMuted : colors.surface,
                borderColor: isSelected ? colors.primary : colors.borderSubtle,
                borderRadius: radius.lg,
              },
            ]}>
            <View style={styles.rowBetween}>
              <Text style={[typography.h3, { color: colors.textPrimary }]}>
                {plan.name}
              </Text>
              {plan.badge ? (
                <Badge label={plan.badge} tone="primary" />
              ) : isCurrent ? (
                <Badge label="CURRENT" tone="success" />
              ) : null}
            </View>
            <View style={styles.priceRow}>
              <Text style={[typography.display, { color: colors.primary }]}>
                {plan.priceLabel}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {plan.billingCycle} ({plan.monthlyEquivalent})
              </Text>
            </View>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
              {plan.description}
            </Text>
            <View style={styles.featuresList}>
              {plan.features.map(feat => (
                <View key={feat} style={styles.featRow}>
                  <Check size={15} color={colors.primary} />
                  <Text style={[typography.bodyMedium, { color: colors.textPrimary, flex: 1 }]}>
                    {feat}
                  </Text>
                </View>
              ))}
            </View>
          </TouchableOpacity>
        );
      })}

      {/* Status Banners */}
      {checkoutStatus === 'success' ? (
        <View
          style={[
            styles.statusBox,
            { backgroundColor: 'rgba(52, 211, 153, 0.16)', borderColor: colors.accentSuccess, borderRadius: radius.md },
          ]}>
          <CheckCircle2 size={20} color={colors.accentSuccess} />
          <View style={styles.flex}>
            <Text style={[typography.subtitle, { color: colors.accentSuccess }]}>
              Subscription Updated!
            </Text>
            <Text style={[typography.caption, { color: colors.textPrimary, marginTop: 2 }]}>
              {currentTier === 'premium_annual'
                ? 'VITALFIT Pro Annual is now active on your account.'
                : 'Switched to Starter Free plan.'}
            </Text>
          </View>
        </View>
      ) : null}

      {checkoutStatus === 'failed' ? (
        <View
          style={[
            styles.statusBox,
            { backgroundColor: 'rgba(251, 113, 133, 0.16)', borderColor: colors.accentDanger, borderRadius: radius.md },
          ]}>
          <AlertTriangle size={20} color={colors.accentDanger} />
          <View style={styles.flex}>
            <Text style={[typography.subtitle, { color: colors.accentDanger }]}>
              Simulated Payment Declined
            </Text>
            <Text style={[typography.caption, { color: colors.textPrimary, marginTop: 2 }]}>
              Demo card authorization failed. Please retry or use the success checkout option below.
            </Text>
          </View>
        </View>
      ) : null}

      <View style={styles.actions}>
        <PrimaryButton
          label={
            selectedPlan === 'premium_annual'
              ? 'Complete Simulated Annual Purchase ($79.99)'
              : 'Switch to Free Plan'
          }
          loading={isProcessing}
          onPress={() => handleSimulatedCheckout(false)}
          size="lg"
        />
        <PrimaryButton
          label="Simulate Payment Failure State"
          variant="outline"
          disabled={isProcessing}
          onPress={() => handleSimulatedCheckout(true)}
          size="sm"
        />
        <View style={styles.disclaimerRow}>
          <ShieldCheck size={14} color={colors.textMuted} />
          <Text style={[typography.caption, { color: colors.textMuted }]}>
            Simulated billing flow — no real payment gateway connected
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { marginTop: 8, marginBottom: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  planCard: { padding: 16, borderWidth: 1.5, marginBottom: 12 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 8 },
  featuresList: { marginTop: 12, gap: 7 },
  featRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    marginTop: 6,
    marginBottom: 12,
  },
  actions: { gap: 10, marginTop: 8 },
  disclaimerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 4,
  },
});

