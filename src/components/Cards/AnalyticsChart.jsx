import React from 'react';
import { Box, Typography } from '@mui/material';
import Chart from 'react-apexcharts';

const AnalyticsChart = () => {
  const chartOptions = {
    chart: {
      type: 'area',
      height: 350,
      toolbar: {
        show: true,
        tools: {
          download: false,
          selection: true,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: true,
          reset: true,
        },
      },
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
        animateGradually: {
          enabled: true,
          delay: 150,
        },
        dynamicAnimation: {
          enabled: true,
          speed: 350,
        },
      },
    },
    colors: ['#6366F1', '#10B981'],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'smooth',
      width: [3, 2],
      dashArray: [0, 3],
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.3,
        stops: [0, 90, 100],
      },
    },
    markers: {
      size: 5,
      colors: ['#6366F1', '#10B981'],
      strokeColors: '#fff',
      strokeWidth: 2,
      hover: {
        size: 7,
      },
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      labels: {
        style: {
          colors: '#6B7280',
        },
      },
    },
    yaxis: {
      title: {
        text: 'Shipments',
        style: {
          color: '#6B7280',
        },
      },
      labels: {
        style: {
          colors: '#6B7280',
        },
      },
    },
    tooltip: {
      enabled: true,
      shared: true,
      intersect: false,
      theme: 'dark',
      x: {
        formatter: (val) => `${val}`,
      },
      y: {
        formatter: (val) => `${val} shipments`,
      },
    },
    legend: {
      position: 'top',
      horizontalAlign: 'right',
      labels: {
        colors: '#6B7280',
        useSeriesColors: false,
      },
    },
    grid: {
      borderColor: 'rgba(107, 114, 128, 0.1)',
    },
  };

  const chartSeries = [
    {
      name: 'Shipments',
      data: [120, 210, 180, 240, 300, 195, 220, 280, 250, 310, 290, 350],
    },
    {
      name: 'Revenue ($)',
      data: [4200, 7350, 6300, 8400, 10500, 6825, 7700, 9800, 8750, 10850, 10150, 12250],
    },
  ];

  return (
    <Box sx={{
      backgroundColor: 'background.paper',
      borderRadius: '12px',
      p: 3,
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      height: '100%',
    }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Monthly Analytics
      </Typography>
      <Chart
        options={chartOptions}
        series={chartSeries}
        type="area"
        height={350}
      />
    </Box>
  );
};

export default AnalyticsChart;