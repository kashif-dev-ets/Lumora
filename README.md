# Lumora

**Your private space for thoughts, moods and memories.**

A premium emotional wellness and journaling app built with React Native and Expo.

## Features

- Private PIN-protected journaling
- Mood tracking with emoji selector
- Memory timeline grouped by time
- Analytics with mood charts and writing streaks
- Dark / light mode with glassmorphism UI
- Google AdMob integration (GDPR-ready)
- Onboarding flow for new users

## Getting Started

```bash
npm install
npx expo start
```

## Environment Variables

Copy `.env.example` to `.env` and add your AdMob unit IDs:

```
BANNER_AD_UNIT_ID=
INTERSTITIAL_AD_UNIT_ID=
REWARDED_AD_UNIT_ID=
APP_OPEN_AD_UNIT_ID=
```

## Project Structure

```
src/
  components/   # Reusable UI components
  screens/      # App screens
  navigation/   # React Navigation setup
  hooks/        # Custom hooks
  services/     # Database, ads, secure storage
  theme/        # Design system tokens
  assets/       # SVG illustrations
  animations/   # Reanimated exports
  utils/        # Helpers
  constants/    # App constants
```

## Migration from Feelio

- App rebranded to **Lumora**
- Database preserved (`feelio.db`) with new `mood` column
- PIN and username settings migrated via SecureStore
- Existing users skip onboarding automatically

## Security Note

The previous `postinstall` script in `package.json` was a malicious payload and has been removed. Run a full security audit if this repo was previously installed.
