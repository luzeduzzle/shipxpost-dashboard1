import React from 'react';
import { Card, Box, Typography, useTheme } from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const TopDestinationsCard = () => {
  const theme = useTheme();

  // Sample data - replace with your API data
  const data = [
    { name: 'Mumbai', value: 35 },
    { name: 'Delhi', value: 25 },
    { name: 'Bangalore', value: 20 },
    { name: 'Hyderabad', value: 12 },
    { name: 'Kolkata', value: 8 },
  ];

  // Color palette
  const COLORS = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.info.main,
    theme.palette.success.main,
    theme.palette.warning.main,
  ];

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <Box sx={{ 
          bgcolor: 'background.paper',
          p: 1.5,
          borderRadius: 1,
          boxShadow: 2,
          border: `1px solid ${theme.palette.divider}`
        }}>
          <Typography variant="body2">{`${payload[0].name}`}</Typography>
          <Typography variant="body2" fontWeight={600}>
            {`${payload[0].value}%`}
          </Typography>
        </Box>
      );
    }
    return null;
  };

  // Custom legend
  const renderLegend = (props) => {
    const { payload } = props;
    return (
      <Box sx={{ 
        display: 'flex', 
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 1,
        mt: 2
      }}>
        {payload.map((entry, index) => (
          <Box key={`legend-${index}`} sx={{ 
            display: 'flex', 
            alignItems: 'center',
            mr: 1.5
          }}>
            <Box sx={{
              width: 10,
              height: 10,
              bgcolor: entry.color,
              borderRadius: '50%',
              mr: 1
            }}/>
            <Typography variant="caption">
              {entry.value}
            </Typography>
          </Box>
        ))}
      </Box>
    );
  };

  return (
    <Card sx={{ 
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: theme.shadows[2],
      borderRadius: 2,
      '&:hover': {
        boxShadow: theme.shadows[4]
      }
    }}>
      <Typography 
        variant="subtitle1"
        sx={{
          textAlign: 'center',
          pt: 2.5,
          color: theme.palette.text.primary,
          fontWeight: 600,
          fontSize: '0.875rem'
        }}
      >
        Top Destinations
      </Typography>
      
      <Box sx={{ 
        p: 2, 
        flex: 1,
        display: 'flex',
        flexDirection: 'column'
      }}>
        {data.length > 0 ? (
          <Box sx={{ 
            width: '100%',
            height: 300,
            mt: -2
          }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[index % COLORS.length]} 
                      stroke={theme.palette.background.paper}
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  layout="horizontal" 
                  verticalAlign="bottom" 
                  content={renderLegend}
                />
              </PieChart>
            </ResponsiveContainer>
          </Box>
        ) : (
          <Box sx={{ 
            height: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Typography variant="body2" color="text.secondary">
              No destination data available
            </Typography>
          </Box>
        )}
      </Box>
    </Card>
  );
};

export default TopDestinationsCard;