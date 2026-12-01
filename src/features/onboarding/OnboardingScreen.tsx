import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ArrowLeft,
  Check,
  Dumbbell,
  Flame,
  HeartPulse,
  Home,
  Sparkles,
  Trees,
  Trophy,
} from 'lucide-react-native';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GradientCard } from '../../components/cards/GradientCard';
import { BrandLogo } from '../../components/common/BrandLogo';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { AppInput } from '../../components/inputs/AppInput';
import { AuthStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { useTheme } from '../../theme/theme';
import {
  DietaryPreference,
  ExperienceLevel,
  FitnessGoal,
  MotivationType,
  OnboardingData,
  WorkoutLocation,
} from '../../types/user';
import { calculateBMI } from '../../utils/calculations';

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

const TOTAL_STEPS = 9; // Steps 1..9 here, Step 10 is PlanGenerationScreen

const GOALS: { id: FitnessGoal; title: string; desc: string }[] = [
  { id: 'weight_loss', title: 'Weight Loss', desc: 'Sustainable fat burn & metabolic conditioning' },
  { id: 'muscle_building', title: 'Muscle Building', desc: 'Hypertrophy & progressive strength overload' },
  { id: 'general_fitness', title: 'General Fitness', desc: 'Balanced strength, mobility & cardio energy' },
  { id: 'endurance', title: 'Endurance', desc: 'Raise VO2 max & sustained stamina' },
  { id: 'half_marathon', title: 'Half-Marathon Prep', desc: '12-week 21.1 km race speed & pacing' },
  { id: 'marathon', title: 'Marathon Prep', desc: '16-week 42.2 km peak aerobic durability' },
];

const EXPERIENCE_LEVELS: { id: ExperienceLevel; title: string; desc: string }[] = [
  { id: 'beginner', title: 'Beginner', desc: '0–6 months consistent training or restarting' },
  { id: 'intermediate', title: 'Intermediate', desc: '6–24 months training with solid form' },
  { id: 'advanced', title: 'Advanced', desc: '2+ years structured lifting or endurance blocks' },
];

const LOCATIONS: { id: WorkoutLocation; title: string; desc: string }[] = [
  { id: 'gym', title: 'Gym', desc: 'Barbells, cables, racks & machines' },
  { id: 'home', title: 'Home', desc: 'Bodyweight, dumbbells & compact circuits' },
  { id: 'outdoor', title: 'Outdoor', desc: 'Track intervals, road runs & parks' },
];

const DIETS: { id: DietaryPreference; title: string; desc: string }[] = [
  { id: 'balanced', title: 'Balanced', desc: 'Flexible whole-food macro distribution' },
  { id: 'high_protein', title: 'High Protein', desc: 'Muscle recovery & satiety emphasis' },
  { id: 'vegetarian', title: 'Vegetarian', desc: 'Plant-forward with dairy & eggs' },
  { id: 'vegan', title: 'Vegan', desc: '100% plant-powered performance' },
  { id: 'keto', title: 'Ketogenic', desc: 'Low-carb, high-fat metabolic fuel' },
  { id: 'mediterranean', title: 'Mediterranean', desc: 'Heart-healthy fats, lean fish & grains' },
];

const MOTIVATIONS: { id: MotivationType; title: string }[] = [
  { id: 'build_strength', title: 'Build measurable strength & muscle' },
  { id: 'look_feel_better', title: 'Look leaner & feel confident' },
  { id: 'race_goal', title: 'Crush an upcoming race or PR' },
  { id: 'energy_longevity', title: 'Boost daily energy & longevity' },
  { id: 'consistency', title: 'Stay accountable with AI & friends' },
];

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const { colors, typography, radius } = useTheme();
  const initialData = useAuthStore(s => s.onboardingData);
  const saveOnboardingPreview = useAuthStore(s => s.saveOnboardingPreview);

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<OnboardingData>(initialData);

  const bmi = calculateBMI(form.weightKg, form.heightCm);

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep(prev => prev + 1);
    } else {
      saveOnboardingPreview(form);
      navigation.navigate('PlanGeneration');
    }
  };

  const handleQuickDemo = () => {
    saveOnboardingPreview(form);
    navigation.navigate('PlanGeneration');
  };

  const toggleLocation = (loc: WorkoutLocation) => {
    setForm(prev => {
      const exists = prev.workoutLocations.includes(loc);
      const next = exists
        ? prev.workoutLocations.filter(item => item !== loc)
        : [...prev.workoutLocations, loc];
      return {
        ...prev,
        workoutLocations: next.length > 0 ? next : [loc],
      };
    });
  };

  const toggleMotivation = (mot: MotivationType) => {
    setForm(prev => {
      const exists = prev.motivations.includes(mot);
      const next = exists
        ? prev.motivations.filter(item => item !== mot)
        : [...prev.motivations, mot];
      return {
        ...prev,
        motivations: next.length > 0 ? next : [mot],
      };
    });
  };

  const renderStepHeader = (title: string, subtitle: string) => (
    <View style={styles.stepHeader}>
      <Text style={[typography.label, { color: colors.primary }]}>
        STEP {step} OF 10
      </Text>
      <Text style={[typography.h1, { color: colors.textPrimary, marginTop: 6 }]}>
        {title}
      </Text>
      <Text style={[typography.body, { color: colors.textSecondary, marginTop: 6 }]}>
        {subtitle}
      </Text>
    </View>
  );

  return (
    <ScreenContainer scrollable={false} keyboardAvoiding>
      {/* Top Progress Bar */}
      {step > 1 ? (
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => setStep(prev => Math.max(1, prev - 1))}
            style={[styles.backBtn, { backgroundColor: colors.surface }]}>
            <ArrowLeft size={20} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={[styles.progressTrack, { backgroundColor: colors.surfaceHighlight }]}>
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: colors.primary,
                  width: `${Math.round((step / 10) * 100)}%`,
                },
              ]}
            />
          </View>
          <Text style={[styles.stepCount, { color: colors.textSecondary }]}>
            {step}/10
          </Text>
        </View>
      ) : null}

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}>
        {/* STEP 1: Welcome */}
        {step === 1 ? (
          <View style={styles.welcomeWrap}>
            <BrandLogo size="lg" showTagline />
            <GradientCard variant="hero" style={styles.heroCard}>
              <View style={styles.pillRow}>
                <Sparkles size={15} color={colors.primary} />
                <Text style={[styles.heroPillText, { color: colors.primary }]}>
                  ADAPTIVE AI FITNESS & SOCIAL PLATFORM
                </Text>
              </View>
              <Text style={[typography.display, { color: colors.textPrimary, marginTop: 14 }]}>
                Train Smarter.{'\n'}Fuel Precision.{'\n'}Move Together.
              </Text>
              <Text style={[typography.body, { color: colors.textSecondary, marginTop: 12 }]}>
                Personalised strength & running plans, instant AI meal scanning, and Strava-inspired community accountability in one premium experience.
              </Text>
            </GradientCard>

            <View style={styles.featureList}>
              {[
                { icon: Sparkles, text: 'AI Coach adapts workouts & recovery in real time' },
                { icon: Dumbbell, text: 'Guided set, rep & progressive overload tracking' },
                { icon: HeartPulse, text: 'AI meal scanner & automated macro targets' },
                { icon: Trophy, text: 'Group challenges, streaks & weekly leaderboards' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <View
                    key={idx}
                    style={[
                      styles.featureItem,
                      { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.md },
                    ]}>
                    <View style={[styles.featureIcon, { backgroundColor: colors.primaryMuted }]}>
                      <Icon size={18} color={colors.primary} />
                    </View>
                    <Text style={[typography.bodyMedium, { color: colors.textPrimary, flex: 1 }]}>
                      {item.text}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        ) : null}

        {/* STEP 2: Personal Information */}
        {step === 2 ? (
          <View>
            {renderStepHeader(
              'Tell us about you',
              'Used to personalise coaching tone, metabolic baseline, and profile identity.',
            )}
            <AppInput
              label="Full Name"
              value={form.fullName}
              onChangeText={val => setForm(prev => ({ ...prev, fullName: val }))}
              placeholder="e.g. Alex Mercer"
            />
            <AppInput
              label="Age"
              value={String(form.age)}
              onChangeText={val => {
                const n = parseInt(val.replace(/[^0-9]/g, ''), 10);
                setForm(prev => ({ ...prev, age: Number.isNaN(n) ? 18 : Math.min(90, n) }));
              }}
              keyboardType="numeric"
              placeholder="29"
            />
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
              Gender
            </Text>
            <View style={styles.grid2}>
              {(
                [
                  { id: 'male', label: 'Male' },
                  { id: 'female', label: 'Female' },
                  { id: 'non_binary', label: 'Non-binary' },
                  { id: 'prefer_not_to_say', label: 'Prefer not to say' },
                ] as const
              ).map(option => {
                const active = form.gender === option.id;
                return (
                  <TouchableOpacity
                    key={option.id}
                    onPress={() => setForm(prev => ({ ...prev, gender: option.id }))}
                    style={[
                      styles.chipCard,
                      {
                        backgroundColor: active ? colors.primaryMuted : colors.surface,
                        borderColor: active ? colors.primary : colors.borderSubtle,
                        borderRadius: radius.md,
                      },
                    ]}>
                    <Text
                      style={[
                        typography.bodySemibold,
                        { color: active ? colors.primary : colors.textPrimary },
                      ]}>
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ) : null}

        {/* STEP 3: Fitness Goal */}
        {step === 3 ? (
          <View>
            {renderStepHeader(
              'Primary fitness goal',
              'Your AI Coach structures training intensity, cardio volume, and calories around this.',
            )}
            {GOALS.map(goal => {
              const active = form.goal === goal.id;
              return (
                <TouchableOpacity
                  key={goal.id}
                  activeOpacity={0.82}
                  onPress={() => setForm(prev => ({ ...prev, goal: goal.id }))}
                  style={[
                    styles.selectCard,
                    {
                      backgroundColor: active ? colors.primaryMuted : colors.surface,
                      borderColor: active ? colors.primary : colors.borderSubtle,
                      borderRadius: radius.lg,
                    },
                  ]}>
                  <View style={styles.flex}>
                    <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                      {goal.title}
                    </Text>
                    <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 3 }]}>
                      {goal.desc}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.radioCircle,
                      {
                        borderColor: active ? colors.primary : colors.border,
                        backgroundColor: active ? colors.primary : 'transparent',
                      },
                    ]}>
                    {active ? <Check size={14} color={colors.primaryText} /> : null}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : null}

        {/* STEP 4: Experience */}
        {step === 4 ? (
          <View>
            {renderStepHeader(
              'Fitness experience',
              'Calibrates starting load prescriptions, rest intervals, and progression speed.',
            )}
            {EXPERIENCE_LEVELS.map(level => {
              const active = form.experience === level.id;
              return (
                <TouchableOpacity
                  key={level.id}
                  onPress={() => setForm(prev => ({ ...prev, experience: level.id }))}
                  style={[
                    styles.selectCard,
                    {
                      backgroundColor: active ? colors.primaryMuted : colors.surface,
                      borderColor: active ? colors.primary : colors.borderSubtle,
                      borderRadius: radius.lg,
                    },
                  ]}>
                  <View style={styles.flex}>
                    <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                      {level.title}
                    </Text>
                    <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                      {level.desc}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.radioCircle,
                      {
                        borderColor: active ? colors.primary : colors.border,
                        backgroundColor: active ? colors.primary : 'transparent',
                      },
                    ]}>
                    {active ? <Check size={14} color={colors.primaryText} /> : null}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : null}

        {/* STEP 5: Workout Preferences */}
        {step === 5 ? (
          <View>
            {renderStepHeader(
              'Where do you train?',
              'Select one or more environments so workouts match your available equipment.',
            )}
            {LOCATIONS.map(loc => {
              const active = form.workoutLocations.includes(loc.id);
              const Icon =
                loc.id === 'gym' ? Dumbbell : loc.id === 'home' ? Home : Trees;
              return (
                <TouchableOpacity
                  key={loc.id}
                  onPress={() => toggleLocation(loc.id)}
                  style={[
                    styles.selectCard,
                    {
                      backgroundColor: active ? colors.primaryMuted : colors.surface,
                      borderColor: active ? colors.primary : colors.borderSubtle,
                      borderRadius: radius.lg,
                    },
                  ]}>
                  <View style={[styles.locIcon, { backgroundColor: colors.surfaceElevated }]}>
                    <Icon size={20} color={active ? colors.primary : colors.textSecondary} />
                  </View>
                  <View style={styles.flex}>
                    <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                      {loc.title}
                    </Text>
                    <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 3 }]}>
                      {loc.desc}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.radioCircle,
                      {
                        borderColor: active ? colors.primary : colors.border,
                        backgroundColor: active ? colors.primary : 'transparent',
                      },
                    ]}>
                    {active ? <Check size={14} color={colors.primaryText} /> : null}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : null}

        {/* STEP 6: Weekly Availability */}
        {step === 6 ? (
          <View>
            {renderStepHeader(
              'Weekly availability',
              'Choose a realistic rhythm — consistency beats intensity every single week.',
            )}
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
              Workouts per week ({form.weeklyDays} days)
            </Text>
            <View style={styles.daysRow}>
              {[2, 3, 4, 5, 6, 7].map(days => {
                const active = form.weeklyDays === days;
                return (
                  <TouchableOpacity
                    key={days}
                    onPress={() => setForm(prev => ({ ...prev, weeklyDays: days }))}
                    style={[
                      styles.dayPill,
                      {
                        backgroundColor: active ? colors.primary : colors.surface,
                        borderColor: active ? colors.primary : colors.borderSubtle,
                        borderRadius: radius.md,
                      },
                    ]}>
                    <Text
                      style={[
                        typography.subtitle,
                        { color: active ? colors.primaryText : colors.textPrimary },
                      ]}>
                      {days}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.sectionLabel, { color: colors.textSecondary, marginTop: 22 }]}>
              Preferred session duration ({form.sessionMinutes} min)
            </Text>
            <View style={styles.grid2}>
              {[25, 35, 45, 60].map(mins => {
                const active = form.sessionMinutes === mins;
                return (
                  <TouchableOpacity
                    key={mins}
                    onPress={() => setForm(prev => ({ ...prev, sessionMinutes: mins }))}
                    style={[
                      styles.chipCard,
                      {
                        backgroundColor: active ? colors.primaryMuted : colors.surface,
                        borderColor: active ? colors.primary : colors.borderSubtle,
                        borderRadius: radius.md,
                      },
                    ]}>
                    <Text
                      style={[
                        typography.bodySemibold,
                        { color: active ? colors.primary : colors.textPrimary },
                      ]}>
                      {mins} minutes
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ) : null}

        {/* STEP 7: Height & Weight */}
        {step === 7 ? (
          <View>
            {renderStepHeader(
              'Body metrics',
              'Used to compute accurate calorie burn, target weight timeline, and macro baselines.',
            )}
            <View style={styles.metricsRow}>
              <View
                style={[
                  styles.metricBox,
                  { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
                ]}>
                <Text style={[typography.label, { color: colors.textSecondary }]}>HEIGHT</Text>
                <Text style={[typography.statLarge, { color: colors.textPrimary, marginTop: 6 }]}>
                  {form.heightCm} <Text style={styles.unitText}>cm</Text>
                </Text>
                <View style={styles.stepperRow}>
                  <TouchableOpacity
                    onPress={() => setForm(p => ({ ...p, heightCm: Math.max(140, p.heightCm - 1) }))}
                    style={[styles.stepBtn, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.stepBtnText, { color: colors.textPrimary }]}>−</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setForm(p => ({ ...p, heightCm: Math.min(220, p.heightCm + 1) }))}
                    style={[styles.stepBtn, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.stepBtnText, { color: colors.textPrimary }]}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View
                style={[
                  styles.metricBox,
                  { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
                ]}>
                <Text style={[typography.label, { color: colors.textSecondary }]}>WEIGHT</Text>
                <Text style={[typography.statLarge, { color: colors.textPrimary, marginTop: 6 }]}>
                  {form.weightKg} <Text style={styles.unitText}>kg</Text>
                </Text>
                <View style={styles.stepperRow}>
                  <TouchableOpacity
                    onPress={() => setForm(p => ({ ...p, weightKg: Math.max(40, p.weightKg - 1) }))}
                    style={[styles.stepBtn, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.stepBtnText, { color: colors.textPrimary }]}>−</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setForm(p => ({ ...p, weightKg: Math.min(180, p.weightKg + 1) }))}
                    style={[styles.stepBtn, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.stepBtnText, { color: colors.textPrimary }]}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View
              style={[
                styles.targetWeightCard,
                { backgroundColor: colors.surface, borderColor: colors.borderSubtle, borderRadius: radius.lg },
              ]}>
              <View style={styles.targetTop}>
                <View>
                  <Text style={[typography.label, { color: colors.textSecondary }]}>
                    TARGET WEIGHT
                  </Text>
                  <Text style={[typography.h2, { color: colors.primary, marginTop: 4 }]}>
                    {form.targetWeightKg} kg
                  </Text>
                </View>
                <View style={styles.stepperRow}>
                  <TouchableOpacity
                    onPress={() =>
                      setForm(p => ({ ...p, targetWeightKg: Math.max(40, p.targetWeightKg - 1) }))
                    }
                    style={[styles.stepBtn, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.stepBtnText, { color: colors.textPrimary }]}>−</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      setForm(p => ({ ...p, targetWeightKg: Math.min(180, p.targetWeightKg + 1) }))
                    }
                    style={[styles.stepBtn, { backgroundColor: colors.surfaceElevated }]}>
                    <Text style={[styles.stepBtnText, { color: colors.textPrimary }]}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 8 }]}>
                Current BMI estimate: {bmi} • Safe sustainable pace calculated automatically
              </Text>
            </View>
          </View>
        ) : null}

        {/* STEP 8: Dietary Preferences */}
        {step === 8 ? (
          <View>
            {renderStepHeader(
              'Dietary preferences',
              'Tailors AI nutrition guidance and daily protein, carb, and fat splits.',
            )}
            {DIETS.map(diet => {
              const active = form.dietaryPreference === diet.id;
              return (
                <TouchableOpacity
                  key={diet.id}
                  onPress={() => setForm(prev => ({ ...prev, dietaryPreference: diet.id }))}
                  style={[
                    styles.selectCard,
                    {
                      backgroundColor: active ? colors.primaryMuted : colors.surface,
                      borderColor: active ? colors.primary : colors.borderSubtle,
                      borderRadius: radius.lg,
                    },
                  ]}>
                  <View style={styles.flex}>
                    <Text style={[typography.subtitle, { color: colors.textPrimary }]}>
                      {diet.title}
                    </Text>
                    <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 3 }]}>
                      {diet.desc}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.radioCircle,
                      {
                        borderColor: active ? colors.primary : colors.border,
                        backgroundColor: active ? colors.primary : 'transparent',
                      },
                    ]}>
                    {active ? <Check size={14} color={colors.primaryText} /> : null}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : null}

        {/* STEP 9: Fitness Motivation */}
        {step === 9 ? (
          <View>
            {renderStepHeader(
              'What drives you?',
              'Your AI Coach adapts check-ins, streaks, and milestone celebrations to your why.',
            )}
            {MOTIVATIONS.map(mot => {
              const active = form.motivations.includes(mot.id);
              return (
                <TouchableOpacity
                  key={mot.id}
                  onPress={() => toggleMotivation(mot.id)}
                  style={[
                    styles.selectCard,
                    {
                      backgroundColor: active ? colors.primaryMuted : colors.surface,
                      borderColor: active ? colors.primary : colors.borderSubtle,
                      borderRadius: radius.lg,
                    },
                  ]}>
                  <Flame size={18} color={active ? colors.primary : colors.textMuted} style={styles.motIcon} />
                  <Text style={[typography.bodySemibold, { color: colors.textPrimary, flex: 1 }]}>
                    {mot.title}
                  </Text>
                  <View
                    style={[
                      styles.radioCircle,
                      {
                        borderColor: active ? colors.primary : colors.border,
                        backgroundColor: active ? colors.primary : 'transparent',
                      },
                    ]}>
                    {active ? <Check size={14} color={colors.primaryText} /> : null}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : null}
      </ScrollView>

      {/* Bottom CTA Bar */}
      <View
        style={[
          styles.footer,
          { borderTopColor: colors.borderSubtle, backgroundColor: colors.background },
        ]}>
        <PrimaryButton
          label={
            step === 1
              ? 'Personalise My Plan'
              : step === TOTAL_STEPS
                ? 'Generate AI Plan'
                : 'Continue'
          }
          onPress={handleNext}
          size="lg"
        />
        {step === 1 ? (
          <PrimaryButton
            label="Quick Demo Preview"
            onPress={handleQuickDemo}
            variant="ghost"
            size="sm"
            style={styles.skipBtn}
          />
        ) : null}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
    gap: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    flex: 1,
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 999 },
  stepCount: { fontSize: 12, fontWeight: '700', fontVariant: ['tabular-nums'] },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 28,
  },
  welcomeWrap: { paddingTop: 10 },
  heroCard: { marginTop: 22 },
  pillRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  heroPillText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.7 },
  featureList: { marginTop: 18, gap: 10 },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderWidth: 1,
    gap: 12,
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepHeader: { marginBottom: 22 },
  sectionLabel: { fontSize: 13, fontWeight: '700', marginBottom: 10 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chipCard: {
    width: '48%',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  selectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  locIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  motIcon: { marginRight: 2 },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daysRow: { flexDirection: 'row', gap: 8 },
  dayPill: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricsRow: { flexDirection: 'row', gap: 12 },
  metricBox: { flex: 1, padding: 16, borderWidth: 1, alignItems: 'center' },
  unitText: { fontSize: 16, fontWeight: '600' },
  stepperRow: { flexDirection: 'row', gap: 10, marginTop: 12 },
  stepBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnText: { fontSize: 20, fontWeight: '700' },
  targetWeightCard: { marginTop: 14, padding: 16, borderWidth: 1 },
  targetTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
  },
  skipBtn: { marginTop: 6 },
});
