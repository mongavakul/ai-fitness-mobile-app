import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Award,
  Flame,
  Heart,
  MessageCircle,
  Send,
  Share2,
  Trophy,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { Avatar } from '../../components/common/Avatar';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { CommunityStackParamList } from '../../navigation/types';
import { useSocialStore } from '../../store/socialStore';
import { useWorkoutStore } from '../../store/workoutStore';
import { useTheme } from '../../theme/theme';

type Props = NativeStackScreenProps<CommunityStackParamList, 'CommunityFeed'>;

type SubTab = 'feed' | 'challenges' | 'leaderboard' | 'friends';

export const CommunityScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, typography, radius } = useTheme();
  const posts = useSocialStore(s => s.posts);
  const challenges = useSocialStore(s => s.challenges);
  const leaderboard = useSocialStore(s => s.leaderboard);
  const users = useSocialStore(s => s.users);
  const toggleLike = useSocialStore(s => s.toggleLike);
  const addComment = useSocialStore(s => s.addComment);
  const toggleJoinChallenge = useSocialStore(s => s.toggleJoinChallenge);
  const toggleFollow = useSocialStore(s => s.toggleFollow);
  const shareWorkoutPost = useSocialStore(s => s.shareWorkoutPost);
  const latestWorkout = useWorkoutStore(s => s.history[0]);

  const [tab, setTab] = useState<SubTab>('feed');
  const [openCommentsId, setOpenCommentsId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [sharedBanner, setSharedBanner] = useState(false);

  const handleQuickShare = () => {
    if (!latestWorkout) {
      return;
    }
    shareWorkoutPost({
      workoutTitle: latestWorkout.title,
      workoutType: latestWorkout.category,
      durationMinutes: latestWorkout.durationMinutes,
      caloriesBurned: latestWorkout.caloriesBurned,
      volumeKg: latestWorkout.totalVolumeKg,
      caption: `Logged ${latestWorkout.title} — staying locked in with VITALFIT AI!`,
    });
    setSharedBanner(true);
    setTimeout(() => setSharedBanner(false), 2500);
  };

  const handleSendComment = (postId: string) => {
    if (!commentText.trim()) {
      return;
    }
    addComment(postId, commentText);
    setCommentText('');
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View>
          <Text style={[typography.label, { color: colors.primary }]}>
            SOCIAL ATHLETE CLUB
          </Text>
          <Text style={[typography.h1, { color: colors.textPrimary, marginTop: 2 }]}>
            Community
          </Text>
        </View>
        <Badge label={`${users.filter(u => u.isFollowing).length} Following`} tone="neutral" />
      </View>

      {/* Segmented Tabs */}
      <View style={[styles.segmentBar, { backgroundColor: colors.surface, borderColor: colors.borderSubtle }]}>
        {(
          [
            { id: 'feed', label: 'Feed' },
            { id: 'challenges', label: 'Challenges' },
            { id: 'leaderboard', label: 'Leaders' },
            { id: 'friends', label: 'Friends' },
          ] as const
        ).map(item => {
          const active = tab === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => setTab(item.id)}
              style={[
                styles.segmentBtn,
                active ? { backgroundColor: colors.primary } : undefined,
              ]}>
              <Text
                style={[
                  styles.segmentText,
                  { color: active ? colors.primaryText : colors.textSecondary },
                ]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* FEED */}
      {tab === 'feed' ? (
        <View>
          {latestWorkout ? (
            <View
              style={[
                styles.shareCard,
                { backgroundColor: colors.primaryMuted, borderColor: colors.primary, borderRadius: radius.lg },
              ]}>
              <View style={styles.flex}>
                <Text style={[typography.bodySemibold, { color: colors.textPrimary }]}>
                  {sharedBanner ? 'Workout shared to feed!' : `Share "${latestWorkout.title}"`}
                </Text>
                <Text style={[typography.caption, { color: colors.textSecondary }]}>
                  Inspire your squad & earn +120 weekly leaderboard pts
                </Text>
              </View>
              <PrimaryButton
                label={sharedBanner ? 'Shared ✓' : 'Share'}
                icon={<Share2 size={14} color={colors.primaryText} />}
                onPress={handleQuickShare}
                size="sm"
              />
            </View>
          ) : null}

          {posts.map(post => {
            const commentsOpen = openCommentsId === post.id;
            return (
              <View
                key={post.id}
                style={[
                  styles.postCard,
                  { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
                ]}>
                <TouchableOpacity
                  onPress={() => {
                    const exists = users.some(u => u.id === post.userId);
                    if (exists) {
                      navigation.navigate('SocialProfile', { userId: post.userId });
                    }
                  }}
                  style={styles.postHeader}>
                  <Avatar
                    initials={post.avatarInitials}
                    color={post.avatarColor}
                    size={42}
                  />
                  <View style={styles.flex}>
                    <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                      {post.userName}
                    </Text>
                    <Text style={[typography.caption, { color: colors.textMuted }]}>
                      {post.userHandle} • {post.createdAt}
                    </Text>
                  </View>
                  {post.achievementTag ? (
                    <Badge label={post.achievementTag} tone="primary" />
                  ) : null}
                </TouchableOpacity>

                <Text style={[typography.h3, { color: colors.textPrimary, marginTop: 12 }]}>
                  {post.workoutTitle}
                </Text>
                <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4 }]}>
                  {post.caption}
                </Text>

                <View style={[styles.postStats, { backgroundColor: colors.surfaceElevated, borderRadius: radius.md }]}>
                  <View style={styles.statCell}>
                    <Text style={[typography.label, { color: colors.textMuted }]}>TIME</Text>
                    <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                      {post.durationMinutes} min
                    </Text>
                  </View>
                  <View style={styles.statCell}>
                    <Text style={[typography.label, { color: colors.textMuted }]}>BURN</Text>
                    <Text style={[typography.subtitle, { color: colors.primary }]}>
                      {post.caloriesBurned} kcal
                    </Text>
                  </View>
                  <View style={styles.statCell}>
                    <Text style={[typography.label, { color: colors.textMuted }]}>
                      {post.distanceKm ? 'DISTANCE' : 'VOLUME'}
                    </Text>
                    <Text style={[typography.subtitle, { color: colors.secondary }]}>
                      {post.distanceKm
                        ? `${post.distanceKm} km`
                        : `${(post.volumeKg ?? 0).toLocaleString()} kg`}
                    </Text>
                  </View>
                </View>

                <View style={[styles.postActions, { borderTopColor: colors.borderSubtle }]}>
                  <TouchableOpacity
                    onPress={() => toggleLike(post.id)}
                    style={styles.actionBtn}>
                    <Heart
                      size={18}
                      color={post.likedByMe ? colors.accentDanger : colors.textSecondary}
                      fill={post.likedByMe ? colors.accentDanger : 'transparent'}
                    />
                    <Text
                      style={[
                        styles.actionText,
                        { color: post.likedByMe ? colors.accentDanger : colors.textSecondary },
                      ]}>
                      {post.likesCount} Likes
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setOpenCommentsId(commentsOpen ? null : post.id)}
                    style={styles.actionBtn}>
                    <MessageCircle size={18} color={colors.textSecondary} />
                    <Text style={[styles.actionText, { color: colors.textSecondary }]}>
                      {post.comments.length} Comments
                    </Text>
                  </TouchableOpacity>
                </View>

                {commentsOpen ? (
                  <View style={styles.commentsSection}>
                    {post.comments.map(c => (
                      <View
                        key={c.id}
                        style={[styles.commentItem, { backgroundColor: colors.surfaceElevated }]}>
                        <Text style={[typography.caption, { color: colors.primary, fontWeight: '700' }]}>
                          {c.authorName} • {c.createdAt}
                        </Text>
                        <Text style={[typography.body, { color: colors.textPrimary, marginTop: 2 }]}>
                          {c.text}
                        </Text>
                      </View>
                    ))}
                    <View style={styles.commentInputRow}>
                      <TextInput
                        value={commentText}
                        onChangeText={setCommentText}
                        placeholder="Add encouragement..."
                        placeholderTextColor={colors.textMuted}
                        style={[
                          styles.commentInput,
                          {
                            backgroundColor: colors.surfaceElevated,
                            color: colors.textPrimary,
                            borderColor: colors.border,
                          },
                        ]}
                      />
                      <TouchableOpacity
                        onPress={() => handleSendComment(post.id)}
                        style={[styles.commentSend, { backgroundColor: colors.primary }]}>
                        <Send size={15} color={colors.primaryText} />
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>
      ) : null}

      {/* CHALLENGES */}
      {tab === 'challenges' ? (
        <View>
          {challenges.map(ch => {
            const pct = Math.min(100, Math.round((ch.progress / ch.target) * 100));
            return (
              <View
                key={ch.id}
                style={[
                  styles.postCard,
                  { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
                ]}>
                <View style={styles.rowBetween}>
                  <Badge
                    label={ch.isGroupChallenge ? 'GROUP CHALLENGE' : ch.category.toUpperCase()}
                    tone={ch.isGroupChallenge ? 'ai' : 'primary'}
                  />
                  <Text style={[typography.caption, { color: colors.textMuted }]}>
                    {ch.daysLeft} days left
                  </Text>
                </View>
                <Text style={[typography.h3, { color: colors.textPrimary, marginTop: 10 }]}>
                  {ch.title}
                </Text>
                <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                  {ch.subtitle}
                </Text>

                <View style={[styles.progressTrack, { backgroundColor: colors.surfaceHighlight }]}>
                  <View
                    style={[
                      styles.progressFill,
                      { backgroundColor: colors.primary, width: `${pct}%` },
                    ]}
                  />
                </View>
                <View style={styles.rowBetween}>
                  <Text style={[typography.caption, { color: colors.textPrimary }]}>
                    {ch.progress} / {ch.target} {ch.unit} ({pct}%)
                  </Text>
                  <View style={styles.participantsRow}>
                    <Users size={13} color={colors.textMuted} />
                    <Text style={[typography.caption, { color: colors.textMuted }]}>
                      {ch.participantsCount.toLocaleString()}
                    </Text>
                  </View>
                </View>

                <View style={styles.challengeFooter}>
                  <View style={styles.participantsRow}>
                    <Award size={15} color={colors.accentWarning} />
                    <Text style={[typography.caption, { color: colors.textSecondary }]}>
                      Badge: {ch.rewardBadge}
                    </Text>
                  </View>
                  <PrimaryButton
                    label={ch.joined ? 'Joined ✓' : 'Join Challenge'}
                    variant={ch.joined ? 'secondary' : 'primary'}
                    onPress={() => toggleJoinChallenge(ch.id)}
                    size="sm"
                  />
                </View>
              </View>
            );
          })}
        </View>
      ) : null}

      {/* LEADERBOARD */}
      {tab === 'leaderboard' ? (
        <View>
          <View
            style={[
              styles.postCard,
              { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
            ]}>
            <View style={styles.leaderHeader}>
              <Trophy size={18} color={colors.primary} />
              <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                Weekly Athlete Leaderboard
              </Text>
            </View>
            {leaderboard.map(entry => (
              <TouchableOpacity
                key={entry.userId}
                disabled={entry.isCurrentUser}
                onPress={() =>
                  navigation.navigate('SocialProfile', { userId: entry.userId })
                }
                style={[
                  styles.leaderRow,
                  {
                    backgroundColor: entry.isCurrentUser
                      ? colors.primaryMuted
                      : colors.surfaceElevated,
                    borderColor: entry.isCurrentUser ? colors.primary : 'transparent',
                    borderRadius: radius.md,
                  },
                ]}>
                <Text
                  style={[
                    styles.rankNum,
                    { color: entry.rank <= 3 ? colors.primary : colors.textSecondary },
                  ]}>
                  #{entry.rank}
                </Text>
                <Avatar
                  initials={entry.avatarInitials}
                  color={entry.avatarColor}
                  size={36}
                />
                <View style={styles.flex}>
                  <Text style={[typography.bodySemibold, { color: colors.textPrimary }]}>
                    {entry.name}
                  </Text>
                  <Text style={[typography.caption, { color: colors.textSecondary }]}>
                    {entry.workouts} workouts • {entry.streakDays}d streak
                  </Text>
                </View>
                <Text style={[typography.subtitle, { color: colors.primary }]}>
                  {entry.points.toLocaleString()} pts
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : null}

      {/* FRIENDS */}
      {tab === 'friends' ? (
        <View>
          {users.map(friend => (
            <TouchableOpacity
              key={friend.id}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('SocialProfile', { userId: friend.id })}
              style={[
                styles.friendCard,
                { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
              ]}>
              <Avatar initials={friend.avatarInitials} color={friend.avatarColor} size={46} />
              <View style={styles.flex}>
                <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                  {friend.name}
                </Text>
                <Text style={[typography.caption, { color: colors.textSecondary }]}>
                  {friend.goalLabel} • {friend.weeklyKm} km/wk
                </Text>
                <View style={styles.streakInline}>
                  <Flame size={13} color={colors.accentWarning} />
                  <Text style={[typography.caption, { color: colors.textMuted }]}>
                    {friend.streakDays}-day streak
                  </Text>
                </View>
              </View>
              <PrimaryButton
                label={friend.isFollowing ? 'Following' : 'Follow'}
                variant={friend.isFollowing ? 'secondary' : 'primary'}
                icon={
                  friend.isFollowing ? (
                    <UserCheck size={14} color={colors.textPrimary} />
                  ) : (
                    <UserPlus size={14} color={colors.primaryText} />
                  )
                }
                onPress={() => toggleFollow(friend.id)}
                size="sm"
              />
            </TouchableOpacity>
          ))}
        </View>
      ) : null}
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
    marginBottom: 14,
  },
  segmentBar: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  segmentText: { fontSize: 12, fontWeight: '700' },
  shareCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderWidth: 1,
    marginBottom: 14,
  },
  postCard: { padding: 16, borderWidth: 1, marginBottom: 14 },
  postHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  postStats: {
    flexDirection: 'row',
    padding: 12,
    marginTop: 12,
    justifyContent: 'space-between',
  },
  statCell: { flex: 1, alignItems: 'center' },
  postActions: {
    flexDirection: 'row',
    gap: 22,
    paddingTop: 12,
    marginTop: 12,
    borderTopWidth: 1,
  },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionText: { fontSize: 13, fontWeight: '600' },
  commentsSection: { marginTop: 12, gap: 8 },
  commentItem: { padding: 10, borderRadius: 10 },
  commentInputRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
  },
  commentSend: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    overflow: 'hidden',
    marginTop: 12,
    marginBottom: 8,
  },
  progressFill: { height: '100%', borderRadius: 999 },
  participantsRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  challengeFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  leaderHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  leaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 11,
    borderWidth: 1,
    marginBottom: 8,
  },
  rankNum: { width: 28, fontSize: 14, fontWeight: '800' },
  friendCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  streakInline: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
});

