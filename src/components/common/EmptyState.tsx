import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Sparkles } from 'lucide-react-native';
import { useTheme } from '../../theme/theme';
import { PrimaryButton } from '../buttons/PrimaryButton';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onActionPress,
}) => {
  const { colors, typography, radius } = useTheme();

  return (
    <View
      style={[
        styles.box,
        {
          backgroundColor: colors.surface,
          borderColor: colors.borderSubtle,
          borderRadius: radius.lg,
        },
      ]}>
      <View style={[styles.iconWrap, { backgroundColor: colors.primaryMuted }]}>
        <Sparkles size={22} color={colors.primary} />
      </View>
      <Text style={[typography.subtitle, { color: colors.textPrimary, marginTop: 12 }]}>
        {title}
      </Text>
      <Text
        style={[
          typography.caption,
          { color: colors.textSecondary, textAlign: 'center', marginTop: 6 },
        ]}>
        {description}
      </Text>
      {actionLabel && onActionPress ? (
        <View style={styles.btnWrap}>
          <PrimaryButton
            label={actionLabel}
            onPress={onActionPress}
            size="sm"
          />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    padding: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnWrap: { marginTop: 14 },
});

