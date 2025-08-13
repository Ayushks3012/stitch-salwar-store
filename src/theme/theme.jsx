// src/theme.jsx
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    background: {
      default: "#fff5e1",
      paper: "#fff5e1",
    },
    text: {
      primary: "#800020",
    },
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    allVariants: {
      color: "#800020",
    },
  },
});

export default theme;
