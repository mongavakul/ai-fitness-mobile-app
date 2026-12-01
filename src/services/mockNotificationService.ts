import { NotificationCategory, NotificationItem } from '../types/social';

export const createNotification = (
  category: NotificationCategory,
  title: string,
  body: string,
  actionLabel?: string,
  targetTab?: string,
): NotificationItem => ({
  id: `notif-${Date.now()}`,
  category,
  title,
  body,
  timestamp: 'Just now',
  read: false,
  actionLabel,
  targetTab,
});

