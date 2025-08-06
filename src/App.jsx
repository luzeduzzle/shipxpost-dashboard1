import React, { useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { MotionConfig } from "framer-motion";
import CssBaseline from "@mui/material/CssBaseline";
import Dashboard from "./components/Dashboard";
import { DashboardProvider } from "./contexts/DashboardContext";
import "./styles/global.css";
import "@fontsource/poppins";
import "@fontsource/space-grotesk";

const App = () => {
  const [themeMode, setThemeMode] = useState("light");
  const [accentColor, setAccentColor] = useState("#6366F1");

  const theme = createTheme({
    palette: {
      mode: themeMode,
      primary: {
        main: accentColor,
        light: `${accentColor}20`,
        dark: `${accentColor}CC`,
      },
      secondary: {
        main: "#10B981",
      },
      background: {
        default: themeMode === "dark" ? "#0F172A" : "#F8FAFC",
        paper: themeMode === "dark" ? "#1E293B" : "#FFFFFF",
      },
    },
    typography: {
      fontFamily: '"Space Grotesk", "Poppins", sans-serif',
      h1: {
        fontSize: "2.5rem",
        fontWeight: 700,
      },
      h2: {
        fontSize: "2rem",
        fontWeight: 600,
      },
      h3: {
        fontSize: "1.75rem",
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
            textTransform: "none",
            fontWeight: 600,
            padding: "10px 20px",
          },
        },
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MotionConfig reducedMotion="user">
        <DashboardProvider>
          <Dashboard
            themeMode={themeMode}
            setThemeMode={setThemeMode}
            accentColor={accentColor}
            setAccentColor={setAccentColor}
          />
        </DashboardProvider>
      </MotionConfig>
    </ThemeProvider>
  );
};

export default App;
