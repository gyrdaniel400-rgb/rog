/**
 * Safe Theme Access Utilities
 * 
 * Provides null-safe theme property access for styled-components
 * with comprehensive fallback values to prevent TypeScript errors
 */

import { DefaultTheme } from 'styled-components';

// Default fallback values for theme properties
const DEFAULT_THEME_VALUES = {
  colors: {
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#4a6eb3', // Primary brand color
      600: '#3b5aa3',
      700: '#2c4593',
      800: '#1d3083',
      900: '#0e1b73',
      950: '#0f1663'
    },
    secondary: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#7A9EA7', // Secondary brand color
      600: '#64748b',
      700: '#475569',
      800: '#334155',
      900: '#1e293b',
      950: '#0f172a'
    },
    background: {
      light: '#FCFBF8',
      50: '#FCFBF8',
      100: '#f8f9fa',
      200: '#e9ecef',
      300: '#dee2e6',
      400: '#ced4da',
      500: '#adb5bd',
      600: '#6c757d',
      700: '#495057',
      800: '#343a40',
      900: '#212529',
      950: '#1a1d20',
      paper: '#ffffff'
    },
    text: {
      primary: '#353632',
      secondary: '#6c757d',
      tertiary: '#adb5bd',
      light: '#ffffff',
      dark: '#212529',
      disabled: '#ced4da',
      main: '#353632'
    },
    accent: {
      main: '#D4AF37',
      dark: '#B8860B',
      gold: '#D4AF37',
      copper: '#B87333',
      teal: '#008080',
      lavender: '#A992E2',
      rose: '#E27992'
    },
    error: {
      light: '#ffebee',
      main: '#f44336',
      dark: '#d32f2f'
    },
    success: {
      light: '#e8f5e8',
      main: '#4caf50',
      dark: '#388e3c'
    },
    warning: {
      light: '#fff3e0',
      main: '#ff9800',
      dark: '#f57c00'
    },
    info: {
      light: '#e3f2fd',
      main: '#2196f3',
      dark: '#1976d2'
    },
    border: {
      light: '#dee2e6',
      main: '#dee2e6'
    },
    divider: '#e2e8f0',
    white: '#ffffff'
  },
  typography: {
    fontFamily: {
      heading: "'Playfair Display', serif",
      body: "'Open Sans', sans-serif",
      mono: "'Fira Code', monospace"
    },
    fontSize: {
      xs: 12,
      sm: 14,
      base: 16,
      md: 18,
      lg: 20,
      xl: 24,
      xxl: 32,
      rem: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        md: '1.125rem',
        lg: '1.25rem',
        xl: '1.5rem',
        xxl: '2rem'
      }
    },
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
      black: 900
    },
    lineHeight: {
      tight: 1.25,
      base: 1.5,
      relaxed: 1.75,
      spacious: 2
    }
  },
  spacing: {
    none: 0,
    xxxs: 2,
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
    rem: {
      none: '0',
      xxxs: '0.125rem',
      xxs: '0.25rem',
      xs: '0.5rem',
      sm: '0.75rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
      xxl: '3rem',
      xxxl: '4rem'
    }
  },
  radius: {
    none: 0,
    xs: 2,
    sm: 4,
    md: 6,
    lg: 8,
    xl: 12,
    circle: '50%',
    button: 6,
    input: 4,
    card: 8
  },
  breakpoints: {
    xs: 0,
    sm: 576,
    md: 768,
    lg: 992,
    xl: 1200,
    xxl: 1400,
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

// Safe theme accessor functions
export const safeTheme = {
  // Color accessors
  color: {
    primary: (shade: number = 500) => (props: { theme?: DefaultTheme }) => {
      const themeValue = (props.theme?.colors?.primary as any)?.[shade];
      const defaultValue = (DEFAULT_THEME_VALUES.colors.primary as any)[shade];
      return themeValue || defaultValue || DEFAULT_THEME_VALUES.colors.primary[500];
    },
    
    secondary: (shade: number = 500) => (props: { theme?: DefaultTheme }) => {
      const themeValue = (props.theme?.colors?.secondary as any)?.[shade];
      const defaultValue = (DEFAULT_THEME_VALUES.colors.secondary as any)[shade];
      return themeValue || defaultValue || DEFAULT_THEME_VALUES.colors.secondary[500];
    },
    
    background: (shade: number | string = 50) => (props: { theme?: DefaultTheme }) => {
      if (typeof shade === 'string') {
        return props.theme?.colors?.background?.[shade] || DEFAULT_THEME_VALUES.colors.background[shade as keyof typeof DEFAULT_THEME_VALUES.colors.background] || DEFAULT_THEME_VALUES.colors.background.light;
      }
      const themeValue = (props.theme?.colors?.background as any)?.[shade];
      const defaultValue = (DEFAULT_THEME_VALUES.colors.background as any)[shade];
      return themeValue || defaultValue || DEFAULT_THEME_VALUES.colors.background[50];
    },
    
    text: {
      primary: (props: { theme?: DefaultTheme }) => 
        props.theme?.colors?.text?.primary || DEFAULT_THEME_VALUES.colors.text.primary,
      
      secondary: (props: { theme?: DefaultTheme }) => 
        props.theme?.colors?.text?.secondary || DEFAULT_THEME_VALUES.colors.text.secondary,
      
      tertiary: (props: { theme?: DefaultTheme }) => 
        props.theme?.colors?.text?.tertiary || DEFAULT_THEME_VALUES.colors.text.tertiary,
        
      main: (props: { theme?: DefaultTheme }) => 
        props.theme?.colors?.text?.main || props.theme?.colors?.text?.primary || DEFAULT_THEME_VALUES.colors.text.primary
    },
    
    accent: {
      main: (props: { theme?: DefaultTheme }) => 
        props.theme?.colors?.accent?.main || DEFAULT_THEME_VALUES.colors.accent.main,
      
      gold: (props: { theme?: DefaultTheme }) => 
        props.theme?.colors?.accent?.gold || DEFAULT_THEME_VALUES.colors.accent.gold
    },
    
    border: (props: { theme?: DefaultTheme }) => 
      props.theme?.colors?.border || DEFAULT_THEME_VALUES.colors.border,
    
    divider: (props: { theme?: DefaultTheme }) => 
      props.theme?.colors?.divider || DEFAULT_THEME_VALUES.colors.divider,
      
    white: (props: { theme?: DefaultTheme }) =>
      props.theme?.colors?.white || DEFAULT_THEME_VALUES.colors.white
  },

  // Typography accessors
  typography: {
    fontSize: (size: string = 'base') => (props: { theme?: DefaultTheme }) => {
      const sizeKey = size as keyof typeof DEFAULT_THEME_VALUES.typography.fontSize;
      return props.theme?.typography?.fontSize?.[sizeKey] || DEFAULT_THEME_VALUES.typography.fontSize[sizeKey] || DEFAULT_THEME_VALUES.typography.fontSize.base;
    },
    
    fontFamily: (family: string = 'body') => (props: { theme?: DefaultTheme }) => {
      const familyKey = family as keyof typeof DEFAULT_THEME_VALUES.typography.fontFamily;
      return props.theme?.typography?.fontFamily?.[familyKey] || DEFAULT_THEME_VALUES.typography.fontFamily[familyKey] || DEFAULT_THEME_VALUES.typography.fontFamily.body;
    }
  },

  // Spacing accessors
  spacing: (size: string = 'md') => (props: { theme?: DefaultTheme }) => {
    const sizeKey = size as keyof typeof DEFAULT_THEME_VALUES.spacing;
    return `${props.theme?.spacing?.[sizeKey] || DEFAULT_THEME_VALUES.spacing[sizeKey] || DEFAULT_THEME_VALUES.spacing.md}px`;
  },

  // Radius accessors
  radius: (size: string = 'md') => (props: { theme?: DefaultTheme }) => {
    const sizeKey = size as keyof typeof DEFAULT_THEME_VALUES.radius;
    const value = props.theme?.radius?.[sizeKey] || DEFAULT_THEME_VALUES.radius[sizeKey] || DEFAULT_THEME_VALUES.radius.md;
    return typeof value === 'string' ? value : `${value}px`;
  },
  
  // Breakpoints accessors
  breakpoints: {
    sm: (props: { theme?: DefaultTheme }) => 
      props.theme?.breakpoints?.sm || props.theme?.breakpoints?.values?.sm || DEFAULT_THEME_VALUES.breakpoints.sm,
    
    md: (props: { theme?: DefaultTheme }) => 
      props.theme?.breakpoints?.md || props.theme?.breakpoints?.values?.md || DEFAULT_THEME_VALUES.breakpoints.md,
    
    lg: (props: { theme?: DefaultTheme }) => 
      props.theme?.breakpoints?.lg || props.theme?.breakpoints?.values?.lg || DEFAULT_THEME_VALUES.breakpoints.lg,
    
    values: {
      sm: (props: { theme?: DefaultTheme }) => 
        props.theme?.breakpoints?.values?.sm || DEFAULT_THEME_VALUES.breakpoints.values.sm,
      
      md: (props: { theme?: DefaultTheme }) => 
        props.theme?.breakpoints?.values?.md || DEFAULT_THEME_VALUES.breakpoints.values.md,
      
      lg: (props: { theme?: DefaultTheme }) => 
        props.theme?.breakpoints?.values?.lg || DEFAULT_THEME_VALUES.breakpoints.values.lg
    }
  }
};

// Utility function to get any theme property safely
export const getThemeProp = (path: string, fallback: any = '') => (props: { theme?: DefaultTheme }) => {
  if (!props.theme) return fallback;
  
  const keys = path.split('.');
  let value: any = props.theme;
  
  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return fallback;
    }
  }
  
  return value !== undefined && value !== null ? value : fallback;
};

