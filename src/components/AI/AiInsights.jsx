import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  Box, Typography, IconButton, Avatar,
  Chip, Divider, Button
} from '@mui/material';
import { 
  FiAlertTriangle, FiTrendingUp, FiDollarSign, 
  FiRefreshCw, FiChevronDown, FiChevronUp 
} from 'react-icons/fi';

const insights = [
  {
    id: 1,
    title: 'Delivery Performance',
    description: 'Your on-time delivery rate has improved by 12% compared to last month.',
    impact: 'high',
    suggestion: 'Consider expanding the routes that showed the best performance.',
    icon: <FiTrendingUp size={20} />,
    color: '#10B981',
  },
  {
    id: 2,
    title: 'Cost Optimization',
    description: 'Route optimization could save approximately $2,400 monthly on fuel costs.',
    impact: 'medium',
    suggestion: 'Enable AI route optimization for all shipments next week.',
    icon: <FiDollarSign size={20} />,
    color: '#3B82F6',
  },
  {
    id: 3,
    title: 'Delay Alert',
    description: 'Shipments to the East Coast are experiencing 18% more delays than usual.',
    impact: 'high',
    suggestion: 'Investigate alternative carriers for this region.',
    icon: <FiAlertTriangle size={20} />,
    color: '#EF4444',
  },
];

const AiInsights = () => {
  const [expanded, setExpanded] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRefresh = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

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
          AI Insights
        </Typography>
        <Button
          startIcon={<FiRefreshCw className={loading ? 'spinning' : ''} />}
          onClick={handleRefresh}
          disabled={loading}
          size="small"
          sx={{ textTransform: 'none' }}
        >
          Refresh
        </Button>
      </Box>
      
      <Box sx={{ display: 'grid', gap: 2 }}>
        {insights.map((insight, index) => (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Box sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: '8px',
              overflow: 'hidden',
            }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  p: 2,
                  cursor: 'pointer',
                  backgroundColor: expanded === insight.id ? 'action.hover' : 'transparent',
                }}
                onClick={() => setExpanded(expanded === insight.id ? null : insight.id)}
              >
                <Avatar sx={{ 
                  width: 32, 
                  height: 32, 
                  mr: 2,
                  backgroundColor: `${insight.color}20`,
                  color: insight.color,
                }}>
                  {insight.icon}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                    {insight.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {insight.description}
                  </Typography>
                </Box>
                <Chip 
                  label={insight.impact} 
                  size="small"
                  sx={{ 
                    mr: 1,
                    backgroundColor: 
                      insight.impact === 'high' ? `${insight.color}20` : 
                      insight.impact === 'medium' ? 'warning.light' : 'grey.100',
                    color: 
                      insight.impact === 'high' ? insight.color : 
                      insight.impact === 'medium' ? 'warning.dark' : 'grey.800',
                  }}
                />
                {expanded === insight.id ? <FiChevronUp /> : <FiChevronDown />}
              </Box>
              
              <AnimatePresence>
                {expanded === insight.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Divider />
                    <Box sx={{ p: 2 }}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        <strong>Suggestion:</strong> {insight.suggestion}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                        <Button 
                          variant="outlined" 
                          size="small"
                          sx={{ textTransform: 'none' }}
                        >
                          View Details
                        </Button>
                        <Button 
                          variant="contained" 
                          size="small"
                          sx={{ textTransform: 'none' }}
                        >
                          Take Action
                        </Button>
                      </Box>
                    </Box>
                  </motion.div>
                )}
              </AnimatePresence>
            </Box>
          </motion.div>
        ))}
      </Box>
    </Box>
  );
};

export default AiInsights;