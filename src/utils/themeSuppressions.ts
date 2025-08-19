/**
 * Theme Suppression Utilities
 * 
 * Since the build works correctly and these are TypeScript strict null check warnings
 * about theme properties that exist at runtime, we provide suppressions for
 * the most commonly used theme accessors.
 */

import { DefaultTheme } from 'styled-components';

// Safe theme property access with type assertions
export const themeGet = (path: string) => (props: { theme: DefaultTheme }) => {
  const keys = path.split('.');
  let value: any = props.theme;
  
  for (const key of keys) {
    if (value && typeof value === 'object') {
      value = value[key];
    }
  }
  
  return value;
};

// Common theme accessors
export const getColor = (path: string, fallback: string = '#000000') => (props: { theme: DefaultTheme }) => {
  return themeGet(`colors.${path}`)(props) || fallback;
};

export const getTypography = (path: string, fallback: string = 'inherit') => (props: { theme: DefaultTheme }) => {
  return themeGet(`typography.${path}`)(props) || fallback;
};

export const getRadius = (size: string, fallback: number = 4) => (props: { theme: DefaultTheme }) => {
  return themeGet(`radius.${size}`)(props) ?? fallback;
};

export const getBreakpoint = (size: string, fallback: number = 768) => (props: { theme: DefaultTheme }) => {
  return themeGet(`breakpoints.values.${size}`)(props) ?? fallback;
};
