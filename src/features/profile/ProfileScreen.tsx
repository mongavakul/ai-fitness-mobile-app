import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  Award,
  Bell,
  ChevronRight,
  Crown,
  Dumbbell,
  Flame,
  History,
  Settings,
} from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { Avatar } from '../../components/common/Avatar';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { SectionHeader } from '../../components/common/SectionHeader';
import { ProfileStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { useWorkoutStore } from '../../store/workoutStore';
import { useTheme } from '../../theme/theme';
import { formatGoalLabel } from '../../utils/formatters';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileMain'>;

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, typography, radius } = useTheme();
  const user = useAuthStore(s => s.user);
  const personalRecords = useAuthStore(s => s.personalRecords);
  const badges = useAuthStore(s => s.badges);
  const history = useWorkoutStore(s => s.history);
  const isPro = user.subscriptionTier === 'premium_annual';

  return (
    <ScreenContainer>
      <View style={styles.topRow}>
        <Text style={[typography.h1, { color: colors.textPrimary }]}>Profile</Text>
        <View style={styles.topBtns}>
          <TouchableOpacity
            onPress={() => navigation.navigate('NotificationsCenter')}
            style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.borderSubtle }]}>
            <Bell size={18} color={colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('SettingsScreen')}
            style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.borderSubtle }]}>
            <Settings size={18} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Profile Hero */}
      <GradientCard variant="hero" style={styles.heroCard}>
        <View style={styles.profileRow}>
          <Avatar
            initials={user.avatarInitials}
            color={user.avatarColor}
            size={64}
            isPro={isPro}
          />
          <View style={styles.flex}>
            <View style={styles.nameRow}>
              <Text style={[typography.h2, { color: colors.textPrimary }]}>
                {user.fullName}
              </Text>
              <Badge label={isPro ? 'PRO ANNUAL' : 'FREE PLAN'} tone={isPro ? 'primary' : 'neutral'} />
            </View>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
              {user.handle} • {formatGoalLabel(user.goal)}
            </Text>
          </View>
        </View>

        <View style={styles.metricsRow}>
          <View style={[styles.metricBox, { backgroundColor: colors.surface, borderRadius: radius.md }]}>
            <Text style={[typography.statMedium, { color: colors.textPrimary }]}>
              {user.weightKg} kg
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Current</Text>
          </View>
          <View style={[styles.metricBox, { backgroundColor: colors.surface, borderRadius: radius.md }]}>
            <Text style={[typography.statMedium, { color: colors.primary }]}>
              {user.targetWeightKg} kg
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Target</Text>
          </View>
          <View style={[styles.metricBox, { backgroundColor: colors.surface, borderRadius: radius.md }]}>
            <Text style={[typography.statMedium, { color: colors.secondary }]}>
              {user.heightCm} cm
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Height</Text>
          </View>
        </View>
      </GradientCard>

      {/* Membership Banner */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.navigate('SubscriptionScreen')}
        style={[
          styles.membershipCard,
          {
            backgroundColor: colors.surface,
            borderColor: isPro ? colors.primary : colors.borderSubtle,
            borderRadius: radius.lg,
          },
        ]}>
        <View style={[styles.crownCircle, { backgroundColor: colors.primaryMuted }]}>
          <Crown size={20} color={colors.primary} />
        </View>
        <View style={styles.flex}>
          <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
            {isPro ? 'VITALFIT Pro Annual Active' : 'Upgrade to VITALFIT Pro'}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
            {isPro
              ? `Renews ${user.subscriptionRenewsAt ?? 'annually'} • All AI features unlocked`
              : 'Unlock unlimited AI Coach, meal scanner & adaptive plans'}
          </Text>
        </View>
        <ChevronRight size={18} color={colors.primary} />
      </TouchableOpacity>

      {/* Weekly Statistics */}
      <View style={styles.statsGrid}>
        <View style={[styles.statTile, { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.md }]}>
          <Flame size={18} color={colors.accentWarning} />
          <Text style={[typography.statMedium, { color: colors.textPrimary, marginTop: 6 }]}>
            {user.streakDays} Days
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>Active Streak</Text>
        </View>
        <View style={[styles.statTile, { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.md }]}>
          <Dumbbell size={18} color={colors.primary} />
          <Text style={[typography.statMedium, { color: colors.textPrimary, marginTop: 6 }]}>
            {user.totalWorkouts}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>Total Workouts</Text>
        </View>
      </View>

      {/* Personal Records */}
      <View style={styles.section}>
        <SectionHeader title="Personal Records" />
        {personalRecords.map(pr => (
          <View
            key={pr.id}
            style={[
              styles.prRow,
              { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.md },
            ]}>
            <View style={styles.flex}>
              <Text style={[typography.bodySemibold, { color: colors.textPrimary }]}>
                {pr.exerciseName}
              </Text>
              <Text style={[typography.caption, { color: colors.textMuted }]}>
                {pr.achievedAt}
              </Text>
            </View>
            <View style={styles.prRight}>
              <Text style={[typography.subtitle, { color: colors.primary }]}>
                {pr.value} {pr.unit}
              </Text>
              <Text style={[typography.caption, { color: colors.accentSuccess }]}>
                {pr.delta}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Achievements */}
      <View style={styles.section}>
        <SectionHeader title="Achievements" />
        <View style={styles.badgesGrid}>
          {badges.map(badge => (
            <View
              key={badge.id}
              style={[
                styles.badgeCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: badge.unlocked ? colors.primary : colors.borderSubtle,
                  borderRadius: radius.md,
                  opacity: badge.unlocked ? 1 : 0.72,
                },
              ]}>
              <Award
                size={20}
                color={badge.unlocked ? colors.primary : colors.textMuted}
              />
              <Text style={[typography.bodySemibold, { color: colors.textPrimary, marginTop: 8 }]}>
                {badge.title}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 3 }]}>
                {badge.description}
              </Text>
              <Text style={[styles.badgeStatus, { color: badge.unlocked ? colors.primary : colors.textMuted }]}>
                {badge.unlocked
                  ? `Unlocked ${badge.unlockedAt ?? ''}`
                  : `${badge.progress}/${badge.target}`}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.actions}>
        <PrimaryButton
          label={`Workout History (${history.length})`}
          variant="secondary"
          icon={<History size={16} color={colors.textPrimary} />}
          onPress={() => navigation.navigate('TrainingHistory')}
        />
        <PrimaryButton
          label="Edit Profile & Goals"
          variant="outline"
          onPress={() => navigation.navigate('EditProfileScreen')}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 14,
  },
  topBtns: { flexDirection: 'row', gap: 8 },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: { marginBottom: 14 },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  metricsRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  metricBox: { flex: 1, padding: 11, alignItems: 'center' },
  membershipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    marginBottom: 14,
  },
  crownCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsGrid: { flexDirection: 'row', gap: 10 },
  statTile: { flex: 1, padding: 14, borderWidth: 1, alignItems: 'center' },
  section: { marginTop: 22 },
  prRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderWidth: 1,
    marginBottom: 8,
  },
  prRight: { alignItems: 'flex-end' },
  badgesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  badgeCard: { width: '48%', padding: 14, borderWidth: 1 },
  badgeStatus: { fontSize: 11, fontWeight: '700', marginTop: 8 },
  actions: { gap: 10, marginTop: 22 },
});

