import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Alert,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ChevronRight,
  Crown,
  Moon,
  RotateCcw,
  Shield,
  Sun,
  Trash2,
  UserCog,
} from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { ProfileStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { resetAllDemoData } from '../../store/resetDemo';
import { useSettingsStore } from '../../store/settingsStore';
import { useTheme } from '../../theme/theme';

type Props = NativeStackScreenProps<ProfileStackParamList, 'SettingsScreen'>;

export const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, typography, radius } = useTheme();
  const themeMode = useSettingsStore(s => s.themeMode);
  const setThemeMode = useSettingsStore(s => s.setThemeMode);
  const notifPrefs = useSettingsStore(s => s.notificationPrefs);
  const updateNotif = useSettingsStore(s => s.updateNotificationPref);
  const privacy = useSettingsStore(s => s.privacySettings);
  const updatePrivacy = useSettingsStore(s => s.updatePrivacySetting);
  const reopenOnboarding = useAuthStore(s => s.reopenOnboarding);
  const deleteAccountDemo = useAuthStore(s => s.deleteAccountDemo);

  const [resetSuccess, setResetSuccess] = useState(false);

  const handleResetDemo = () => {
    Alert.alert(
      'Reset Demo Data',
      'Restore all mock workouts, nutrition logs, AI conversations, and community interactions to defaults?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset Data',
          style: 'destructive',
          onPress: () => {
            resetAllDemoData();
            setResetSuccess(true);
            setTimeout(() => setResetSuccess(false), 2500);
          },
        },
      ],
    );
  };

  const handleDeleteAccountDemo = () => {
    Alert.alert(
      'Account Deletion Demo',
      'This demonstrates account deletion by clearing local demo profile data and returning to the Welcome screen.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Simulate Delete',
          style: 'destructive',
          onPress: () => deleteAccountDemo(),
        },
      ],
    );
  };

  return (
    <ScreenContainer>
      {/* Account Links */}
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        <TouchableOpacity
          onPress={() => navigation.navigate('EditProfileScreen')}
          style={styles.linkRow}>
          <View style={styles.rowLeft}>
            <UserCog size={18} color={colors.primary} />
            <Text style={[typography.bodySemibold, { color: colors.textPrimary }]}>
              Edit Profile
            </Text>
          </View>
          <ChevronRight size={18} color={colors.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('SubscriptionScreen')}
          style={[styles.linkRow, { borderTopColor: colors.borderSubtle, borderTopWidth: 1 }]}>
          <View style={styles.rowLeft}>
            <Crown size={18} color={colors.accentWarning} />
            <Text style={[typography.bodySemibold, { color: colors.textPrimary }]}>
              Membership & Subscription
            </Text>
          </View>
          <ChevronRight size={18} color={colors.textMuted} />
        </TouchableOpacity>
      </View>

      {/* Theme Selection */}
      <Text style={[typography.label, { color: colors.textSecondary, marginTop: 18, marginBottom: 8 }]}>
        APPEARANCE
      </Text>
      <View style={styles.themeRow}>
        <TouchableOpacity
          onPress={() => setThemeMode('dark')}
          style={[
            styles.themeBtn,
            {
              backgroundColor: themeMode === 'dark' ? colors.primaryMuted : colors.surface,
              borderColor: themeMode === 'dark' ? colors.primary : colors.borderSubtle,
              borderRadius: radius.md,
            },
          ]}>
          <Moon size={18} color={themeMode === 'dark' ? colors.primary : colors.textSecondary} />
          <Text
            style={[
              typography.bodySemibold,
              { color: themeMode === 'dark' ? colors.primary : colors.textPrimary },
            ]}>
            Dark Mode
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setThemeMode('light')}
          style={[
            styles.themeBtn,
            {
              backgroundColor: themeMode === 'light' ? colors.primaryMuted : colors.surface,
              borderColor: themeMode === 'light' ? colors.primary : colors.borderSubtle,
              borderRadius: radius.md,
            },
          ]}>
          <Sun size={18} color={themeMode === 'light' ? colors.primary : colors.textSecondary} />
          <Text
            style={[
              typography.bodySemibold,
              { color: themeMode === 'light' ? colors.primary : colors.textPrimary },
            ]}>
            Light Mode
          </Text>
        </TouchableOpacity>
      </View>

      {/* Notification Preferences */}
      <Text style={[typography.label, { color: colors.textSecondary, marginTop: 18, marginBottom: 8 }]}>
        NOTIFICATIONS
      </Text>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        {(
          [
            { key: 'workoutReminders', label: 'Workout Reminders' },
            { key: 'aiCoachCheckIns', label: 'AI Coach Check-Ins' },
            { key: 'recoveryAlerts', label: 'Recovery Alerts' },
            { key: 'friendActivity', label: 'Community Activity' },
          ] as const
        ).map((item, idx) => (
          <View
            key={item.key}
            style={[
              styles.switchRow,
              idx > 0 ? { borderTopColor: colors.borderSubtle, borderTopWidth: 1 } : undefined,
            ]}>
            <Text style={[typography.bodyMedium, { color: colors.textPrimary }]}>
              {item.label}
            </Text>
            <Switch
              value={notifPrefs[item.key]}
              onValueChange={val => updateNotif(item.key, val)}
              trackColor={{ false: colors.surfaceHighlight, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        ))}
      </View>

      {/* Privacy Settings */}
      <Text style={[typography.label, { color: colors.textSecondary, marginTop: 18, marginBottom: 8 }]}>
        PRIVACY
      </Text>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
        ]}>
        {(
          [
            { key: 'publicProfile', label: 'Public Athlete Profile' },
            { key: 'shareWorkoutsToFeed', label: 'Allow Workout Sharing' },
            { key: 'showOnLeaderboard', label: 'Appear on Leaderboard' },
          ] as const
        ).map((item, idx) => (
          <View
            key={item.key}
            style={[
              styles.switchRow,
              idx > 0 ? { borderTopColor: colors.borderSubtle, borderTopWidth: 1 } : undefined,
            ]}>
            <View style={styles.rowLeft}>
              <Shield size={16} color={colors.textSecondary} />
              <Text style={[typography.bodyMedium, { color: colors.textPrimary }]}>
                {item.label}
              </Text>
            </View>
            <Switch
              value={privacy[item.key]}
              onValueChange={val => updatePrivacy(item.key, val)}
              trackColor={{ false: colors.surfaceHighlight, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        ))}
      </View>

      {/* Prototype & Demo Controls */}
      <Text style={[typography.label, { color: colors.textSecondary, marginTop: 20, marginBottom: 8 }]}>
        PROTOTYPE DEMO CONTROLS
      </Text>
      <View style={styles.demoActions}>
        <PrimaryButton
          label={resetSuccess ? 'Demo Data Reset ✓' : 'Reset Demo Data'}
          variant="secondary"
          icon={<RotateCcw size={16} color={colors.textPrimary} />}
          onPress={handleResetDemo}
        />
        <PrimaryButton
          label="Replay Onboarding Journey"
          variant="outline"
          onPress={reopenOnboarding}
        />
        <PrimaryButton
          label="Delete Account (Demo)"
          variant="danger"
          icon={<Trash2 size={16} color={colors.accentDanger} />}
          onPress={handleDeleteAccountDemo}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: { borderWidth: 1, paddingHorizontal: 14, marginTop: 8 },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  themeRow: { flexDirection: 'row', gap: 10 },
  themeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderWidth: 1,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
  },
  demoActions: { gap: 10 },
});

