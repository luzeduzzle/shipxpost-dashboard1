import React from "react";
import { motion } from "framer-motion";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import StatsOverview from "../Cards/StatsOverview";
import PerformanceMetrics from "../Cards/PerformanceMetrics";
import NDRAnalyticsCard from "../Cards/NDRAnalyticsCard";
import ImageCarousel from "../Cards/ImageCarousel";
import CourierStatusTable from "../Cards/CourierStatusTable";
import TopDestinationsCard from "../Cards/TopDestinationsCard";
import PaymentWiseLoadCard from "../Cards/PaymentWiseLoadCard";

const DashboardGrid = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "lg"));

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <Box
      component={motion.div}
      initial="hidden"
      animate="visible"
      variants={gridVariants}
      sx={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "repeat(12, 1fr)",
        gap: 3,
        p: isMobile ? 2 : 3,
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
      }}
    >
      {/* Row 1 - Carousel */}
      <Box
        component={motion.div}
        variants={itemVariants}
        sx={{
          gridColumn: "1 / -1",
          height: isMobile ? "auto" : "180px",
        }}
      >
        <ImageCarousel />
      </Box>

      {/* Row 2 - Stats Overview */}
      <Box
        component={motion.div}
        variants={itemVariants}
        sx={{
          gridColumn: "1 / -1",
        }}
      >
        <StatsOverview />
      </Box>

      {/* Row 3 - NDR Analytics */}
      <Box
        component={motion.div}
        variants={itemVariants}
        sx={{
          gridColumn: "1 / -1",
        }}
      >
        <NDRAnalyticsCard />
      </Box>

      {/* Row 4 - Performance Metrics & Courier Status */}
      <Box
        component={motion.div}
        variants={itemVariants}
        sx={{
          gridColumn: "1 / -1",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr 1fr" : "2fr 3fr",
          gap: 3,
          minHeight: "400px",
        }}
      >
        <PerformanceMetrics />
        <CourierStatusTable />
      </Box>

      {/* Row 5 - Top Destinations & Payment Wise Load */}
      <Box
        component={motion.div}
        variants={itemVariants}
        sx={{
          gridColumn: "1 / -1",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: 3,
          minHeight: "400px",
        }}
      >
        <TopDestinationsCard />
        <PaymentWiseLoadCard />
      </Box>
    </Box>
  );
};

export default DashboardGrid;