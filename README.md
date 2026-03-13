# ExpoUI

A React Native (Expo) app with a **reusable UI library**, an **analytics dashboard**, and **light/dark theme** support. Use the components and screens in your own Expo projects.

## Features

- **Dashboard** – Analytics screen with stat cards, revenue line chart, goals progress bars, and quick actions (theme-aware and animated).
- **Explore** – UI showcase: buttons, cards, badges, inputs, and theme color palette. Use as a reference or copy sections into your app.
- **Reusable components** – Button, Card, Badge, Input, Avatar, plus dashboard building blocks (StatCard, ProgressBar, QuickActionButton) and shared UI (SectionTitle, ThemeColorSwatches).
- **Theme system** – Light/dark palettes, `useTheme()`, and responsive scaling (fonts, spacing, layout) for phone and tablet.

## Prerequisites

- **Node.js** 18+
- **npm** or **yarn**
- **Expo Go** (optional, for physical device)
- **Xcode** (iOS simulator) or **Android Studio** (Android emulator), if using simulators

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd ExpoUI
npm install
```

### 2. Start the development server

```bash
npm start
```

You’ll see a QR code and run options in the terminal.

### 3. Run the app

| Platform | Command |
|----------|---------|
| iOS | `npm run ios` or press `i` in terminal |
| Android | `npm run android` or press `a` in terminal |
| Web | `npm run web` |
| Device | Scan the QR code with Expo Go |

### 4. Navigate the app

- App opens on the **Dashboard** (stats, charts, progress).
- Use the tab bar: **Home** (dashboard) and **Explore** (UI showcase).
- From the Dashboard screen, use **"← Back to Explore"** to return to the Explore tab.

## Project Structure

```
ExpoUI/
├── app/                          # Screens (Expo Router)
│   ├── _layout.tsx               # Root layout: theme, stack, status bar
│   ├── index.tsx                 # Redirects to /dashboard
│   ├── dashboard.tsx             # Dashboard screen with "Back to Explore"
│   └── (tabs)/
│       ├── _layout.tsx           # Tab navigator (Home, Explore)
│       ├── index.tsx             # Home tab (DashboardContent)
│       └── explore.tsx           # Explore tab (UI showcase)
│
├── components/
│   ├── Button/                   # Variants: primary, secondary, outline, gradient; sizes: sm, md, lg
│   ├── Card/                     # Padding (sm|md|lg), elevated shadow
│   ├── Badge/                    # Variants: default, success, warning, error
│   ├── Input/                    # Placeholder, error state, disabled
│   ├── Avatar/                   # Sizes; optional fallback text
│   │
│   ├── dashboard/                # Dashboard building blocks
│   │   ├── constants.ts          # progressData, stats, revenueLineData, quickActions
│   │   ├── dashboard.styles.ts   # createDashboardStyles(colors)
│   │   ├── DashboardContent.tsx  # Full dashboard layout
│   │   ├── StatCard/
│   │   ├── ProgressBar/
│   │   ├── QuickActionButton/
│   │   └── index.ts
│   │
│   ├── explore/                  # Explore screen sections
│   │   ├── GradientButtonsSection.tsx
│   │   ├── ButtonVariantsSection.tsx
│   │   ├── CardShowcaseSection.tsx
│   │   ├── BadgeShowcaseSection.tsx
│   │   ├── InputShowcaseSection.tsx
│   │   ├── ThemeColorsSection.tsx
│   │   └── index.ts
│   │
│   └── ui/                       # Shared UI primitives
│       ├── SectionTitle/
│       ├── ThemeColorSwatches/
│       ├── icon-symbol.tsx
│       ├── icon-symbol.ios.tsx
│       ├── collapsible.tsx
│       ├── themed-text.tsx
│       └── themed-view.tsx
│
├── context/
│   └── ThemeContext.tsx          # useTheme(), AppThemeProvider
│
├── theme/
│   ├── colors.ts                 # lightPalette, darkPalette, ColorPalette
│   ├── fontScale.ts              # scaleFont(size)
│   ├── responsive.ts             # scale(), scaleHorizontal(), scaleVertical(), getScreenWidth()
│   ├── spacing.ts
│   ├── typography.ts
│   └── index.ts
│
├── constants/
│   └── theme.ts                  # Nav/tab bar colors (light/dark)
│
└── hooks/
    ├── use-color-scheme.ts       # System color scheme
    ├── use-color-scheme.web.ts   # Web platform override
    └── use-theme-color.ts       # Theme-based color hook
```

## Usage

### UI components

Import from `@/components/...` (path alias in `tsconfig.json`):

```tsx
import { Button } from '@/components/Button/Button';
import { Card } from '@/components/Card/Card';
import { Badge } from '@/components/Badge/Badge';
import { Input } from '@/components/Input/Input';
import { useTheme } from '@/context/ThemeContext';

<Button title="Submit" variant="primary" size="md" onPress={() => {}} />
<Card padding="md" elevated><Text>Content</Text></Card>
<Badge variant="success">Active</Badge>
<Input value={value} onChangeText={setValue} placeholder="Enter text" />
```

### Dashboard

```tsx
import { DashboardContent } from '@/components/dashboard';

<ScrollView ...>
  <DashboardContent />
</ScrollView>
```

For individual pieces (StatCard, ProgressBar, etc.), import from `@/components/dashboard` and use `createDashboardStyles(colors)` for styles.

### Theme and responsive helpers

```tsx
import { useTheme } from '@/context/ThemeContext';
import { scaleFont } from '@/theme/fontScale';
import { scale, scaleVertical, scaleHorizontal } from '@/theme/responsive';

const { colors, colorScheme } = useTheme();
// colors.text, colors.primary, colors.surface, etc.

// Responsive layout
padding: scale(16),
fontSize: scaleFont(16),
```

### Explore sections

```tsx
import {
  GradientButtonsSection,
  ButtonVariantsSection,
  CardShowcaseSection,
  BadgeShowcaseSection,
  InputShowcaseSection,
  ThemeColorsSection,
} from '@/components/explore';

// Render inside a ScrollView (see app/(tabs)/explore.tsx).
```

## Routes

| Route | Description |
|-------|-------------|
| `/` | Redirects to `/dashboard` |
| `/dashboard` | Analytics dashboard (stack screen). "← Back to Explore" goes to Explore tab |
| `/(tabs)/` (Home) | Same dashboard content in a tab |
| `/(tabs)/explore` | UI component showcase |

## Tech Stack

| Area | Libraries |
|------|------------|
| Framework | Expo ~54, React Native 0.81, React 19 |
| Routing | expo-router (file-based) |
| Navigation | @react-navigation/native (Stack, Tabs) |
| Animations | react-native-reanimated |
| Charts | react-native-chart-kit, react-native-svg |
| Safe area | react-native-safe-area-context |
| Theme | ThemeContext + theme/colors.ts |

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run ios` | Run on iOS simulator |
| `npm run android` | Run on Android emulator |
| `npm run web` | Run for web |
| `npm run lint` | Run ESLint |

## Theme (Light / Dark)

- Theme follows **system** appearance (no in-app toggle).
- `useTheme()` from `@/context/ThemeContext` returns `{ colors, colorScheme }`.
- Palettes are in `theme/colors.ts` (`lightPalette`, `darkPalette`, `ColorPalette`).
- Components and screens use `useTheme()` and update when the system theme changes.

## License

MIT (or add your preferred license.)

## Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [react-native-chart-kit](https://github.com/indiespirit/react-native-chart-kit)
