// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://api.example.com', // Replace with your actual API URL
  TIMEOUT: 10000,
};

// Colors
export const COLORS = {
  primary: '#007AFF',
  secondary: '#F2F2F7',
  success: '#34C759',
  error: '#FF3B30',
  warning: '#FF9500',
  text: {
    primary: '#333333',
    secondary: '#666666',
    tertiary: '#999999',
  },
  background: {
    primary: '#FFFFFF',
    secondary: '#F8F9FA',
  },
  border: '#E1E1E1',
};

// Typography
export const TYPOGRAPHY = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    title: 32,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Border Radius
export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
};