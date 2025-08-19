/**
 * Theme Helper Utilities
 * 
 * Provides safe accessors for theme properties with fallback values
 * to prevent TypeScript errors about potentially undefined properties
 */

import { DefaultTheme } from 'styled-components';

// Safe theme accessors with fallback values
export const getThemeProp = (theme: DefaultTheme, path: string, fallback: any = '') => {
  try {
    const keys = path.split('.');
    let value = theme as any;
    
    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = value[key];
      } else {
        return fallback;
      }
    }
    
    return value !== undefined && value !== null ? value : fallback;
  } catch {
    return fallback;
  }
};

// Typography helpers
export const getFontSize = (theme: DefaultTheme, size: string, fallback: string = '1rem') => {
  return getThemeProp(theme, `typography.fontSize.${size}`, fallback);
};

export const getFontFamily = (theme: DefaultTheme, family: string, fallback: string = 'system-ui') => {
  return getThemeProp(theme, `typography.fontFamily.${family}`, fallback);
};

// Color helpers
export const getTextColor = (theme: DefaultTheme, variant: string, fallback: string = '#000000') => {
  return getThemeProp(theme, `colors.text.${variant}`, fallback);
};

export const getBackgroundColor = (theme: DefaultTheme, variant: string | number, fallback: string = '#ffffff') => {
  return getThemeProp(theme, `colors.background.${variant}`, fallback);
};

export const getBorderColor = (theme: DefaultTheme, variant: string, fallback: string = '#e0e0e0') => {
  return getThemeProp(theme, `colors.border.${variant}`, fallback);
};

export const getPrimaryColor = (theme: DefaultTheme, variant: string | number, fallback: string = '#007bff') => {
  return getThemeProp(theme, `colors.primary.${variant}`, fallback);
};

// Spacing helpers  
export const getSpacing = (theme: DefaultTheme, size: string, fallback: number = 8) => {
  return getThemeProp(theme, `spacing.${size}`, fallback);
};

// Radius helpers
export const getRadius = (theme: DefaultTheme, size: string, fallback: number = 4) => {
  return getThemeProp(theme, `radius.${size}`, fallback);
};

// Breakpoint helpers
export const getBreakpoint = (theme: DefaultTheme, size: string, fallback: number = 768) => {
  return getThemeProp(theme, `breakpoints.values.${size}`, fallback);
};

// Default theme values
export const THEME_DEFAULTS = {
  colors: {
    primary: '#007bff',
    secondary: '#6c757d',
    text: {
      primary: '#212529',
      secondary: '#6c757d',
      tertiary: '#adb5bd'
    },
    background: {
      light: '#ffffff',
      50: '#f8f9fa',
      100: '#e9ecef',
      200: '#dee2e6',
      300: '#ced4da'
    },
    border: {
      light: '#dee2e6'
    }
  },
  typography: {
    fontFamily: {
      heading: 'system-ui, -apple-system, sans-serif',
      body: 'system-ui, -apple-system, sans-serif'
    },
    fontSize: {
      sm: 14,
      base: 16,
      md: 18,
      lg: 20,
      xl: 24,
      rem: {
        base: '1rem'
      }
    }
  },
  radius: {
    xs: 2,
    sm: 4,
    md: 6,
    lg: 8
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 576,
      md: 768,
      lg: 992,
      xl: 1200,
      xxl: 1400
    }
  }
};
