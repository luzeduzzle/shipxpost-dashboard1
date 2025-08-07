import React from 'react';
import { Box, Typography, useTheme, alpha, MenuItem, Select, FormControl } from '@mui/material';
import { 
  FiTruck, 
  FiCheckCircle, 
  FiClock, 
  FiAlertCircle,
  FiRefreshCw,
  FiTrendingUp,
  FiTrendingDown,
  FiFileText,
  FiCalendar
} from 'react-icons/fi';
import { motion } from 'framer-motion';

const NDRAnalyticsCard = () => {
  const theme = useTheme();
  const [dateRange, setDateRange] = React.useState('7days');

  return (
    <Box sx={{
      display: 'flex',
      minHeight: '20vh',
      width: "100%",
      backgroundColor: theme.palette.background.default
    }}>
      {/* Main Content - NDR Analytics */}
      <Box sx={{
        flex: 1,
        p: 0,
        overflow: 'auto'
      }}>
        {/* Header */}
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4
        }}>
          <Typography variant="h5" sx={{ 
            fontWeight: 700,
            color: 'text.primary'
          }}>
            NDR Details
          </Typography>
          
          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2
          }}>
            {/* Date Filter */}
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <Select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                sx={{
                  borderRadius: '8px',
                  backgroundColor: theme.palette.background.paper,
                  '& .MuiSelect-select': {
                    py: 1,
                    display: 'flex',
                    alignItems: 'center'
                  }
                }}
                startAdornment={
                  <FiCalendar 
                    size={16} 
                    color={theme.palette.text.secondary}
                    style={{ marginRight: 8 }}
                  />
                }
              >
                <MenuItem value="24hours">Last 24 Hours</MenuItem>
                <MenuItem value="7days">Last 7 Days</MenuItem>
                <MenuItem value="30days">Last 30 Days</MenuItem>
                <MenuItem value="custom">Custom Range</MenuItem>
              </Select>
            </FormControl>

           
          </Box>
        </Box>

        {/* NDR Metrics Grid */}
        <Box sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 2fr)'
          },
          gap: 3,
          mb: 4
        }}>
          <NDRMetricCard
            icon={<FiFileText />}
            value="1,245"
            label="Total NDR Cases"
            change={16.5}
            color={theme.palette.primary.main}
          />
          <NDRMetricCard
            icon={<FiCheckCircle />}
            value="980"
            label="Resolved NDR"
            change={8.2}
            color={theme.palette.success.main}
          />
          <NDRMetricCard
            icon={<FiClock />}
            value="215"
            label="In Progress"
            change={-3.4}
            color={theme.palette.warning.main}
          />
          <NDRMetricCard
            icon={<FiAlertCircle />}
            value="50"
            label="Pending NDR"
            change={2.1}
            color={theme.palette.error.main}
          />
        </Box>
      </Box>
    </Box>
  );
};

// Component for NDR metric cards (same as before)
const NDRMetricCard = ({ icon, value, label, change, color }) => {
  const theme = useTheme();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      style={{
        backgroundColor: theme.palette.background.paper,
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
        borderTop: `4px solid ${color}`,
        height: '100%'
      }}
    >
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        mb: 2
      }}>
        <Box sx={{
          width: 40,
          height: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px',
          backgroundColor: alpha(color, 0.1),
          color: color,
          mr: 2
        }}>
          {icon}
        </Box>
        <Typography variant="body1" sx={{
          fontWeight: 600,
          color: 'text.secondary'
        }}>
          {label}
        </Typography>
      </Box>
      
      <Box sx={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between'
      }}>
        <Typography variant="h4" sx={{
          fontWeight: 700,
          color: 'text.primary',
          lineHeight: 1
        }}>
          {value}
        </Typography>
        
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          mb: 0.5
        }}>
          <Typography variant="body2" sx={{
            color: change > 0 ? theme.palette.success.main : theme.palette.error.main,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center'
          }}>
            {change > 0 ? (
              <FiTrendingUp style={{ marginRight: 4 }} />
            ) : (
              <FiTrendingDown style={{ marginRight: 4 }} />
            )}
            {Math.abs(change)}%
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
};

export default NDRAnalyticsCard;