import React, { useState, useContext } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  Box, Typography, IconButton, Avatar,
  Chip, Divider, Button, Skeleton
} from '@mui/material';
import { 
  FiAlertTriangle, FiTrendingUp, FiDollarSign, 
  FiRefreshCw, FiChevronDown, FiChevronUp,
  FiCheckCircle, FiClock
} from 'react-icons/fi';
import { DashboardContext } from '../../contexts/DashboardContext';

const impactColors = {
  high: { bg: '#FEE2E2', text: '#DC2626' },
  medium: { bg: '#FEF3C7', text: '#D97706' },
  low: { bg: '#DCFCE7', text: '#16A34A' },
  info: { bg: '#E0F2FE', text: '#0284C7' }
};

const getInsightIcon = (type) => {
  switch(type) {
    case 'trend':
      return <FiTrendingUp size={18} />;
    case 'alert':
      return <FiAlertTriangle size={18} />;
    case 'savings':
      return <FiDollarSign size={18} />;
    case 'completion':
      return <FiCheckCircle size={18} />;
    case 'timing':
      return <FiClock size={18} />;
    default:
      return <FiTrendingUp size={18} />;
  }
};

const AiInsights = () => {
  const { aiInsights, loading, refreshData } = useContext(DashboardContext);
  const [expanded, setExpanded] = useState(null);
  const [localLoading, setLocalLoading] = useState(false);

  const handleRefresh = async () => {
    setLocalLoading(true);
    await refreshData();
    setLocalLoading(false);
  };

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <Box sx={{
      backgroundColor: 'background.paper',
      borderRadius: '12px',
      p: 3,
      boxShadow: 1,
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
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
          startIcon={<FiRefreshCw className={localLoading ? 'spinning' : ''} />}
          onClick={handleRefresh}
          disabled={loading || localLoading}
          size="small"
          sx={{ textTransform: 'none' }}
        >
          Refresh
        </Button>
      </Box>
      
      <Box sx={{ flex: 1, overflow: 'auto', pr: 1 }}>
        {(loading || localLoading) && !aiInsights?.length ? (
          Array(3).fill(0).map((_, index) => (
            <Skeleton 
              key={index} 
              variant="rounded" 
              height={80} 
              sx={{ mb: 2, borderRadius: 2 }} 
            />
          ))
        ) : (
          <AnimatePresence>
            {aiInsights?.map((insight, index) => (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Box sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  mb: 2
                }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      p: 2,
                      cursor: 'pointer',
                      backgroundColor: expanded === insight.id ? 'action.hover' : 'transparent',
                      '&:hover': {
                        backgroundColor: 'action.hover'
                      }
                    }}
                    onClick={() => toggleExpand(insight.id)}
                  >
                    <Avatar sx={{ 
                      width: 32, 
                      height: 32, 
                      mr: 2,
                      backgroundColor: `${impactColors[insight.impact].bg}`,
                      color: impactColors[insight.impact].text,
                    }}>
                      {getInsightIcon(insight.type)}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                        {insight.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {insight.summary}
                      </Typography>
                    </Box>
                    <Chip 
                      label={insight.impact} 
                      size="small"
                      sx={{ 
                        mr: 1,
                        backgroundColor: impactColors[insight.impact].bg,
                        color: impactColors[insight.impact].text,
                        textTransform: 'capitalize'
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
                            <strong>Detailed Analysis:</strong> {insight.details}
                          </Typography>
                          {insight.suggestion && (
                            <Typography variant="body2" sx={{ mb: 2 }}>
                              <strong>Recommendation:</strong> {insight.suggestion}
                            </Typography>
                          )}
                          <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                            <Button 
                              variant="outlined" 
                              size="small"
                              sx={{ 
                                textTransform: 'none',
                                color: 'text.secondary'
                              }}
                            >
                              View Details
                            </Button>
                            <Button 
                              variant="contained" 
                              size="small"
                              sx={{ 
                                textTransform: 'none',
                                backgroundColor: impactColors[insight.impact].text,
                                '&:hover': {
                                  backgroundColor: impactColors[insight.impact].text,
                                  opacity: 0.9
                                }
                              }}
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
          </AnimatePresence>
        )}
        
        {!loading && !localLoading && (!aiInsights || aiInsights.length === 0) && (
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '100px',
            color: 'text.secondary'
          }}>
            <Typography variant="body2">No insights available</Typography>
            <Button 
              onClick={handleRefresh}
              size="small"
              sx={{ mt: 1, textTransform: 'none' }}
            >
              Refresh Data
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default AiInsights;