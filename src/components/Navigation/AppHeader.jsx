import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMenu, FiSearch, FiBell, FiSun, 
  FiMoon, FiUser, FiChevronDown 
} from 'react-icons/fi';
import { 
  Box, IconButton, InputBase, Badge, 
  Avatar, Menu, MenuItem, Typography 
} from '@mui/material';

const AppHeader = ({ onMenuClick, themeMode, setThemeMode }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      mb: 3,
      p: 2,
      borderRadius: '12px',
      backgroundColor: 'background.paper',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton onClick={onMenuClick} sx={{ color: 'text.primary' }}>
          <FiMenu />
        </IconButton>
        
        <Box sx={{
          position: 'relative',
          borderRadius: '8px',
          backgroundColor: 'background.default',
          display: 'flex',
          alignItems: 'center',
          px: 2,
          py: 1,
          width: 300,
        }}>
          <FiSearch style={{ 
            color: 'text.secondary',
            marginRight: '8px',
          }} />
          <InputBase
            placeholder="Search shipments, customers..."
            sx={{
              color: 'text.primary',
              width: '100%',
              '& input::placeholder': {
                color: 'text.secondary',
                opacity: 1,
              },
            }}
          />
          <Box sx={{
            position: 'absolute',
            right: 8,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'background.paper',
            borderRadius: '4px',
            px: 1,
            py: 0.5,
            fontSize: '0.75rem',
            color: 'text.secondary',
            border: '1px solid',
            borderColor: 'divider',
          }}>
            ⌘K
          </Box>
        </Box>
      </Box>
      
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconButton 
          onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
          sx={{ color: 'text.primary' }}
        >
          {themeMode === 'dark' ? <FiSun /> : <FiMoon />}
        </IconButton>
        
        <IconButton sx={{ color: 'text.primary' }}>
          <Badge badgeContent={3} color="error">
            <FiBell />
          </Badge>
        </IconButton>
        
        <Box 
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            p: 1,
            borderRadius: '8px',
            cursor: 'pointer',
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          }}
          onClick={handleClick}
        >
          <Avatar sx={{ 
            width: 32, 
            height: 32,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
          }}>
            JD
          </Avatar>
          <FiChevronDown style={{ 
            color: 'text.secondary',
            transition: 'transform 0.2s',
            transform: open ? 'rotate(180deg)' : 'rotate(0)',
          }} />
        </Box>
      </Box>
      
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: 'visible',
            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.1))',
            mt: 1.5,
            minWidth: 200,
            borderRadius: '12px',
            '& .MuiAvatar-root': {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
            '&:before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={handleClose}>
          <Avatar /> Profile
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <Avatar /> My account
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <Avatar /> Settings
        </MenuItem>
        <MenuItem onClick={() => {
          setThemeMode(themeMode === 'dark' ? 'light' : 'dark');
          handleClose();
        }}>
          <Avatar />
          {themeMode === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default AppHeader;