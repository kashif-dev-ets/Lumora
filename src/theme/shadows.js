import { Platform } from 'react-native';

const createShadow = (elevation, opacity = 0.15) =>
  Platform.select({
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: elevation / 2 },
      shadowOpacity: opacity,
      shadowRadius: elevation,
    },
    android: { elevation },
    default: {},
  });

export const shadows = {
  sm: createShadow(4, 0.08),
  md: createShadow(8, 0.12),
  lg: createShadow(16, 0.16),
  xl: createShadow(24, 0.2),
  glow: {
    ...Platform.select({
      ios: {
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
      },
      android: { elevation: 12 },
      default: {},
    }),
  },
};
