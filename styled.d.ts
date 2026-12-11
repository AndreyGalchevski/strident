import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      black: string;
      red: string;
      grey: string;
      darkGrey: string;
      white: string;
      bg: string;
      surface: string;
      surfaceElevated: string;
      border: string;
      borderAccent: string;
      redHover: string;
      redMuted: string;
      text: string;
      textMuted: string;
    };
    fonts: {
      display: string;
      body: string;
      mono: string;
    };
    breakpoints: {
      mobile: string;
      small: string;
      tablet: string;
    };
  }
}
