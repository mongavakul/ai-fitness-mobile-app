export interface SocialUser {
  id: string;
  name: string;
  handle: string;
  avatarInitials: string;
  avatarColor: string;
  goalLabel: string;
  streakDays: number;
  weeklyPoints: number;
  weeklyKm: number;
  weeklyWorkouts: number;
  isFollowing: boolean;
  badges: string[];
  bio: string;
}

export interface ActivityComment {
  id: string;
  authorId: string;
  authorName: string;
  authorInitials: string;
  text: string;
  createdAt: string;
}

export interface ActivityPost {
  id: string;
  userId: string;
  userName: string;
  userHandle: string;
  avatarInitials: string;
  avatarColor: string;
  workoutTitle: string;
  workoutType: string;
  caption: string;
  durationMinutes: number;
  caloriesBurned: number;
  distanceKm?: number;
  volumeKg?: number;
  achievementTag?: string;
  createdAt: string;
  likesCount: number;
  likedByMe: boolean;
  comments: ActivityComment[];
}

export interface FitnessChallenge {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  isGroupChallenge: boolean;
  participantsCount: number;
  progress: number;
  target: number;
  unit: string;
  daysLeft: number;
  rewardBadge: string;
  joined: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  handle: string;
  avatarInitials: string;
  avatarColor: string;
  points: number;
  workouts: number;
  streakDays: number;
  isCurrentUser?: boolean;
}

export interface AICoachMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestions?: string[];
  recommendedWorkoutId?: string;
  cardType?: 'workout' | 'recovery' | 'nutrition' | 'progress';
}

export interface AICoachInsightCard {
  id: string;
  type: 'recommendation' | 'recovery' | 'training' | 'nutrition';
  title: string;
  summary: string;
  metric: string;
  actionLabel: string;
  targetScreen?: string;
}

export type NotificationCategory =
  | 'workout'
  | 'ai_coach'
  | 'recovery'
  | 'report'
  | 'social'
  | 'challenge';

export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
  actionLabel?: string;
  targetTab?: string;
}

