// HartStop Design System — Light & Dark Themes

const Brand = {
  primary: '#2F81F7',
  primaryLight: '#58A6FF',
  primaryDark: '#1A5BD1',
  success: '#3FB950',
  successBg: 'rgba(63, 185, 80, 0.15)',
  warning: '#D29922',
  warningBg: 'rgba(210, 153, 34, 0.15)',
  danger: '#F85149',
  dangerBg: 'rgba(248, 81, 73, 0.15)',
  info: '#58A6FF',
  infoBg: 'rgba(88, 166, 255, 0.15)',
  pharmacology: '#A371F7',
  medSurg: '#2F81F7',
  pediatrics: '#3FB950',
  obGyn: '#F78166',
  mentalHealth: '#D29922',
  fundamentals: '#58A6FF',
  leadership: '#EC6547',
  community: '#56D364',
};

export const LightTheme = {
  ...Brand,
  background: '#F6F8FA',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  cardElevated: '#F9FAFB',
  border: '#D0D7DE',
  textPrimary: '#24292F',
  textSecondary: '#57606A',
  textMuted: '#6E7781',
  textInverse: '#FFFFFF',
  gradientPrimary: ['#FFFFFF', '#E6EFFB'] as [string, string],
  gradientSuccess: ['#FFFFFF', '#E8F5E9'] as [string, string],
  gradientCard: ['#FFFFFF', '#F6F8FA'] as [string, string],
};

export const DarkTheme = {
  ...Brand,
  background: '#0D1117',
  surface: '#161B22',
  card: '#1C2128',
  cardElevated: '#21262D',
  border: '#30363D',
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  textMuted: '#484F58',
  textInverse: '#0D1117',
  gradientPrimary: ['#1A3A6B', '#0D1117'] as [string, string],
  gradientSuccess: ['#1A3A28', '#0D1117'] as [string, string],
  gradientCard: ['#21262D', '#1C2128'] as [string, string],
};

// Map Colors strictly to Theme so that static imports default to Dark mode if not using context (for types)
export const Colors = DarkTheme;

export const Typography = {
  fontFamily: { regular: 'System', medium: 'System', bold: 'System' },
  xs: 11, sm: 13, base: 15, md: 17, lg: 20, xl: 24, '2xl': 30, '3xl': 36,
  normal: '400' as const, medium: '500' as const, semibold: '600' as const, bold: '700' as const, extrabold: '800' as const,
};

export const Spacing = { xs: 4, sm: 8, md: 12, base: 16, lg: 20, xl: 24, '2xl': 32, '3xl': 48 };

export const Radius = { sm: 6, md: 10, lg: 14, xl: 20, full: 9999 };

export const Shadow = {
  sm: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 3, elevation: 2 },
  md: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  lg: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 10 },
};
