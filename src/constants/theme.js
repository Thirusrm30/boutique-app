export const COLORS = {
    primary: '#8B5CF6',
    primaryDark: '#7C3AED',
    primaryLight: '#A78BFA',
    primaryGhost: 'rgba(139, 92, 246, 0.08)',
    secondary: '#EC4899',
    secondaryLight: '#F472B6',
    accent: '#F59E0B',
    accentLight: '#FBBF24',

    // Backgrounds
    background: '#0F0F1A',
    surface: '#1A1A2E',
    surfaceLight: '#252542',
    surfaceElevated: '#2D2D4A',
    card: '#1E1E35',

    // Text
    text: '#FFFFFF',
    textSecondary: '#A0A0C0',
    textMuted: '#6B6B8D',
    textInverse: '#0F0F1A',

    // Status
    success: '#10B981',
    successLight: '#34D399',
    error: '#EF4444',
    errorLight: '#F87171',
    warning: '#F59E0B',
    warningLight: '#FBBF24',
    info: '#3B82F6',
    infoLight: '#60A5FA',

    // UI
    border: '#2E2E4A',
    borderLight: '#3D3D5C',
    overlay: 'rgba(0, 0, 0, 0.6)',
    shadow: 'rgba(0, 0, 0, 0.3)',
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',

    // Gradients (as arrays for LinearGradient)
    gradientPrimary: ['#8B5CF6', '#EC4899'],
    gradientSecondary: ['#6366F1', '#8B5CF6'],
    gradientAccent: ['#F59E0B', '#EC4899'],
    gradientDark: ['#1A1A2E', '#0F0F1A'],
    gradientCard: ['rgba(139, 92, 246, 0.1)', 'rgba(236, 72, 153, 0.05)'],
};

export const SIZES = {
    // Spacing
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
    xxxl: 40,

    // Font sizes
    fontXs: 10,
    fontSm: 12,
    fontMd: 14,
    fontBase: 16,
    fontLg: 18,
    fontXl: 20,
    fontXxl: 24,
    fontXxxl: 30,
    fontDisplay: 36,

    // Border radius
    radiusSm: 8,
    radiusMd: 12,
    radiusLg: 16,
    radiusXl: 20,
    radiusFull: 999,

    // Icon sizes
    iconSm: 18,
    iconMd: 24,
    iconLg: 30,
    iconXl: 36,
};

export const FONTS = {
    regular: { fontWeight: '400' },
    medium: { fontWeight: '500' },
    semiBold: { fontWeight: '600' },
    bold: { fontWeight: '700' },
    extraBold: { fontWeight: '800' },
};

export const SHADOWS = {
    small: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    medium: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 4,
    },
    large: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 8,
    },
    glow: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 10,
    },
};

export default { COLORS, SIZES, FONTS, SHADOWS };
