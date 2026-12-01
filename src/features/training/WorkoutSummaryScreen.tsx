import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Award, Share2, Star, Trophy } from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { HomeStackParamList, TrainStackParamList } from '../../navigation/types';
import { useSocialStore } from '../../store/socialStore';
import { useWorkoutStore } from '../../store/workoutStore';
import { useTheme } from '../../theme/theme';

type Props = NativeStackScreenProps<
  TrainStackParamList & HomeStackParamList,
  'WorkoutSummary'
>;

export const WorkoutSummaryScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, typography, radius } = useTheme();
  const lastCompleted = useWorkoutStore(s => s.lastCompletedWorkout);
  const history = useWorkoutStore(s => s.history);
  const rateWorkout = useWorkoutStore(s => s.rateWorkout);
  const shareWorkoutPost = useSocialStore(s => s.shareWorkoutPost);

  const summary = lastCompleted ?? history[0];
  const [shared, setShared] = useState(false);

  const handleShare = () => {
    if (!summary || shared) {
      return;
    }
    shareWorkoutPost({
      workoutTitle: summary.title,
      workoutType: summary.category,
      durationMinutes: summary.durationMinutes,
      caloriesBurned: summary.caloriesBurned,
      volumeKg: summary.totalVolumeKg,
      caption: `Completed ${summary.title} with VITALFIT AI! Feeling stronger every session.`,
    });
    setShared(true);
  };

  return (
    <ScreenContainer>
      <GradientCard variant="hero" style={styles.hero}>
        <View style={[styles.trophyCircle, { backgroundColor: colors.primaryMuted }]}>
          <Trophy size={30} color={colors.primary} />
        </View>
        <Badge label="WORKOUT COMPLETE" tone="primary" style={styles.badge} />
        <Text style={[typography.h1, { color: colors.textPrimary, textAlign: 'center', marginTop: 10 }]}>
          Strong Session!
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center', marginTop: 4 }]}>
          {summary.title}
        </Text>

        <View style={styles.metricsGrid}>
          <View style={[styles.metricBox, { backgroundColor: colors.surface, borderRadius: radius.md }]}>
            <Text style={[typography.statMedium, { color: colors.primary }]}>
              {summary.durationMinutes}m
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Duration</Text>
          </View>
          <View style={[styles.metricBox, { backgroundColor: colors.surface, borderRadius: radius.md }]}>
            <Text style={[typography.statMedium, { color: colors.accentWarning }]}>
              {summary.caloriesBurned}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>kcal</Text>
          </View>
          <View style={[styles.metricBox, { backgroundColor: colors.surface, borderRadius: radius.md }]}>
            <Text style={[typography.statMedium, { color: colors.secondary }]}>
              {summary.totalVolumeKg > 0 ? `${summary.totalVolumeKg}` : `${summary.exercisesCompleted}`}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              {summary.totalVolumeKg > 0 ? 'kg Vol' : 'Drills'}
            </Text>
          </View>
        </View>
      </GradientCard>

      {summary.prsAchieved.length > 0 ? (
        <View
          style={[
            styles.card,
            { backgroundColor: colors.primaryMuted, borderColor: colors.primary, borderRadius: radius.lg },
          ]}>
          <Award size={20} color={colors.primary} />
          <View style={styles.flex}>
            <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
              Milestone Unlocked
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
              {summary.prsAchieved.join(' • ')}
            </Text>
          </View>
        </View>
      ) : null}

      <View
        style={[
          styles.ratingCard,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
          How did the session feel?
        </Text>
        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map(star => (
            <TouchableOpacity
              key={star}
              onPress={() => rateWorkout(summary.id, star)}
              style={styles.starBtn}>
              <Star
                size={28}
                color={star <= summary.rating ? colors.primary : colors.textMuted}
                fill={star <= summary.rating ? colors.primary : 'transparent'}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          label={shared ? 'Shared to Community Feed ✓' : 'Share to Community Feed'}
          variant={shared ? 'secondary' : 'outline'}
          icon={<Share2 size={17} color={colors.primary} />}
          onPress={handleShare}
          disabled={shared}
        />
        <PrimaryButton
          label="Back to Dashboard"
          onPress={() => navigation.popToTop()}
          size="lg"
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { marginTop: 12, alignItems: 'center' },
  trophyCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  badge: { alignSelf: 'center', marginTop: 12 },
  metricsGrid: { flexDirection: 'row', gap: 10, marginTop: 18, width: '100%' },
  metricBox: { flex: 1, padding: 12, alignItems: 'center' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderWidth: 1,
    marginTop: 14,
  },
  ratingCard: {
    padding: 16,
    borderWidth: 1,
    marginTop: 14,
    alignItems: 'center',
  },
  starsRow: { flexDirection: 'row', gap: 12, marginTop: 12 },
  starBtn: { padding: 4 },
  actions: { gap: 10, marginTop: 22 },
});

