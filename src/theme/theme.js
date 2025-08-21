import { createTheme } from "@mui/material";

export const theme = createTheme({
  palette: {
    primary: { light: "#c1c1c1", main: "#fefefe", dark: "#c2c2c248" },
    secondary: { light: "#1f1f1f", main: "#141414" },
  },
  typography: {
      fontFamily: "'Tahoma', sans-serif",
    button: {
      textTransform: "capitalize",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          paddingLeft: "20px",
          paddingRight: "20px",
          boxShadow: "none",
          ":hover": {
            boxShadow: "none",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#f5f5f5",
          borderRadius: 8,
        },
        notchedOutline: {
          borderColor: "#ccc",
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#f5f5f5",
          "&:hover": {
            backgroundColor: "#eeeeee",
          },
          "&.Mui-focused": {
            backgroundColor: "#ffffff",
          },
        },
      },
    },
  },
});
