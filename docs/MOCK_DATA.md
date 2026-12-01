# Mock Data & Local Persistence Documentation

## Centralized Mock Data (`src/mockData/`)

| File | Contents |
| --- | --- |
| `users.ts` | Default onboarding inputs, Alex Mercer user profile, personal records, achievement badges |
| `exercises.ts` | 11 strength, home, and running exercises with muscle groups, instructions, cues & rest timers |
| `workouts.ts` | 5 multi-category workout plans, initial completed workout history & 7-day activity chart data |
| `nutrition.ts` | 8 searchable foods, 3 initial meals logged today, and 3 AI Meal Scanner vision presets |
| `conversations.ts` | Initial AI Coach greeting, suggested questions & 4 contextual coaching insight cards |
| `community.ts` | 4 mock athlete profiles, Strava-style activity feed posts, 3 challenges (individual + group) & weekly leaderboard |
| `notifications.ts` | 6 sample alerts across all notification categories + default notification preference flags |
| `subscriptions.ts` | Starter Free and VITALFIT Pro Annual ($79.99/yr) benefit definitions |
| `analytics.ts` | Platform KPI summary metrics aligned with `admin-web` |

## Zustand Stores & AsyncStorage Keys (`src/store/`)

| Store | Storage Key | Persisted State |
| --- | --- | --- |
| `authStore.ts` | `vitalfit-auth-storage` | Onboarding completion flag, onboarding data, generated plan, user profile, PRs, badges, subscription tier |
| `fitnessStore.ts` | `vitalfit-fitness-storage` | Daily steps, calories burned, water intake, AI Coach conversation history, notifications |
| `workoutStore.ts` | `vitalfit-workout-storage` | Completed workout history, weekly activity chart points, last completed workout summary |
| `nutritionStore.ts` | `vitalfit-nutrition-storage` | Logged meals & portion multipliers |
| `socialStore.ts` | `vitalfit-social-storage` | Athlete follow states, post likes & comments, challenge memberships, leaderboard rankings |
| `settingsStore.ts` | `vitalfit-settings-storage` | Theme mode (`dark` / `light`), notification preferences, privacy toggles |

## Resetting Demo Data

Navigate to **Profile -> Settings -> Reset Demo Data** (`resetAllDemoData()` in `src/store/resetDemo.ts`) to restore all stores and persisted state to clean demo defaults.

