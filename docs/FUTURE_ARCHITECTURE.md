# Future Backend Integration Architecture

The VITALFIT AI prototype cleanly separates UI components, Zustand state stores, service contracts, and domain types so production infrastructure can be introduced incrementally without rewriting screens.

## Replacement Map (Prototype -> Production)

| Layer | Current Prototype | Production Target |
| --- | --- | --- |
| **Auth & Profile** | `authStore` + `AsyncStorage` | Cognito / Auth0 / Supabase Auth + JWT refresh + `/v1/users/me` |
| **AI Fitness Coach** | `src/services/mockAIService.ts` | Streaming SSE / WebSocket endpoint backed by LLM + vector memory of user workouts & biometrics |
| **AI Meal Scanner** | `src/services/mockNutritionService.ts` | `react-native-vision-camera` -> S3 signed upload -> multimodal nutrition vision service + USDA/Nutritionix DB |
| **Workouts & Telemetry** | `workoutStore` + static `WORKOUT_PLANS` | REST/GraphQL workout service + Apple HealthKit (`react-native-health`) & Android Health Connect |
| **Social Community** | `socialStore` + `INITIAL_ACTIVITY_POSTS` | Cursor-paginated activity feed, Redis-backed weekly leaderboards, real-time push comments |
| **Notifications** | `fitnessStore.notifications` | Firebase Cloud Messaging (FCM) + APNs + user preference sync |
| **Subscriptions** | `SubscriptionScreen` simulated checkout | RevenueCat (`react-native-purchases`) wrapping Apple StoreKit 2 & Google Play Billing + webhook verification |
| **Admin Console** | `admin-web/src/data/mockAdminData.ts` | Role-gated Admin API (RBAC) + BigQuery/ClickHouse analytics + LLM token cost metering |

## Recommended Migration Sequence

1. **API Client & Auth:** Introduce an authenticated HTTP client (`src/services/apiClient.ts`) and hydrate Zustand stores from server responses while keeping `AsyncStorage` as an offline-first cache.
2. **Workouts & Nutrition Sync:** Replace `logMeal` and `finishWorkout` mutations with optimistic updates backed by API endpoints.
3. **Live AI Services:** Swap `generateAIResponse` and `simulateMealScan` implementations inside `src/services/` — screen components require zero structural changes.
4. **Monetization & Wearables:** Wire RevenueCat entitlements to `authStore.user.subscriptionTier` and sync step/calorie telemetry from HealthKit/Health Connect.

