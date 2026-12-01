import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/theme';

interface AvatarProps {
  initials: string;
  color?: string;
  size?: number;
  isPro?: boolean;
}

export const Avatar: React.FC<AvatarProps> = ({
  initials,
  color,
  size = 44,
  isPro = false,
}) => {
  const { colors } = useTheme();
  const bgColor =
    !color || color.toUpperCase() === '#C6FF00' ? colors.primary : color;

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bgColor,
          borderWidth: isPro ? 2 : 0,
          borderColor: colors.primary,
        },
      ]}>
      <Text
        style={[
          styles.initials,
          {
            fontSize: Math.round(size * 0.36),
            color: '#061316',
          },
        ]}>
        {initials}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});

