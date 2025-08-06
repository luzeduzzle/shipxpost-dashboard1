import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, useMediaQuery } from '@mui/material';
import GlassSidebar from './Navigation/GlassSidebar';
import AppHeader from './Navigation/AppHeader';
import DashboardGrid from './Layout/DashboardGrid';
import ThemeConfigurator from './UI/ThemeConfigurator';
import CommandPalette from './AI/CommandPalette';
import { FiCommand } from 'react-icons/fi';

const Dashboard = ({ themeMode, setThemeMode, accentColor, setAccentColor }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 900px)');

  return (
    <Box sx={{ 
      display: 'flex', 
      minHeight: '100vh',
      backgroundColor: 'background.default',
    }}>
      <GlassSidebar 
        open={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        isMobile={isMobile}
      />
      
      <Box component="main" sx={{ 
        flexGrow: 1,
        p: isMobile ? 1 : 3,
        ml: isMobile ? '80px' : sidebarOpen ? '280px' : '80px',
        transition: 'margin-left 0.3s ease',
      }}>
        <AppHeader 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          onCommandClick={() => setCommandOpen(true)}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
        />
        
        <DashboardGrid />
        
        {/* Floating action buttons */}
        <Box sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          display: 'flex',
          gap: 2,
          zIndex: 1200,
        }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPaletteOpen(true)}
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 100%)',
              color: 'white',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3)',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCommandOpen(true)}
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
              color: 'white',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)',
            }}
          >
            <FiCommand size={24} />
          </motion.button>
        </Box>
      </Box>
      
      <ThemeConfigurator 
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        accentColor={accentColor}
        setAccentColor={setAccentColor}
      />
      
      <CommandPalette 
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </Box>
  );
};

export default Dashboard;