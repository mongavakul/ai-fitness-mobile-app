import { DEFAULT_ONBOARDING_DATA } from '../src/mockData/users';
import { simulateMealScan } from '../src/services/mockNutritionService';
import { useAuthStore } from '../src/store/authStore';
import { useFitnessStore } from '../src/store/fitnessStore';
import { useNutritionStore } from '../src/store/nutritionStore';
import { resetAllDemoData } from '../src/store/resetDemo';
import { useSocialStore } from '../src/store/socialStore';
import { useWorkoutStore } from '../src/store/workoutStore';

describe('VITALFIT AI Demo Journeys (End-to-End State Flows)', () => {
  beforeEach(() => {
    resetAllDemoData();
  });

  it('Journey 1: Onboarding -> Fitness Goal -> Personalised Plan -> Home Dashboard', () => {
    const auth = useAuthStore.getState();
    auth.saveOnboardingPreview({
      ...DEFAULT_ONBOARDING_DATA,
      fullName: 'Jordan Taylor',
      goal: 'half_marathon',
      weeklyDays: 5,
    });
    auth.finalizeOnboarding();

    const updated = useAuthStore.getState();
    expect(updated.hasCompletedOnboarding).toBe(true);
    expect(updated.user.fullName).toBe('Jordan Taylor');
    expect(updated.user.goal).toBe('half_marathon');
    expect(updated.generatedPlan.planTitle).toContain('Half-Marathon');
  });

  it('Journey 2: AI Coach contextual query & simulated response', async () => {
    await useFitnessStore.getState().sendCoachMessage('What should I train today?');
    const messages = useFitnessStore.getState().aiMessages;
    const latest = messages[messages.length - 1];
    expect(latest.sender).toBe('ai');
    expect(latest.text.toLowerCase()).toContain('recommend');

    await useFitnessStore.getState().sendCoachMessage('I am feeling tired.');
    const fatigueReply = useFitnessStore.getState().aiMessages.slice(-1)[0];
    expect(fatigueReply.text.toLowerCase()).toContain('recovery');
  });

  it('Journey 3: Training -> Start Workout -> Track Exercises -> Complete -> Summary', () => {
    const workoutStore = useWorkoutStore.getState();
    const initialHistoryLen = workoutStore.history.length;
    workoutStore.startWorkout('wk-upper-power');

    let session = useWorkoutStore.getState().activeSession;
    expect(session).not.toBeNull();
    expect(session?.exercises.length).toBeGreaterThan(0);

    useWorkoutStore.getState().toggleSetComplete(0, 0);
    useWorkoutStore.getState().completeExercise(0);
    const completed = useWorkoutStore.getState().finishWorkout();

    expect(completed).not.toBeNull();
    expect(useWorkoutStore.getState().activeSession).toBeNull();
    expect(useWorkoutStore.getState().history.length).toBe(initialHistoryLen + 1);
  });

  it('Journey 4: Nutrition -> AI Meal Scan Simulation -> Edit Portion -> Save Meal', async () => {
    const beforeCount = useNutritionStore.getState().meals.length;
    const scanResult = await simulateMealScan('scan-salmon');
    const baseMacros = scanResult.detectedItems.reduce(
      (acc, i) => ({
        calories: acc.calories + i.macros.calories,
        protein: acc.protein + i.macros.protein,
        carbs: acc.carbs + i.macros.carbs,
        fat: acc.fat + i.macros.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );

    const saved = useNutritionStore.getState().logMeal({
      name: scanResult.label,
      category: 'dinner',
      servingLabel: '3 items',
      quantityMultiplier: 1.5,
      baseMacros,
      source: 'ai_scan',
    });

    expect(saved.macros.calories).toBe(Math.round(baseMacros.calories * 1.5));
    expect(useNutritionStore.getState().meals.length).toBe(beforeCount + 1);
  });

  it('Journey 5: Community -> Like Activity -> Join Challenge -> Leaderboard', () => {
    const social = useSocialStore.getState();
    const firstPost = social.posts[0];
    const prevLikes = firstPost.likesCount;

    social.toggleLike(firstPost.id);
    expect(useSocialStore.getState().posts[0].likesCount).toBe(prevLikes + 1);

    const unjoined = social.challenges.find(c => !c.joined)!;
    social.toggleJoinChallenge(unjoined.id);
    expect(
      useSocialStore.getState().challenges.find(c => c.id === unjoined.id)?.joined,
    ).toBe(true);
    expect(useSocialStore.getState().leaderboard.length).toBeGreaterThan(0);
  });

  it('Journey 6: Profile -> Membership -> Annual Plan -> Simulated Purchase Success', () => {
    expect(useAuthStore.getState().user.subscriptionTier).toBe('free');
    useAuthStore.getState().upgradeToPremium();
    expect(useAuthStore.getState().user.subscriptionTier).toBe('premium_annual');
  });
});

