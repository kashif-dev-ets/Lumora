export const palette = {
  dark: {
    primary: '#0F172A',
    secondary: '#111827',
    tertiary: '#1E293B',
    surface: '#1E293B',
    surfaceElevated: '#334155',
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    border: 'rgba(148, 163, 184, 0.15)',
    glass: 'rgba(30, 41, 59, 0.72)',
    glassBorder: 'rgba(255, 255, 255, 0.08)',
  },
  light: {
    primary: '#FFFFFF',
    secondary: '#F8FAFC',
    tertiary: '#E2E8F0',
    surface: '#FFFFFF',
    surfaceElevated: '#F8FAFC',
    text: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
    border: 'rgba(15, 23, 42, 0.08)',
    glass: 'rgba(255, 255, 255, 0.72)',
    glassBorder: 'rgba(255, 255, 255, 0.6)',
  },
  accent: {
    violet: '#8B5CF6',
    purple: '#A855F7',
    pink: '#EC4899',
    gradient: ['#8B5CF6', '#A855F7', '#EC4899'],
    gradientSoft: ['#8B5CF6', '#EC4899'],
  },
  semantic: {
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
  },
};

export const getThemeColors = (isDark) => (isDark ? palette.dark : palette.light);
