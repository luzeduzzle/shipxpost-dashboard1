import React from 'react';
import { Box, Typography } from '@mui/material';
import Chart from 'react-apexcharts';

const ResourceAllocation = () => {
  const chartOptions = {
    chart: {
      type: 'radialBar',
      height: 280,
    },
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 135,
        hollow: {
          margin: 0,
          size: '70%',
        },
        dataLabels: {
          name: {
            offsetY: -10,
            color: '#6B7280',
            fontSize: '13px',
          },
          value: {
            color: '#1F2937',
            fontSize: '30px',
            fontWeight: 700,
            show: true,
          },
        },
        track: {
          background: '#E5E7EB',
          strokeWidth: '97%',
          margin: 5,
        },
      },
    },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        shadeIntensity: 0.15,
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 50, 65, 91],
      },
    },
    stroke: {
      dashArray: 4,
    },
    labels: ['Resource Utilization'],
    colors: ['#6366F1'],
  };

  const chartSeries = [78];

  return (
    <Box sx={{
      backgroundColor: 'background.paper',
      borderRadius: '12px',
      p: 3,
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      height: '100%',
    }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Resource Allocation
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Chart
          options={chartOptions}
          series={chartSeries}
          type="radialBar"
          height={280}
        />
        
        <Box sx={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 2,
          width: '100%',
          mt: -4,
        }}>
          {[
            { label: 'Drivers', value: '78%', color: '#6366F1' },
            { label: 'Vehicles', value: '65%', color: '#10B981' },
            { label: 'Warehouses', value: '42%', color: '#F59E0B' },
          ].map((item, index) => (
            <Box key={index} sx={{ 
              textAlign: 'center',
              p: 1,
              borderRadius: '8px',
              backgroundColor: 'background.default',
            }}>
              <Typography variant="body2" color="text.secondary">
                {item.label}
              </Typography>
              <Typography variant="h6" sx={{ 
                fontWeight: 700,
                color: item.color,
              }}>
                {item.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default ResourceAllocation;