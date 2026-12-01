# Dependency Documentation

All dependencies were selected to keep the React Native CLI build lean, production-aligned, and completely free of Expo libraries or Expo-specific APIs.

## Mobile Application (`package.json`)

| Package | Version | Purpose |
| --- | --- | --- |
| `react` | `19.3.0` | Core UI runtime |
| `react-native` | `0.88.1` | Bare React Native CLI framework |
| `@react-navigation/native` | `^7.5.2` | Navigation container & theme integration |
| `@react-navigation/native-stack` | `^7.21.1` | Native iOS/Android stack transitions |
| `@react-navigation/bottom-tabs` | `^7.22.0` | 5-tab bottom navigation bar host |
| `react-native-screens` | `^4.30.1` | Native screen containers for smooth transitions |
| `react-native-safe-area-context` | `^5.5.2` | Notch & home-indicator safe area insets |
| `react-native-gesture-handler` | `^3.5.0` | Native touch & gesture root (`index.js` + `App.tsx`) |
| `react-native-reanimated` | `^4.8.0` | UI-thread animations (progress rings, macro bars, pressable micro-interactions) |
| `react-native-worklets` | `^0.14.0` | Required Reanimated 4 Babel/worklet runtime |
| `react-native-svg` | `^15.16.1` | Custom vector brand mark, SVG gradient cards & animated circular rings |
| `lucide-react-native` | `^1.79.0` | Consistent vector iconography |
| `zustand` | `^5.1.0` | Lightweight modular state management |
| `@react-native-async-storage/async-storage` | `^3.1.1` | Local persistence for onboarding, profile, workouts, meals, chat & settings |

> **Design note:** Linear gradient cards use `react-native-svg` (`LinearGradient` + `Rect`) inside `src/components/cards/GradientCard.tsx`, avoiding extra native gradient libraries.

## Web Admin Dashboard (`admin-web/package.json`)

| Package | Version | Purpose |
| --- | --- | --- |
| `react` / `react-dom` | `^19.0.0` | Responsive web dashboard UI |
| `lucide-react` | `^0.511.0` | Console icons |
| `vite` + `@vitejs/plugin-react` | `^6.3.5` / `^4.4.1` | Fast dev server and production bundler |
| `typescript` | `^5.8.2` | Strict type checking (`tsc -b`) |

