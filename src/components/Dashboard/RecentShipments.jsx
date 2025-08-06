import React from 'react';
import { motion } from 'framer-motion';
import { 
  Box, Typography, Avatar, Chip, IconButton 
} from '@mui/material';
import { 
  FiTruck, FiCheckCircle, FiClock, 
  FiAlertCircle, FiMoreVertical 
} from 'react-icons/fi';

const statusConfig = {
  delivered: {
    icon: <FiCheckCircle size={18} />,
    color: '#10B981',
    bgColor: 'rgba(16, 185, 129, 0.1)',
  },
  in_transit: {
    icon: <FiTruck size={18} />,
    color: '#3B82F6',
    bgColor: 'rgba(59, 130, 246, 0.1)',
  },
  processing: {
    icon: <FiClock size={18} />,
    color: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },
  delayed: {
    icon: <FiAlertCircle size={18} />,
    color: '#EF4444',
    bgColor: 'rgba(239, 68, 68, 0.1)',
  },
};

const shipments = [
  {
    id: 'SHX-9842',
    destination: 'New York, NY',
    customer: 'Acme Corp',
    status: 'delivered',
    eta: '2 days early',
    date: '2023-06-15',
  },
  {
    id: 'SHX-6753',
    destination: 'Los Angeles, CA',
    customer: 'Globex Inc',
    status: 'in_transit',
    eta: 'On time',
    date: '2023-06-18',
  },
  {
    id: 'SHX-4291',
    destination: 'Chicago, IL',
    customer: 'Stark Industries',
    status: 'processing',
    eta: 'Pending',
    date: '2023-06-20',
  },
  {
    id: 'SHX-7586',
    destination: 'Houston, TX',
    customer: 'Wayne Enterprises',
    status: 'delayed',
    eta: '1 day late',
    date: '2023-06-22',
  },
];

const RecentShipments = () => {
  return (
    <Box sx={{
      backgroundColor: 'background.paper',
      borderRadius: '12px',
      p: 3,
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      height: '100%',
    }}>
      <Box sx={{ 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        mb: 2,
      }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Recent Shipments
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Last 7 days
        </Typography>
      </Box>
      
      <Box sx={{ display: 'grid', gap: 2 }}>
        {shipments.map((shipment, index) => (
          <motion.div
            key={shipment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              p: 2,
              borderRadius: '8px',
              backgroundColor: 'background.default',
              '&:hover': {
                backgroundColor: 'action.hover',
              },
            }}>
              <Avatar sx={{ 
                width: 40, 
                height: 40, 
                mr: 2,
                backgroundColor: statusConfig[shipment.status].bgColor,
                color: statusConfig[shipment.status].color,
              }}>
                {statusConfig[shipment.status].icon}
              </Avatar>
              
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  {shipment.id}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {shipment.customer} • {shipment.destination}
                </Typography>
              </Box>
              
              <Box sx={{ 
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                mr: 1,
              }}>
                <Chip 
                  label={shipment.status.replace('_', ' ')}
                  size="small"
                  sx={{ 
                    mb: 0.5,
                    backgroundColor: statusConfig[shipment.status].bgColor,
                    color: statusConfig[shipment.status].color,
                    textTransform: 'capitalize',
                  }}
                />
                <Typography variant="caption" color="text.secondary">
                  {shipment.eta}
                </Typography>
              </Box>
              
              <IconButton size="small">
                <FiMoreVertical size={16} />
              </IconButton>
            </Box>
          </motion.div>
        ))}
      </Box>
    </Box>
  );
};

export default RecentShipments;