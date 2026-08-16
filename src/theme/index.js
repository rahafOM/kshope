import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  direction: "rtl",

  palette: {
    primary: {
      main: "#D32F00",
    },
    background: {
      default: "#FAF9FF",
    },
    text: {
      primary: "#1A1A1A",
    },
  },
  typography: {
    fontFamily: "Cairo, Arial, sans-serif",
  },
  shape: {
    borderRadius: 12,
  },
});
export default theme;
