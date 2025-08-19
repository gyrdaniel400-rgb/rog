/**
 * Styled Components Helpers
 * 
 * Safe theme access functions for styled-components
 * with fallback values to prevent TypeScript errors
 */

import { DefaultTheme } from 'styled-components';
import { THEME_DEFAULTS, getThemeProp } from './themeHelpers';

// Safe theme access with proper fallbacks
export const safeTheme = {
  // Colors
  colors: {
    text: {
      primary: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.text?.primary || THEME_DEFAULTS.colors.text.primary,
      secondary: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.text?.secondary || THEME_DEFAULTS.colors.text.secondary,
      tertiary: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.text?.tertiary || THEME_DEFAULTS.colors.text.tertiary,
      main: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.text?.main || props.theme?.colors?.text?.primary || THEME_DEFAULTS.colors.text.primary,
    },
    background: {
      50: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.background?.[50] || THEME_DEFAULTS.colors.background[50],
      100: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.background?.[100] || THEME_DEFAULTS.colors.background[100],
      200: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.background?.[200] || THEME_DEFAULTS.colors.background[200],
      300: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.background?.[300] || THEME_DEFAULTS.colors.background[300],
      light: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.background?.light || THEME_DEFAULTS.colors.background.light,
    },
    border: {
      light: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.border?.light || THEME_DEFAULTS.colors.border.light,
    },
    primary: {
      500: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.primary?.[500] || THEME_DEFAULTS.colors.primary,
      600: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.primary?.[600] || THEME_DEFAULTS.colors.primary,
      700: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.primary?.[700] || THEME_DEFAULTS.colors.primary,
      300: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.primary?.[300] || THEME_DEFAULTS.colors.primary,
      200: (props: { theme: DefaultTheme }) => 
        props.theme?.colors?.primary?.[200] || THEME_DEFAULTS.colors.primary,
    },
    white: (props: { theme: DefaultTheme }) => 
      props.theme?.colors?.white || '#ffffff',
  },
  
  // Typography
  typography: {
    fontFamily: {
      body: (props: { theme: DefaultTheme }) => 
        props.theme?.typography?.fontFamily?.body || THEME_DEFAULTS.typography.fontFamily.body,
      heading: (props: { theme: DefaultTheme }) => 
        props.theme?.typography?.fontFamily?.heading || THEME_DEFAULTS.typography.fontFamily.heading,
    },
    fontSize: {
      sm: (props: { theme: DefaultTheme }) => 
        props.theme?.typography?.fontSize?.sm || THEME_DEFAULTS.typography.fontSize.sm,
      base: (props: { theme: DefaultTheme }) => 
        props.theme?.typography?.fontSize?.base || THEME_DEFAULTS.typography.fontSize.base,
      md: (props: { theme: DefaultTheme }) => 
        props.theme?.typography?.fontSize?.md || THEME_DEFAULTS.typography.fontSize.md,
      lg: (props: { theme: DefaultTheme }) => 
        props.theme?.typography?.fontSize?.lg || THEME_DEFAULTS.typography.fontSize.lg,
      xl: (props: { theme: DefaultTheme }) => 
        props.theme?.typography?.fontSize?.xl || THEME_DEFAULTS.typography.fontSize.xl,
      rem: {
        base: (props: { theme: DefaultTheme }) => 
          props.theme?.typography?.fontSize?.rem?.base || THEME_DEFAULTS.typography.fontSize.rem.base,
      }
    }
  },
  
  // Radius
  radius: {
    xs: (props: { theme: DefaultTheme }) => 
      props.theme?.radius?.xs ?? THEME_DEFAULTS.radius.xs,
    sm: (props: { theme: DefaultTheme }) => 
      props.theme?.radius?.sm ?? THEME_DEFAULTS.radius.sm,
    md: (props: { theme: DefaultTheme }) => 
      props.theme?.radius?.md ?? THEME_DEFAULTS.radius.md,
    lg: (props: { theme: DefaultTheme }) => 
      props.theme?.radius?.lg ?? THEME_DEFAULTS.radius.lg,
  },
  
  // Breakpoints
  breakpoints: {
    values: {
      xs: (props: { theme: DefaultTheme }) => 
        props.theme?.breakpoints?.values?.xs ?? THEME_DEFAULTS.breakpoints.values.xs,
      sm: (props: { theme: DefaultTheme }) => 
        props.theme?.breakpoints?.values?.sm ?? THEME_DEFAULTS.breakpoints.values.sm,
      md: (props: { theme: DefaultTheme }) => 
        props.theme?.breakpoints?.values?.md ?? THEME_DEFAULTS.breakpoints.values.md,
      lg: (props: { theme: DefaultTheme }) => 
        props.theme?.breakpoints?.values?.lg ?? THEME_DEFAULTS.breakpoints.values.lg,
      xl: (props: { theme: DefaultTheme }) => 
        props.theme?.breakpoints?.values?.xl ?? THEME_DEFAULTS.breakpoints.values.xl,
      xxl: (props: { theme: DefaultTheme }) => 
        props.theme?.breakpoints?.values?.xxl ?? THEME_DEFAULTS.breakpoints.values.xxl,
    }
  }
};
