import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    mode?: 'light' | 'dark';
    colors: {
      // New theme structure
      background?: {
        primary?: string;
        secondary?: string;
        tertiary?: string;
        inverse?: string;
        dark?: string;
        brand?: string;
        accent?: string;
        paper?: string;
        light?: string;
        [key: number]: string;
      };
      text?: {
        primary?: string;
        secondary?: string;
        tertiary?: string;
        inverse?: string;
        disabled?: string;
        highlight?: string;
        link?: string;
        linkHover?: string;
        light?: string;
        dark?: string;
      };
      border?: {
        light?: string;
        medium?: string;
        dark?: string;
        accent?: string;
      };
      state?: {
        success?: {
          [key: number]: string;
        };
        warning?: {
          [key: number]: string;
        };
        error?: {
          [key: number]: string;
        };
        info?: {
          [key: number]: string;
        };
      };
      feedback?: {
        success?: {
          main?: string;
          light?: string;
          [key: number]: string;
        };
        warning?: {
          main?: string;
          light?: string;
          [key: number]: string;
        };
        error?: {
          main?: string;
          light?: string;
          [key: number]: string;
        };
        info?: {
          main?: string;
          light?: string;
          [key: number]: string;
        };
      };
      divider?: string;
      // Legacy theme compatibility
      primary: {
        [key: number]: string;
        50?: string;
        100?: string;
        200?: string;
        500?: string;
        600?: string;
        700?: string;
        800?: string;
        900?: string;
      };
      secondary: {
        [key: number]: string;
      };
      accent: {
        gold?: string;
        copper?: string;
        [key: number]: string;
      };
      white: string;
      gray: {
        [key: number]: string;
      };
    };
    gradients?: {
      hero?: string;
      footer?: string;
      regulatory?: string;
    };
    patterns?: {
      subtle?: string;
    };
    typography?: {
      fontFamily?: {
        heading?: string;
        body?: string;
        mono?: string;
      };
      fontSize?: {
        xs?: string;
        sm?: string;
        md?: string;
        base?: string;
        lg?: string;
        xl?: string;
        xxl?: string;
        rem?: {
          xs?: number;
          sm?: number;
          base?: number;
          md?: number;
          lg?: number;
          xl?: number;
          xxl?: number;
        };
      };
      fontWeight?: {
        light?: number;
        normal?: number;
        regular?: number;
        medium?: number;
        semiBold?: number;
        bold?: number;
        black?: number;
      };
      lineHeight?: {
        tight?: string;
        base?: string;
        normal?: string;
      };
    };
    radius?: {
      none?: number;
      xs?: number;
      sm?: number;
      md?: number;
      lg?: number;
      xl?: number;
      circle?: string;
      input?: number;
      button?: number;
    };
    breakpoints: {
      sm: number;
      md: number;
      lg: number;
      xl: number;
      values?: {
        sm: number;
        md: number;
        lg: number;
        xl: number;
      };
    };
  }
}