import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { BRAND } from '../../theme/colors';
import { useTheme } from '../../theme/theme';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = false,
}) => {
  const { colors } = useTheme();
  const iconSize = size === 'lg' ? 54 : size === 'md' ? 36 : 28;
  const fontSize = size === 'lg' ? 24 : size === 'md' ? 18 : 15;

  return (
    <View style={styles.row}>
      <Svg width={iconSize} height={iconSize} viewBox="0 0 40 40">
        <Defs>
          <LinearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor={colors.primary} />
            <Stop offset="100%" stopColor={colors.secondary} />
          </LinearGradient>
        </Defs>
        <Rect x="2" y="2" width="36" height="36" rx="11" fill="url(#brandGrad)" />
        <Path
          d="M22.5 9L13 22h7l-2.5 9L27 18h-7l2.5-9z"
          fill="#090B0E"
        />
      </Svg>
      <View style={styles.textWrap}>
        <View style={styles.titleRow}>
          <Text style={[styles.name, { color: colors.textPrimary, fontSize }]}>
            {BRAND.shortName}
          </Text>
          <Text style={[styles.ai, { color: colors.primary, fontSize }]}> AI</Text>
        </View>
        {showTagline ? (
          <Text style={[styles.tagline, { color: colors.textSecondary }]}>
            {BRAND.tagline}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  textWrap: { marginLeft: 10 },
  titleRow: { flexDirection: 'row', alignItems: 'baseline' },
  name: { fontWeight: '900', letterSpacing: 0.8 },
  ai: { fontWeight: '900', letterSpacing: 0.8 },
  tagline: { fontSize: 12, marginTop: 2 },
});

