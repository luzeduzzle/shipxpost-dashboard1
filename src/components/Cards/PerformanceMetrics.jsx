import React from 'react';
import { Box, Typography } from '@mui/material';
import Chart from 'react-apexcharts';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const PerformanceMetrics = () => {
  const metrics = [
    { 
      title: 'On-Time Delivery', 
      value: '92%', 
      change: 4.5, 
      target: '95%',
      data: [85, 88, 90, 89, 92, 91, 92],
    },
    { 
      title: 'Avg. Delivery Time', 
      value: '2.8 days', 
      change: -0.7, 
      target: '2.5 days',
      data: [3.5, 3.2, 3.0, 2.9, 2.8, 2.8, 2.8],
    },
    { 
      title: 'Customer Satisfaction', 
      value: '4.7/5', 
      change: 0.3, 
      target: '4.8/5',
      data: [4.4, 4.5, 4.6, 4.6, 4.7, 4.7, 4.7],
    },
  ];

  const chartOptions = {
    chart: {
      type: 'line',
      height: 100,
      sparkline: {
        enabled: true,
      },
      animations: {
        enabled: false,
      },
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    colors: ['#6366F1'],
    tooltip: {
      enabled: false,
    },
    xaxis: {
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      show: false,
    },
    grid: {
      show: false,
    },
  };

  return (
    <Box sx={{
      backgroundColor: 'background.paper',
      borderRadius: '12px',
      p: 3,
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
    }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Performance Metrics
      </Typography>
      
      <Box sx={{ display: 'grid', gap: 3 }}>
        {metrics.map((metric, index) => (
          <Box key={index} sx={{ 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" color="text.secondary">
                {metric.title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 0.5 }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {metric.value}
                </Typography>
                <Box sx={{ 
                  display: 'flex',
                  alignItems: 'center',
                  color: metric.change > 0 ? 'success.main' : 'error.main',
                  fontSize: '0.875rem',
                }}>
                  {metric.change > 0 ? <FiTrendingUp size={16} /> : <FiTrendingDown size={16} />}
                  {Math.abs(metric.change)}%
                </Box>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Target: {metric.target}
              </Typography>
            </Box>
            
            <Box sx={{ width: '100px', height: '60px' }}>
              <Chart
                options={chartOptions}
                series={[{ data: metric.data }]}
                type="line"
                height={60}
              />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default PerformanceMetrics;