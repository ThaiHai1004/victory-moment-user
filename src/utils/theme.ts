import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  typography: {
    fontFamily: "Inter",
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @font-face {
          font-family: 'Inter';
        }
      `,
    },
  },
});

export default theme;

export const COLOR_ICON_LAYOUT = "#777E90";
export const WIDTH_LAYOUT_PANEL = "350px";
export const COLOR_PRIMARY = "#BB2649";
export const COLOR_WHITE = "#FFFFFF";
export const COLOR_BLACK = "#141718";
export const COLOR_PRIMARY_BG = "#f8e9ed";
export const COLOR_BORDER = "#E0E2E5";
export const COLOR_BACKGROUND_LIGHT = "#E0E2E5";
