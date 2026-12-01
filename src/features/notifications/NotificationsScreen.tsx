import React from 'react';
import {
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Activity,
  BarChart3,
  Bot,
  CheckCheck,
  Dumbbell,
  Trophy,
  Users,
} from 'lucide-react-native';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { SectionHeader } from '../../components/common/SectionHeader';
import { useFitnessStore } from '../../store/fitnessStore';
import { useSettingsStore } from '../../store/settingsStore';
import { useTheme } from '../../theme/theme';
import { NotificationCategory } from '../../types/social';
import { NotificationPreferences } from '../../types/user';

const ICON_BY_CATEGORY: Record<
  NotificationCategory,
  React.ComponentType<{ size: number; color: string }>
> = {
  workout: Dumbbell,
  ai_coach: Bot,
  recovery: Activity,
  report: BarChart3,
  social: Users,
  challenge: Trophy,
};

const PREF_LABELS: { key: keyof NotificationPreferences; label: string }[] = [
  { key: 'workoutReminders', label: 'Workout Reminders' },
  { key: 'aiCoachCheckIns', label: 'AI Coach Check-Ins' },
  { key: 'recoveryAlerts', label: 'Recovery & Hydration Alerts' },
  { key: 'weeklyReports', label: 'Weekly Progress Reports' },
  { key: 'friendActivity', label: 'Friend Activities' },
  { key: 'challengeReminders', label: 'Challenge Reminders' },
];

export const NotificationsScreen: React.FC = () => {
  const { colors, typography, radius } = useTheme();
  const notifications = useFitnessStore(s => s.notifications);
  const markNotificationRead = useFitnessStore(s => s.markNotificationRead);
  const markAllNotificationsRead = useFitnessStore(s => s.markAllNotificationsRead);
  const prefs = useSettingsStore(s => s.notificationPrefs);
  const updatePref = useSettingsStore(s => s.updateNotificationPref);

  const unread = notifications.filter(n => !n.read).length;

  return (
    <ScreenContainer>
      <View style={styles.topRow}>
        <View>
          <Text style={[typography.h2, { color: colors.textPrimary }]}>
            Notifications
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            {unread} unread alert{unread === 1 ? '' : 's'}
          </Text>
        </View>
        {unread > 0 ? (
          <TouchableOpacity
            onPress={markAllNotificationsRead}
            style={[styles.markAllBtn, { backgroundColor: colors.primaryMuted }]}>
            <CheckCheck size={15} color={colors.primary} />
            <Text style={[styles.markAllText, { color: colors.primary }]}>
              Mark All Read
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {notifications.map(item => {
        const Icon = ICON_BY_CATEGORY[item.category] ?? Bot;
        return (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.84}
            onPress={() => markNotificationRead(item.id)}
            style={[
              styles.notifCard,
              {
                backgroundColor: item.read ? colors.surface : colors.surfaceElevated,
                borderColor: item.read ? colors.borderSubtle : colors.primary,
                borderRadius: radius.lg,
              },
            ]}>
            <View
              style={[
                styles.iconWrap,
                {
                  backgroundColor: item.read
                    ? colors.surfaceHighlight
                    : colors.primaryMuted,
                },
              ]}>
              <Icon
                size={18}
                color={item.read ? colors.textSecondary : colors.primary}
              />
            </View>
            <View style={styles.flex}>
              <View style={styles.rowBetween}>
                <Text style={[typography.bodySemibold, { color: colors.textPrimary, flex: 1 }]}>
                  {item.title}
                </Text>
                <Text style={[styles.time, { color: colors.textMuted }]}>
                  {item.timestamp}
                </Text>
              </View>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                {item.body}
              </Text>
              {!item.read ? (
                <Badge label="NEW" tone="primary" style={styles.newBadge} />
              ) : null}
            </View>
          </TouchableOpacity>
        );
      })}

      <View style={styles.prefsSection}>
        <SectionHeader
          title="Notification Preferences"
          subtitle="Saved locally on this device"
        />
        <View
          style={[
            styles.prefsCard,
            { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
          ]}>
          {PREF_LABELS.map((pref, idx) => (
            <View
              key={pref.key}
              style={[
                styles.prefRow,
                idx > 0 ? { borderTopColor: colors.borderSubtle, borderTopWidth: 1 } : undefined,
              ]}>
              <Text style={[typography.bodyMedium, { color: colors.textPrimary }]}>
                {pref.label}
              </Text>
              <Switch
                value={prefs[pref.key]}
                onValueChange={val => updatePref(pref.key, val)}
                trackColor={{ false: colors.surfaceHighlight, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>
          ))}
        </View>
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
    marginBottom: 16,
  },
  markAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  markAllText: { fontSize: 12, fontWeight: '700' },
  notifCard: {
    flexDirection: 'row',
    padding: 14,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  time: { fontSize: 11, fontWeight: '600' },
  newBadge: { marginTop: 6 },
  prefsSection: { marginTop: 18 },
  prefsCard: { borderWidth: 1, paddingHorizontal: 14 },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
});

