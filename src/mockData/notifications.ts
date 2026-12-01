import { NotificationItem } from '../types/social';
import { NotificationPreferences } from '../types/user';

export const INITIAL_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  workoutReminders: true,
  aiCoachCheckIns: true,
  recoveryAlerts: true,
  weeklyReports: true,
  friendActivity: true,
  challengeReminders: true,
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    category: 'ai_coach',
    title: 'AI Coach Readiness Check-In',
    body: 'Your upper-body readiness is 92%. Bench Press +2.5 kg progression is ready today.',
    timestamp: '18m ago',
    read: false,
    actionLabel: 'Ask AI Coach',
    targetTab: 'AICoach',
  },
  {
    id: 'notif-2',
    category: 'workout',
    title: 'Scheduled Workout Reminder',
    body: 'Upper Body Power & Hypertrophy (45 min) is queued for your 6:00 PM slot.',
    timestamp: '1h ago',
    read: false,
    actionLabel: 'Open Train',
    targetTab: 'Train',
  },
  {
    id: 'notif-3',
    category: 'social',
    title: 'Maya Lin completed a 10K Run',
    body: 'Maya posted a new 10K pace PR in the November 100K Hybrid Club.',
    timestamp: '2h ago',
    read: false,
    actionLabel: 'View Feed',
    targetTab: 'Community',
  },
  {
    id: 'notif-4',
    category: 'recovery',
    title: 'Recovery & Hydration Alert',
    body: 'You are 0.8L shy of your 2.8L hydration goal after yesterday’s squat session.',
    timestamp: '4h ago',
    read: true,
    actionLabel: 'Log Water',
    targetTab: 'Home',
  },
  {
    id: 'notif-5',
    category: 'report',
    title: 'Weekly Progress Report Ready',
    body: '4 workouts completed, 2,825 kcal burned, and +11% total lifting volume vs last week.',
    timestamp: 'Yesterday',
    read: true,
  },
  {
    id: 'notif-6',
    category: 'challenge',
    title: 'Challenge Deadline Approaching',
    body: '6 days left in the November 100K Hybrid Club — you are 68% of the way there!',
    timestamp: 'Yesterday',
    read: true,
    actionLabel: 'View Challenge',
    targetTab: 'Community',
  },
];

