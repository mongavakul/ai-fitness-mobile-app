import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  INITIAL_ACTIVITY_POSTS,
  INITIAL_CHALLENGES,
  INITIAL_LEADERBOARD,
  INITIAL_SOCIAL_USERS,
} from '../mockData/community';
import {
  ActivityPost,
  FitnessChallenge,
  LeaderboardEntry,
  SocialUser,
} from '../types/social';
import { useAuthStore } from './authStore';

interface SocialState {
  users: SocialUser[];
  posts: ActivityPost[];
  challenges: FitnessChallenge[];
  leaderboard: LeaderboardEntry[];
  toggleLike: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  toggleFollow: (userId: string) => void;
  toggleJoinChallenge: (challengeId: string) => void;
  shareWorkoutPost: (payload: {
    workoutTitle: string;
    workoutType: string;
    durationMinutes: number;
    caloriesBurned: number;
    volumeKg?: number;
    caption: string;
  }) => void;
  resetSocialDemo: () => void;
}

export const useSocialStore = create<SocialState>()(
  persist(
    set => ({
      users: INITIAL_SOCIAL_USERS,
      posts: INITIAL_ACTIVITY_POSTS,
      challenges: INITIAL_CHALLENGES,
      leaderboard: INITIAL_LEADERBOARD,

      toggleLike: postId =>
        set(state => ({
          posts: state.posts.map(post => {
            if (post.id !== postId) {
              return post;
            }
            const nextLiked = !post.likedByMe;
            return {
              ...post,
              likedByMe: nextLiked,
              likesCount: post.likesCount + (nextLiked ? 1 : -1),
            };
          }),
        })),

      addComment: (postId, text) => {
        const trimmed = text.trim();
        if (!trimmed) {
          return;
        }
        const currentUser = useAuthStore.getState().user;
        set(state => ({
          posts: state.posts.map(post =>
            post.id === postId
              ? {
                  ...post,
                  comments: [
                    ...post.comments,
                    {
                      id: `cmt-${Date.now()}`,
                      authorId: currentUser.id,
                      authorName: currentUser.fullName,
                      authorInitials: currentUser.avatarInitials,
                      text: trimmed,
                      createdAt: 'Just now',
                    },
                  ],
                }
              : post,
          ),
        }));
      },

      toggleFollow: userId =>
        set(state => ({
          users: state.users.map(u =>
            u.id === userId ? { ...u, isFollowing: !u.isFollowing } : u,
          ),
        })),

      toggleJoinChallenge: challengeId =>
        set(state => ({
          challenges: state.challenges.map(c => {
            if (c.id !== challengeId) {
              return c;
            }
            const joined = !c.joined;
            return {
              ...c,
              joined,
              participantsCount: c.participantsCount + (joined ? 1 : -1),
            };
          }),
        })),

      shareWorkoutPost: payload => {
        const currentUser = useAuthStore.getState().user;
        const newPost: ActivityPost = {
          id: `post-${Date.now()}`,
          userId: currentUser.id,
          userName: currentUser.fullName,
          userHandle: currentUser.handle,
          avatarInitials: currentUser.avatarInitials,
          avatarColor: currentUser.avatarColor,
          workoutTitle: payload.workoutTitle,
          workoutType: payload.workoutType,
          caption: payload.caption,
          durationMinutes: payload.durationMinutes,
          caloriesBurned: payload.caloriesBurned,
          volumeKg: payload.volumeKg,
          achievementTag: 'Shared Session',
          createdAt: 'Just now',
          likesCount: 1,
          likedByMe: true,
          comments: [],
        };
        set(state => ({
          posts: [newPost, ...state.posts],
          leaderboard: state.leaderboard
            .map(entry =>
              entry.isCurrentUser
                ? { ...entry, points: entry.points + 120, workouts: entry.workouts + 1 }
                : entry,
            )
            .sort((a, b) => b.points - a.points)
            .map((entry, idx) => ({ ...entry, rank: idx + 1 })),
        }));
      },

      resetSocialDemo: () =>
        set({
          users: INITIAL_SOCIAL_USERS,
          posts: INITIAL_ACTIVITY_POSTS,
          challenges: INITIAL_CHALLENGES,
          leaderboard: INITIAL_LEADERBOARD,
        }),
    }),
    {
      name: 'vitalfit-social-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

