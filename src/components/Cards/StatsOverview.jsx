import React from 'react';
import { motion } from 'framer-motion';
import { Box, Typography } from '@mui/material';
import { 
  FiTruck, FiCheckCircle, FiClock, FiAlertCircle 
} from 'react-icons/fi';

const StatCard = ({ icon, value, label, trend, color }) => (
  <motion.div
    whileHover={{ y: -5 }}
    style={{
      backgroundColor: 'background.paper',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      borderLeft: `4px solid ${color}`,
    }}
  >
    <Box sx={{ 
      display: 'flex',
      alignItems: 'center',
      mb: 1,
      color: 'text.secondary',
    }}>
      {icon}
      <Typography variant="body2" sx={{ ml: 1, fontWeight: 500 }}>
        {label}
      </Typography>
    </Box>
    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        {value}
      </Typography>
      {trend && (
        <Typography variant="body2" sx={{ 
          color: trend.value > 0 ? 'success.main' : 'error.main',
          display: 'flex',
          alignItems: 'center',
        }}>
          {trend.value > 0 ? '↑' : '↓'} {Math.abs(trend.value)}%
        </Typography>
      )}
    </Box>
  </motion.div>
);

const StatsOverview = () => {
  return (
    <Box sx={{
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
      gap: 3,
    }}>
      <StatCard 
        icon={<FiTruck size={20} />}
        value="1,245"
        label="Total Shipments"
        trend={{ value: 12.5 }}
        color="#6366F1"
      />
      <StatCard 
        icon={<FiCheckCircle size={20} />}
        value="980"
        label="Delivered"
        trend={{ value: 8.2 }}
        color="#10B981"
      />
      <StatCard 
        icon={<FiClock size={20} />}
        value="215"
        label="In Transit"
        trend={{ value: -3.4 }}
        color="#F59E0B"
      />
      <StatCard 
        icon={<FiAlertCircle size={20} />}
        value="50"
        label="Delayed"
        trend={{ value: 2.1 }}
        color="#EF4444"
      />
    </Box>
  );
};

export default StatsOverview;