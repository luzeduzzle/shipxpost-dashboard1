import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import Chart from 'react-apexcharts';
import { FiTrendingUp, FiTrendingDown, FiTarget } from 'react-icons/fi';

const PerformanceMetrics = () => {
  const theme = useTheme();
  
  const metrics = [
    { 
      title: 'On-Time Delivery', 
      value: '92%', 
      change: 4.5, 
      target: '95%',
      data: [85, 88, 90, 89, 92, 91, 92],
      description: 'Percentage of shipments delivered on time'
    },
    { 
      title: 'Avg. Delivery Time', 
      value: '2.8 days', 
      change: -0.7, 
      target: '2.5 days',
      data: [3.5, 3.2, 3.0, 2.9, 2.8, 2.8, 2.8],
      description: 'Average time from dispatch to delivery'
    },
    { 
      title: 'Customer Satisfaction', 
      value: '4.7/5', 
      change: 0.3, 
      target: '4.8/5',
      data: [4.4, 4.5, 4.6, 4.6, 4.7, 4.7, 4.7],
      description: 'Average customer rating from feedback'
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
        enabled: true,
        easing: 'linear',
        speed: 300,
      },
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    colors: [theme.palette.primary.main],
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.3,
        stops: [0, 100]
      },
    },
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
      width: '100%',
      height: '100%',
      backgroundColor: 'background.paper',
      borderRadius: '12px',
      p: 2,
      boxShadow: theme.shadows[1],
      border: `1px solid ${theme.palette.divider}`,
    }}>
      <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
        Performance Metrics
      </Typography>
      
      <Box sx={{ display: 'grid', gap: 2 }}>
        {metrics.map((metric, index) => {
          const isPositive = metric.change >= 0;
          const trendColor = isPositive ? theme.palette.success.main : theme.palette.error.main;
          
          return (
            <Box 
              key={index} 
              sx={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: 1.5,
                borderRadius: '8px',
                backgroundColor: theme.palette.background.neutral,
                '&:hover': {
                  backgroundColor: theme.palette.action.hover,
                }
              }}
            >
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography 
                  variant="body2" 
                  color="text.secondary"
                  sx={{ 
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {metric.title}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                  <Typography variant="body1" sx={{ fontWeight: 700 }}>
                    {metric.value}
                  </Typography>
                  <Box sx={{ 
                    display: 'flex',
                    alignItems: 'center',
                    color: trendColor,
                    fontSize: '0.75rem',
                  }}>
                    {isPositive ? (
                      <FiTrendingUp size={14} style={{ marginRight: 2 }} />
                    ) : (
                      <FiTrendingDown size={14} style={{ marginRight: 2 }} />
                    )}
                    {Math.abs(metric.change)}%
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                  <FiTarget size={12} color={theme.palette.text.secondary} />
                  <Typography variant="caption" color="text.secondary">
                    {metric.target}
                  </Typography>
                </Box>
              </Box>
              
              <Box sx={{ width: '80px', height: '50px', ml: 1 }}>
                <Chart
                  options={{
                    ...chartOptions,
                    colors: [trendColor]
                  }}
                  series={[{ data: metric.data }]}
                  type="line"
                  height={50}
                />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default PerformanceMetrics;