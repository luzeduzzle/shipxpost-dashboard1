import React from 'react';
import { motion } from 'framer-motion';
import { Box, useMediaQuery } from '@mui/material';
import StatsOverview from '../Cards/StatsOverview';
import AnalyticsChart from '../Cards/AnalyticsChart';
import RecentShipments from '../Dashboard/RecentShipments';
import AiInsights from '../AI/AiInsights';
import LiveShipmentMap from '../Widgets/LiveShipmentMap';
import PerformanceMetrics from '../Cards/PerformanceMetrics';
import ResourceAllocation from '../Widgets/ResourceAllocation';

const DashboardGrid = () => {
  const isMobile = useMediaQuery('(max-width: 900px)');
  
  return (
    <Box sx={{
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(12, 1fr)',
      gap: 3,
    }}>
      {/* Row 1 */}
      <Box sx={{ gridColumn: isMobile ? '1 / -1' : 'span 12' }}>
        <StatsOverview />
      </Box>
      
      {/* Row 2 */}
      <Box sx={{ 
        gridColumn: isMobile ? '1 / -1' : 'span 8',
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: 3,
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AnalyticsChart />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <PerformanceMetrics />
        </motion.div>
      </Box>
      
      <Box sx={{ 
        gridColumn: isMobile ? '1 / -1' : 'span 4',
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: 3,
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <RecentShipments />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <ResourceAllocation />
        </motion.div>
      </Box>
      
      {/* Row 3 */}
      <Box sx={{ gridColumn: isMobile ? '1 / -1' : 'span 6' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <LiveShipmentMap />
        </motion.div>
      </Box>
      
      <Box sx={{ gridColumn: isMobile ? '1 / -1' : 'span 6' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <AiInsights />
        </motion.div>
      </Box>
    </Box>
  );
};

export default DashboardGrid;