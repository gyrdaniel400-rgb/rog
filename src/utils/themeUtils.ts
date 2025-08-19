/**
 * Theme Utilities - Safe Theme Access
 * 
 * Provides type-safe access to theme properties with fallback values
 * to eliminate TypeScript "possibly undefined" errors while maintaining
 * full functionality and design consistency.
 */

import { DefaultTheme } from 'styled-components';

// Default color values that match our design system
const THEME_FALLBACKS = {
  colors: {
    primary: {
      500: '#4a6eb3',
      600: '#3d5a96',
      700: '#2f4679',
    },
    text: {
      primary: '#353632',
      secondary: '#6B7280',
    },
    background: {
      50: '#FCFBF8',
      100: '#F9F7F4',
      300: '#E5E7EB',
    },
    border: '#E5E7EB',
  }
} as const;

// Safe theme accessors with proper fallbacks
export const safeTheme = {
  colors: {
    primary: (shade: string | number = 500) => (props: { theme: DefaultTheme }) =>
      props.theme?.colors?.primary?.[shade as keyof typeof props.theme.colors.primary] || 
      THEME_FALLBACKS.colors.primary[shade as keyof typeof THEME_FALLBACKS.colors.primary] || 
      THEME_FALLBACKS.colors.primary[500],

    background: (shade: string | number = 50) => (props: { theme: DefaultTheme }) =>
      props.theme?.colors?.background?.[shade as keyof typeof props.theme.colors.background] || 
      THEME_FALLBACKS.colors.background[shade as keyof typeof THEME_FALLBACKS.colors.background] || 
      THEME_FALLBACKS.colors.background[50],

    text: {
      primary: (props: { theme: DefaultTheme }) =>
        props.theme?.colors?.text?.primary || THEME_FALLBACKS.colors.text.primary,
      
      secondary: (props: { theme: DefaultTheme }) =>
        props.theme?.colors?.text?.secondary || THEME_FALLBACKS.colors.text.secondary,
    },

    border: (props: { theme: DefaultTheme }) =>
      props.theme?.colors?.border || THEME_FALLBACKS.colors.border,
  }
};

// Utility function for direct theme access with fallbacks
export const getThemeColor = (
  theme: DefaultTheme | undefined,
  path: string,
  fallback: string = '#000000'
): string => {
  if (!theme?.colors) return fallback;
  
  const keys = path.split('.');
  let value: any = theme.colors;
  
  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return fallback;
    }
  }
  
  return typeof value === 'string' ? value : fallback;
};

// Pre-configured safe theme functions for common use cases
export const themeHelpers = {
  // Primary colors
  primaryColor: (props: { theme: DefaultTheme }) => 
    getThemeColor(props.theme, 'primary.500', THEME_FALLBACKS.colors.primary[500]),
  
  primaryColorDark: (props: { theme: DefaultTheme }) => 
    getThemeColor(props.theme, 'primary.600', THEME_FALLBACKS.colors.primary[600]),

  // Background colors  
  backgroundLight: (props: { theme: DefaultTheme }) => 
    getThemeColor(props.theme, 'background.50', THEME_FALLBACKS.colors.background[50]),
  
  backgroundSecondary: (props: { theme: DefaultTheme }) => 
    getThemeColor(props.theme, 'background.100', THEME_FALLBACKS.colors.background[100]),
  
  backgroundBorder: (props: { theme: DefaultTheme }) => 
    getThemeColor(props.theme, 'background.300', THEME_FALLBACKS.colors.background[300]),

  // Text colors
  textPrimary: (props: { theme: DefaultTheme }) => 
    getThemeColor(props.theme, 'text.primary', THEME_FALLBACKS.colors.text.primary),
  
  textSecondary: (props: { theme: DefaultTheme }) => 
    getThemeColor(props.theme, 'text.secondary', THEME_FALLBACKS.colors.text.secondary),

  // Border color
  borderColor: (props: { theme: DefaultTheme }) => 
    getThemeColor(props.theme, 'border', THEME_FALLBACKS.colors.border),
};
