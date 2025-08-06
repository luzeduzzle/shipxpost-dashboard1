import { motion } from 'framer-motion';
import { 
  Box, Dialog, IconButton, Typography, 
  ToggleButton, ToggleButtonGroup, 
  Button
} from '@mui/material';
import { FiX, FiMoon, FiSun, FiDroplet } from 'react-icons/fi';

const colorOptions = [
  { name: 'Purple', value: '#6366F1' },
  { name: 'Blue', value: '#3B82F6' },
  { name: 'Green', value: '#10B981' },
  { name: 'Red', value: '#EF4444' },
  { name: 'Pink', value: '#EC4899' },
  { name: 'Indigo', value: '#8B5CF6' },
];

const ThemeConfigurator = ({ open, onClose, themeMode, setThemeMode, accentColor, setAccentColor }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '12px',
          overflow: 'hidden',
        },
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
      >
        <Box sx={{ 
          p: 3,
          borderBottom: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Theme Settings
          </Typography>
          <IconButton onClick={onClose}>
            <FiX />
          </IconButton>
        </Box>
        
        <Box sx={{ p: 3 }}>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 500 }}>
            Color Scheme
          </Typography>
          <ToggleButtonGroup
            value={themeMode}
            exclusive
            onChange={(e, newMode) => newMode && setThemeMode(newMode)}
            sx={{ mb: 3 }}
            fullWidth
          >
            <ToggleButton value="light" sx={{ textTransform: 'none' }}>
              <FiSun style={{ marginRight: 8 }} />
              Light
            </ToggleButton>
            <ToggleButton value="dark" sx={{ textTransform: 'none' }}>
              <FiMoon style={{ marginRight: 8 }} />
              Dark
            </ToggleButton>
          </ToggleButtonGroup>
          
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 500 }}>
            Accent Color
          </Typography>
          <Box sx={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 2,
            mb: 3,
          }}>
            {colorOptions.map((color) => (
              <motion.div
                key={color.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Box
                  onClick={() => setAccentColor(color.value)}
                  sx={{
                    p: 1.5,
                    borderRadius: '8px',
                    backgroundColor: `${color.value}20`,
                    border: `2px solid ${accentColor === color.value ? color.value : 'transparent'}`,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <Box sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: color.value,
                    mb: 1,
                  }} />
                  <Typography variant="body2">
                    {color.name}
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Box>
          
          <Box sx={{ 
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 2,
          }}>
            <Button
              variant="outlined"
              onClick={onClose}
              sx={{ textTransform: 'none' }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={onClose}
              sx={{ textTransform: 'none' }}
            >
              Save Changes
            </Button>
          </Box>
        </Box>
      </motion.div>
    </Dialog>
  );
};

export default ThemeConfigurator;