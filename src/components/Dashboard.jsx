import { useState } from "react";
import { Box, useMediaQuery } from "@mui/material";
import GlassSidebar from "./Navigation/GlassSidebar";
import AppHeader from "./Navigation/AppHeader";
import DashboardGrid from "./Layout/DashboardGrid";
import { FiCommand } from "react-icons/fi";

const Dashboard = ({ themeMode, setThemeMode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 900px)");

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}
    >
      <GlassSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isMobile={isMobile}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: isMobile ? 1 : 3,
          ml: isMobile ? "80px" : sidebarOpen ? "280px" : "80px",
          transition: "margin-left 0.3s ease",
        }}
      >
        <AppHeader
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          onCommandClick={() => setCommandOpen(true)}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
        />

        <DashboardGrid />
      </Box>
    </Box>
  );
};

export default Dashboard;
