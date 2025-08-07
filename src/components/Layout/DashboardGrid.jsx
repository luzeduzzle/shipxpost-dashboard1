import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import StatsOverview from '../Cards/StatsOverview';
import AnalyticsChart from '../Cards/AnalyticsChart';
import RecentShipments from '../Dashboard/RecentShipments';
import AiInsights from '../AI/AiInsights';
import LiveShipmentMap from '../Widgets/LiveShipmentMap';
import PerformanceMetrics from '../Cards/PerformanceMetrics';
import ResourceAllocation from '../Widgets/ResourceAllocation';
import AIComponent from '../AI/AIComponent';

const DashboardGrid = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <Box 
      component={motion.div}
      initial="hidden"
      animate="visible"
      variants={gridVariants}
      sx={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(12, 1fr)',
        gap: 3,
        p: isMobile ? 2 : 3,
      }}
    >
      {/* Row 1 - Stats Overview */}
      <Box 
        component={motion.div}
        variants={itemVariants}
        sx={{ 
          gridColumn: isMobile ? '1 / -1' : 'span 12',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
          gap: 3
        }}
      >
        <StatsOverview />
      </Box>
      
      {/* Row 2 - Main Content */}
      <Box 
        component={motion.div}
        variants={itemVariants}
        sx={{ 
          gridColumn: isMobile ? '1 / -1' : 'span 8',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 3,
        }}
      >
        <AnalyticsChart />
        <PerformanceMetrics />
      </Box>
      
      <Box 
        component={motion.div}
        variants={itemVariants}
        sx={{ 
          gridColumn: isMobile ? '1 / -1' : 'span 4',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 3,
        }}
      >
        <RecentShipments />
        <ResourceAllocation />
      </Box>
      
      {/* Row 3 - AI Section */}
      <Box 
        component={motion.div}
        variants={itemVariants}
        sx={{ 
          gridColumn: isMobile ? '1 / -1' : 'span 6',
          minHeight: '400px'
        }}
      >
        <LiveShipmentMap />
      </Box>
      
      <Box 
        component={motion.div}
        variants={itemVariants}
        sx={{ 
          gridColumn: isMobile ? '1 / -1' : 'span 6',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 3
        }}
      >
        <AiInsights />
        <AIComponent />
      </Box>
    </Box>
  );
};

export default DashboardGrid;