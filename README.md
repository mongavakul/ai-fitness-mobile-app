# VITALFIT AI — Interactive Product Prototype

A premium, interactive **AI-Powered Fitness & Social Mobile Platform** built with **React Native CLI (Bare React Native)** and **TypeScript**, accompanied by a separate responsive **React + TypeScript Web Admin Dashboard** (`admin-web/`).

> **Prototype Scope:** Zero backend, zero real APIs, zero payment gateways, and zero Expo dependencies. All intelligence, nutrition vision scanning, and telemetry are powered by centralized mock data, contextual simulation services, and `AsyncStorage`-backed Zustand stores.

---

## Repository Structure

```text
fitness-poc/
├── App.tsx                     # Root mobile entry (GestureHandler + SafeArea + AppNavigator)
├── index.js                    # Bare RN entry registering VitalFitAI
├── src/
│   ├── theme/                  # Centralized branding (VITALFIT AI), dark/light palettes, typography, spacing
│   ├── types/                  # Domain TypeScript contracts (user, workout, nutrition, social)
│   ├── store/                  # Zustand stores persisted via AsyncStorage + resetDemo helper
│   ├── mockData/               # Centralized mock datasets (workouts, exercises, meals, community, analytics)
│   ├── services/               # Simulated AI Coach, AI Meal Vision Scanner & Notification generators
│   ├── utils/                  # Formatters & metabolic / progressive-overload calculations
│   ├── components/             # Reusable UI primitives, SVG charts, animated rings, GradientCard, CustomTabBar
│   ├── navigation/             # AuthNavigator (Onboarding), MainTabNavigator (5 tabs + native stacks), AppNavigator
│   └── features/               # Feature modules:
│       ├── onboarding/         # 10-step onboarding + animated personalised plan generator
│       ├── dashboard/          # Home dashboard with interactive KPIs, weekly graph & shortcuts
│       ├── aiCoach/            # Conversational AI coach with contextual insight cards & memory
│       ├── training/           # Categories, plans, exercise guides, active workout timer & summary
│       ├── nutrition/          # Calorie/macro tracker, water intake, manual log & AI Meal Scanner
│       ├── community/          # Strava-inspired feed, likes, comments, challenges, leaderboard & friends
│       ├── notifications/      # Notification center + local preference toggles
│       ├── profile/            # Profile, PRs, badges, Edit Profile, Theme & Reset Demo Data
│       └── subscription/       # Free vs Pro Annual simulated purchase (success + failure states)
├── admin-web/                  # Separate responsive React + Vite + TypeScript Web Admin Console
├── ios/ & android/             # Bare React Native native iOS and Android projects
├── __tests__/                  # Jest render & 6 end-to-end demo journey tests
└── docs/                       # Dependency, mock data, demo walkthrough & future architecture docs
```

---

## Prerequisites

- **Node.js**: `>= 22.11.0`
- **Watchman** (macOS): `brew install watchman`
- **iOS**: Xcode + CocoaPods (`pod install` in `ios/`)
- **Android**: JDK 17 + Android Studio + Android SDK & Emulator

---

## Running the React Native Mobile App

```bash
# 1. Install JavaScript dependencies
npm install

# 2. iOS CocoaPods (first time or after native dependency changes)
cd ios && bundle install && bundle exec pod install && cd ..

# 3. Start Metro bundler
npm start

# 4. Run on iOS Simulator
npm run ios

# 5. Run on Android Emulator / Device
npm run android
```

### Verification Commands

```bash
# TypeScript check
npx tsc --noEmit

# Jest test suite (app render + all 6 demo journeys)
npm test -- --watchAll=false

# ESLint
npm run lint
```

---

## Running the Web Admin Dashboard

The admin console lives in `admin-web/` as an independent React + TypeScript application.

```bash
cd admin-web
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. To create a production build:

```bash
cd admin-web
npm run build
```

---

## Additional Documentation

- [Dependencies Documentation](docs/DEPENDENCIES.md)
- [Mock Data & Persistence](docs/MOCK_DATA.md)
- [Client Demo Walkthrough](docs/DEMO_WALKTHROUGH.md)
- [Future Backend Integration Architecture](docs/FUTURE_ARCHITECTURE.md)
