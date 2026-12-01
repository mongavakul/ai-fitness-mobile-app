import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { Award, Flame, UserCheck, UserPlus } from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { Avatar } from '../../components/common/Avatar';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { CommunityStackParamList } from '../../navigation/types';
import { useSocialStore } from '../../store/socialStore';
import { useTheme } from '../../theme/theme';

type Props = NativeStackScreenProps<CommunityStackParamList, 'SocialProfile'>;

export const SocialProfileScreen: React.FC<Props> = ({ route }) => {
  const { colors, typography, radius } = useTheme();
  const users = useSocialStore(s => s.users);
  const toggleFollow = useSocialStore(s => s.toggleFollow);
  const athlete = users.find(u => u.id === route.params.userId) ?? users[0];

  return (
    <ScreenContainer>
      <GradientCard variant="hero" style={styles.hero}>
        <View style={styles.center}>
          <Avatar initials={athlete.avatarInitials} color={athlete.avatarColor} size={74} />
          <Text style={[typography.h2, { color: colors.textPrimary, marginTop: 12 }]}>
            {athlete.name}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {athlete.handle} • {athlete.goalLabel}
          </Text>
          <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center', marginTop: 10 }]}>
            {athlete.bio}
          </Text>
          <View style={styles.btnWrap}>
            <PrimaryButton
              label={athlete.isFollowing ? 'Following' : 'Follow Athlete'}
              variant={athlete.isFollowing ? 'secondary' : 'primary'}
              icon={
                athlete.isFollowing ? (
                  <UserCheck size={16} color={colors.textPrimary} />
                ) : (
                  <UserPlus size={16} color={colors.primaryText} />
                )
              }
              onPress={() => toggleFollow(athlete.id)}
              size="sm"
            />
          </View>
        </View>
      </GradientCard>

      <View style={styles.statsRow}>
        <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.md }]}>
          <Flame size={18} color={colors.accentWarning} />
          <Text style={[typography.statMedium, { color: colors.textPrimary, marginTop: 6 }]}>
            {athlete.streakDays}d
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>Streak</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.md }]}>
          <Text style={[typography.statMedium, { color: colors.primary }]}>
            {athlete.weeklyWorkouts}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>Workouts/wk</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.md }]}>
          <Text style={[typography.statMedium, { color: colors.secondary }]}>
            {athlete.weeklyKm} km
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>Distance</Text>
        </View>
      </View>

      <View
        style={[
          styles.badgesCard,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        <View style={styles.row}>
          <Award size={18} color={colors.primary} />
          <Text style={[typography.subtitle, { color: colors.textPrimary, marginLeft: 8 }]}>
            Earned Badges
          </Text>
        </View>
        <View style={styles.badgesWrap}>
          {athlete.badges.map(b => (
            <Badge key={b} label={b} tone="primary" />
          ))}
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  hero: { marginTop: 8 },
  center: { alignItems: 'center' },
  btnWrap: { marginTop: 14 },
  statsRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  statBox: { flex: 1, padding: 14, borderWidth: 1, alignItems: 'center' },
  badgesCard: { padding: 16, borderWidth: 1, marginTop: 14 },
  row: { flexDirection: 'row', alignItems: 'center' },
  badgesWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
});