// Quick access functions for common theme properties
export const th = {
  // Colors
  primaryColor: (shade = 500) => safeTheme.color.primary(shade),
  secondaryColor: (shade = 500) => safeTheme.color.secondary(shade),
  backgroundColor: (shade: number | string = 50) => safeTheme.color.background(shade),
  textPrimary: safeTheme.color.text.primary,
  textSecondary: safeTheme.color.text.secondary,
  textTertiary: safeTheme.color.text.tertiary,
  borderColor: safeTheme.color.border,
  white: safeTheme.color.white,
  
  // Spacing
  spacing: safeTheme.spacing,
  
  // Radius
  radius: safeTheme.radius,
  
  // Typography
  fontSize: safeTheme.typography.fontSize,
  fontFamily: safeTheme.typography.fontFamily,
  
  // Breakpoints
  breakpoints: safeTheme.breakpoints
};

// Direct theme access helpers for common patterns
export const themeHelpers = {
  // Direct color access with fallbacks
  primary: (shade: number) => (props: { theme?: DefaultTheme }) => 
    (props.theme?.colors?.primary as any)?.[shade] || (DEFAULT_THEME_VALUES.colors.primary as any)[shade] || DEFAULT_THEME_VALUES.colors.primary[500],
  
  background: (shade: number | string) => (props: { theme?: DefaultTheme }) => {
    if (typeof shade === 'string') {
      return props.theme?.colors?.background?.[shade] || DEFAULT_THEME_VALUES.colors.background[shade as keyof typeof DEFAULT_THEME_VALUES.colors.background] || DEFAULT_THEME_VALUES.colors.background.light;
    }
    return (props.theme?.colors?.background as any)?.[shade] || (DEFAULT_THEME_VALUES.colors.background as any)[shade] || DEFAULT_THEME_VALUES.colors.background[50];
  },
  
  text: (type: 'primary' | 'secondary' | 'tertiary') => (props: { theme?: DefaultTheme }) =>
    props.theme?.colors?.text?.[type] || DEFAULT_THEME_VALUES.colors.text[type],
  
  border: (type: 'light' | 'main' = 'light') => (props: { theme?: DefaultTheme }) =>
    props.theme?.colors?.border?.[type] || props.theme?.colors?.border || DEFAULT_THEME_VALUES.colors.border[type],
  
  breakpoint: (size: 'sm' | 'md' | 'lg') => (props: { theme?: DefaultTheme }) =>
    props.theme?.breakpoints?.values?.[size] || props.theme?.breakpoints?.[size] || DEFAULT_THEME_VALUES.breakpoints.values[size]
};
