import React from 'react';
import { Card, Box, Typography, useTheme } from '@mui/material'; // Added missing Box import
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartDataLabels
);

const PaymentWiseLoadCard = () => {
  const theme = useTheme();

  // Realistic sample data
  const data = {
    labels: ['COD', 'Prepaid', 'Wallet', 'UPI', 'Credit Card', 'Net Banking'],
    datasets: [{
      label: 'Shipments',
      data: [1250, 980, 760, 680, 520, 410],
      backgroundColor: [
        theme.palette.primary.main,
        theme.palette.success.main,
        theme.palette.warning.main,
        theme.palette.error.main,
        theme.palette.info.main,
        theme.palette.secondary.main,
      ],
      borderColor: theme.palette.background.paper,
      borderWidth: 2,
      borderRadius: 6,
      borderSkipped: false,
      hoverBackgroundColor: [
        theme.palette.primary.dark,
        theme.palette.success.dark,
        theme.palette.warning.dark,
        theme.palette.error.dark,
        theme.palette.info.dark,
        theme.palette.secondary.dark,
      ],
      hoverBorderWidth: 2
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1000,
      easing: 'easeOutQuart'
    },
    layout: {
      padding: {
        top: 20,
        bottom: 20
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: true,
        callbacks: {
          label: (context) => {
            const label = context.dataset.label || '';
            const value = context.parsed.y || 0;
            const percentage = ((value / 4600) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          }
        },
        backgroundColor: theme.palette.background.paper,
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.primary,
        borderColor: theme.palette.divider,
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false
      },
      datalabels: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          drawBorder: false,
          color: theme.palette.divider,
          drawTicks: false
        },
        ticks: {
          color: theme.palette.text.secondary,
          padding: 8,
          callback: (value) => {
            if (value >= 1000) return `${value / 1000}k`;
            return value;
          }
        }
      },
      x: {
        grid: {
          display: false,
          drawBorder: false
        },
        ticks: {
          color: theme.palette.text.secondary,
          font: {
            weight: 500
          }
        }
      }
    }
  };

  return (
    <Card sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 24px rgba(0, 0, 0, 0.12)'
      }
    }}>
      <Typography variant="subtitle1" sx={{
        textAlign: 'center',
        pt: 2.5,
        color: theme.palette.text.primary,
        fontWeight: 600,
        fontSize: '0.875rem',
        letterSpacing: '0.5px'
      }}>
        PAYMENT WISE LOAD DISTRIBUTION
      </Typography>
      
      <Box sx={{
        p: 2,
        flex: 1,
        minHeight: '350px',
        position: 'relative'
      }}>
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Bar 
            data={data} 
            options={options}
            plugins={[ChartDataLabels]}
          />
        </Box>
      </Box>

      <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        pb: 2,
        gap: 2,
        flexWrap: 'wrap'
      }}>
        {data.labels.map((label, index) => (
          <Box key={index} sx={{
            display: 'flex',
            alignItems: 'center'
          }}>
            <Box sx={{
              width: '12px',
              height: '12px',
              bgcolor: data.datasets[0].backgroundColor[index],
              borderRadius: '2px',
              mr: 1
            }} />
            <Typography variant="caption" sx={{
              color: theme.palette.text.secondary,
              fontWeight: 500
            }}>
              {label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Card>
  );
};

export default PaymentWiseLoadCard;