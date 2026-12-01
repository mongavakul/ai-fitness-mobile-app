import React from 'react';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Bot,
  Dumbbell,
  Home,
  User,
  Users,
} from 'lucide-react-native';
import { useTheme } from '../../theme/theme';

const ICON_MAP: Record<string, React.ComponentType<{ size: number; color: string }>> = {
  HomeTab: Home,
  TrainTab: Dumbbell,
  AICoachTab: Bot,
  CommunityTab: Users,
  ProfileTab: User,
};

const LABEL_MAP: Record<string, string> = {
  HomeTab: 'Home',
  TrainTab: 'Train',
  AICoachTab: 'AI Coach',
  CommunityTab: 'Community',
  ProfileTab: 'Profile',
};

export const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  navigation,
}) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.tabBarBackground,
          borderTopColor: colors.borderSubtle,
          paddingBottom: Math.max(insets.bottom, 8),
        },
      ]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const Icon = ICON_MAP[route.name] ?? Home;
        const label = LABEL_MAP[route.name] ?? route.name;
        const isCoach = route.name === 'AICoachTab';

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
            activeOpacity={0.8}
            style={styles.tab}>
            <View
              style={[
                styles.iconPill,
                isCoach && styles.coachPill,
                isFocused
                  ? { backgroundColor: colors.primary }
                  : isCoach
                    ? { backgroundColor: colors.primaryMuted }
                    : undefined,
              ]}>
              <Icon
                size={isCoach ? 21 : 20}
                color={
                  isFocused
                    ? colors.primaryText
                    : isCoach
                      ? colors.primary
                      : colors.textSecondary
                }
              />
            </View>
            <Text
              style={[
                styles.label,
                {
                  color: isFocused ? colors.primary : colors.textSecondary,
                  fontWeight: isFocused ? '700' : '500',
                },
              ]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: 8,
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPill: {
    width: 46,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coachPill: {
    borderRadius: 16,
  },
  label: {
    fontSize: 11,
    marginTop: 3,
  },
});

