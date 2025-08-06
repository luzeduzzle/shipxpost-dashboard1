import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Box, Dialog, IconButton, InputBase, 
  List, ListItem, ListItemIcon, ListItemText,
  Typography, Divider
} from '@mui/material';
import { 
  FiX, FiSearch, FiTruck, FiPackage, 
  FiUsers, FiPieChart, FiMap, FiSettings,
  FiCommand
} from 'react-icons/fi';
import { useTheme } from '@mui/material/styles';

const CommandPalette = ({ open, onClose }) => {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const commands = [
    { icon: <FiTruck />, title: 'View Shipments', category: 'Navigation', action: () => {} },
    { icon: <FiPackage />, title: 'Create New Shipment', category: 'Actions', action: () => {} },
    { icon: <FiUsers />, title: 'Search Customers', category: 'Navigation', action: () => {} },
    { icon: <FiPieChart />, title: 'Open Analytics', category: 'Navigation', action: () => {} },
    { icon: <FiMap />, title: 'Route Optimization', category: 'AI Tools', action: () => {} },
    { icon: <FiSettings />, title: 'Settings', category: 'Navigation', action: () => {} },
  ];
  
  const filteredCommands = commands.filter(cmd => 
    cmd.title.toLowerCase().includes(query.toLowerCase()) || 
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown') {
        setSelectedIndex(prev => Math.min(prev + 1, filteredCommands.length - 1));
      } else if (e.key === 'ArrowUp') {
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
        onClose();
      }
    };
    
    if (open) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [open, selectedIndex, filteredCommands, onClose]);
  
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{
        sx: {
          maxHeight: '80vh',
          borderRadius: '12px',
          overflow: 'hidden',
          background: theme.palette.background.paper,
        },
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
      >
        <Box sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
          <Box sx={{ 
            display: 'flex',
            alignItems: 'center',
            px: 1,
            py: 1,
            borderRadius: '8px',
            backgroundColor: theme.palette.background.default,
          }}>
            <FiSearch style={{ 
              color: theme.palette.text.secondary,
              marginRight: '8px',
            }} />
            <InputBase
              autoFocus
              fullWidth
              placeholder="Type a command or search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{
                color: theme.palette.text.primary,
                '& input::placeholder': {
                  color: theme.palette.text.secondary,
                  opacity: 1,
                },
              }}
            />
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: theme.palette.background.paper,
              borderRadius: '4px',
              px: 1,
              py: 0.5,
              fontSize: '0.75rem',
              color: theme.palette.text.secondary,
              border: '1px solid',
              borderColor: theme.palette.divider,
            }}>
              ESC
            </Box>
          </Box>
        </Box>
        
        <Box sx={{ overflowY: 'auto', maxHeight: 'calc(80vh - 80px)' }}>
          {filteredCommands.length > 0 ? (
            <List>
              {filteredCommands.map((cmd, index) => (
                <React.Fragment key={index}>
                  {index > 0 && filteredCommands[index - 1].category !== cmd.category && (
                    <Divider sx={{ my: 1 }} />
                  )}
                  {index === 0 || filteredCommands[index - 1].category !== cmd.category ? (
                    <Typography 
                      variant="overline" 
                      sx={{ 
                        px: 3, 
                        py: 1, 
                        display: 'block',
                        color: 'text.secondary',
                      }}
                    >
                      {cmd.category}
                    </Typography>
                  ) : null}
                  <ListItem
                    button
                    selected={index === selectedIndex}
                    onClick={() => {
                      cmd.action();
                      onClose();
                    }}
                    sx={{
                      borderRadius: '8px',
                      mx: 1,
                      '&.Mui-selected': {
                        backgroundColor: theme.palette.action.selected,
                      },
                      '&.Mui-selected:hover': {
                        backgroundColor: theme.palette.action.selected,
                      },
                    }}
                  >
                    <ListItemIcon sx={{ 
                      minWidth: 40,
                      color: index === selectedIndex ? theme.palette.primary.main : 'inherit',
                    }}>
                      {cmd.icon}
                    </ListItemIcon>
                    <ListItemText 
                      primary={cmd.title} 
                      primaryTypographyProps={{ 
                        fontWeight: 500,
                        color: index === selectedIndex ? theme.palette.primary.main : 'inherit',
                      }}
                    />
                    <Box sx={{ 
                      display: 'flex',
                      alignItems: 'center',
                      backgroundColor: theme.palette.background.paper,
                      borderRadius: '4px',
                      px: 1,
                      py: 0.5,
                      fontSize: '0.75rem',
                      color: theme.palette.text.secondary,
                      border: '1px solid',
                      borderColor: theme.palette.divider,
                    }}>
                      ⌘{index + 1}
                    </Box>
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
          ) : (
            <Box sx={{ 
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              p: 4,
              textAlign: 'center',
            }}>
              <FiCommand size={48} style={{ 
                color: theme.palette.text.disabled,
                marginBottom: '16px',
              }} />
              <Typography variant="body1" color="text.secondary">
                No commands found for "{query}"
              </Typography>
              <Typography variant="body2" color="text.disabled" sx={{ mt: 1 }}>
                Try searching for "shipment", "customer", or "analytics"
              </Typography>
            </Box>
          )}
        </Box>
      </motion.div>
    </Dialog>
  );
};

export default CommandPalette;