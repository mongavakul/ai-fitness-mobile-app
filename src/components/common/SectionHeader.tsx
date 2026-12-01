import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useTheme } from '../../theme/theme';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionLabel,
  onActionPress,
}) => {
  const { colors, typography } = useTheme();

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <Text style={[typography.h3, { color: colors.textPrimary }]}>{title}</Text>
        {subtitle ? (
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {actionLabel && onActionPress ? (
        <TouchableOpacity
          onPress={onActionPress}
          activeOpacity={0.75}
          style={styles.action}>
          <Text style={[styles.actionText, { color: colors.primary }]}>
            {actionLabel}
          </Text>
          <ChevronRight size={16} color={colors.primary} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  left: { flex: 1, paddingRight: 8 },
  action: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  actionText: { fontSize: 13, fontWeight: '700', marginRight: 2 },
});

