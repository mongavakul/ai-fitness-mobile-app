import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { AppInput } from '../../components/inputs/AppInput';
import { ProfileStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { useTheme } from '../../theme/theme';
import { FitnessGoal } from '../../types/user';

type Props = NativeStackScreenProps<ProfileStackParamList, 'EditProfileScreen'>;

const GOALS: { id: FitnessGoal; label: string }[] = [
  { id: 'weight_loss', label: 'Weight Loss' },
  { id: 'muscle_building', label: 'Muscle Building' },
  { id: 'general_fitness', label: 'General Fitness' },
  { id: 'endurance', label: 'Endurance' },
  { id: 'half_marathon', label: 'Half-Marathon' },
  { id: 'marathon', label: 'Marathon' },
];

export const EditProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, typography, radius } = useTheme();
  const user = useAuthStore(s => s.user);
  const updateProfile = useAuthStore(s => s.updateProfile);

  const [fullName, setFullName] = useState(user.fullName);
  const [weightKg, setWeightKg] = useState(String(user.weightKg));
  const [targetWeightKg, setTargetWeightKg] = useState(String(user.targetWeightKg));
  const [heightCm, setHeightCm] = useState(String(user.heightCm));
  const [goal, setGoal] = useState<FitnessGoal>(user.goal);

  const handleSave = () => {
    updateProfile({
      fullName: fullName.trim() || user.fullName,
      weightKg: parseFloat(weightKg) || user.weightKg,
      targetWeightKg: parseFloat(targetWeightKg) || user.targetWeightKg,
      heightCm: parseFloat(heightCm) || user.heightCm,
      goal,
    });
    navigation.goBack();
  };

  return (
    <ScreenContainer keyboardAvoiding>
      <Text style={[typography.h2, { color: colors.textPrimary, marginTop: 8, marginBottom: 16 }]}>
        Edit Profile & Targets
      </Text>

      <AppInput label="Full Name" value={fullName} onChangeText={setFullName} />
      <View style={styles.row2}>
        <AppInput
          label="Weight (kg)"
          value={weightKg}
          onChangeText={setWeightKg}
          keyboardType="numeric"
          containerStyle={styles.flex}
        />
        <AppInput
          label="Target Weight (kg)"
          value={targetWeightKg}
          onChangeText={setTargetWeightKg}
          keyboardType="numeric"
          containerStyle={styles.flex}
        />
      </View>
      <AppInput
        label="Height (cm)"
        value={heightCm}
        onChangeText={setHeightCm}
        keyboardType="numeric"
      />

      <Text style={[typography.label, { color: colors.textSecondary, marginBottom: 8 }]}>
        PRIMARY FITNESS GOAL
      </Text>
      <View style={styles.goalGrid}>
        {GOALS.map(item => {
          const active = goal === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => setGoal(item.id)}
              style={[
                styles.goalChip,
                {
                  backgroundColor: active ? colors.primaryMuted : colors.surface,
                  borderColor: active ? colors.primary : colors.borderSubtle,
                  borderRadius: radius.md,
                },
              ]}>
              <Text
                style={[
                  styles.goalText,
                  { color: active ? colors.primary : colors.textPrimary },
                ]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.saveWrap}>
        <PrimaryButton label="Save Changes" onPress={handleSave} size="lg" />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row2: { flexDirection: 'row', gap: 10 },
  goalGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  goalChip: {
    width: '48%',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  goalText: { fontSize: 13, fontWeight: '700' },
  saveWrap: { marginTop: 24 },
});

