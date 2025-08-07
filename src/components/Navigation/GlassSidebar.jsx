import React from "react";
import { motion } from "framer-motion";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiTruck,
  FiPackage,
  FiUsers,
  FiPieChart,
  FiMap,
  FiMessageSquare,
  FiPlus,
  FiDatabase,
} from "react-icons/fi";
import { Box, Tooltip, Typography } from "@mui/material";
import WalletCard from "../Cards/WalletCard";

const navItems = [
  { icon: <FiHome />, label: "Dashboard", path: "/" },
  { icon: <FiTruck />, label: "Shipments", path: "/shipments" },
  { icon: <FiPackage />, label: "Inventory", path: "/inventory" },
  { icon: <FiUsers />, label: "Customers", path: "/customers" },
  { icon: <FiPieChart />, label: "Analytics", path: "/analytics" },
  { icon: <FiMap />, label: "Route Planner", path: "/routes" },
  { icon: <FiDatabase />, label: "AI Insights", path: "/ai" },
  { icon: <FiMessageSquare />, label: "Messages", path: "/messages" },
];

const GlassSidebar = ({ open, isMobile }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Handle navigation with proper state management
  const handleNavigation = (path) => {
    navigate(path, { replace: true });
  };

  // Check if current path matches exactly or starts with (for nested routes)
  const isActive = (path) => {
    return (
      location.pathname === path ||
      (path !== "/" && location.pathname.startsWith(path))
    );
  };

  return (
    <motion.div
      initial={{ width: isMobile ? 80 : 280 }}
      animate={{ width: open ? 280 : 80 }}
      transition={{ type: "spring", damping: 25 }}
      style={{
        position: "fixed",
        height: "100vh",
        backdropFilter: "blur(16px) saturate(180%)",
        WebkitBackdropFilter: "blur(16px) saturate(180%)",
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        borderRight: "1px solid rgba(255, 255, 255, 0.1)",
        zIndex: 1100,
        display: "flex",
        flexDirection: "column",
        padding: "20px 0",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: open ? "space-between" : "center",
          px: open ? 3 : 0,
          mb: 3,
        }}
      >
        {open && (
          <Typography
            variant="h6"
            sx={{
              color: "white",
              fontWeight: 700,
              background:
                "linear-gradient(90deg, #ffffffff 0%, #d4d1d8ff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ShipXpost
          </Typography>
        )}
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", px: 1 }}>
        {navItems.map((item) => (
          <Tooltip
            key={item.path}
            title={!open ? item.label : ""}
            placement="right"
            arrow
          >
            <Box
              onClick={() => handleNavigation(item.path)}
              sx={{
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "12px 16px",
                  margin: "4px 0",
                  borderRadius: "8px",
                  color: "white",
                  backgroundColor: isActive(item.path)
                    ? "rgba(99, 102, 241, 0.2)"
                    : "transparent",
                  transition: "all 0.3s ease",
                }}
                whileHover={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 24,
                    height: 24,
                    mr: open ? 2 : 0,
                    color: isActive(item.path)
                      ? "#6366F1"
                      : "rgba(255, 255, 255, 0.8)",
                  }}
                >
                  {item.icon}
                </Box>
                {open && (
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 500,
                      color: isActive(item.path)
                        ? "white"
                        : "rgba(255, 255, 255, 0.8)",
                    }}
                  >
                    {item.label}
                  </Typography>
                )}
              </motion.div>
            </Box>
          </Tooltip>
        ))}
      </Box>

      {open && (
        <Box
          sx={{
            mt: "auto",
            px: 2,
            pt: 2,
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <WalletCard />
        </Box>
      )}
    </motion.div>
  );
};

export default GlassSidebar;
