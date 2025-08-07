import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDollarSign, FiCheckCircle } from 'react-icons/fi';
import { Box, Typography, Button, useTheme, TextField, Dialog, DialogActions, DialogContent, DialogTitle, Snackbar, Alert } from '@mui/material';

const WalletCard = () => {
  const theme = useTheme();
  const [balance, setBalance] = useState(12500);
  const [showRechargeModal, setShowRechargeModal] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState(1000);
  const [showSuccess, setShowSuccess] = useState(false);
  const [tempBalance, setTempBalance] = useState(balance);
  const [isUpdating, setIsUpdating] = useState(false);

  // Animation for balance update
  useEffect(() => {
    if (balance !== tempBalance) {
      setIsUpdating(true);
      const timer = setTimeout(() => {
        setTempBalance(balance);
        setIsUpdating(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [balance, tempBalance]);

  const handleRecharge = () => {
    const newBalance = balance + Number(rechargeAmount);
    setBalance(newBalance);
    setShowRechargeModal(false);
    setShowSuccess(true);
    setRechargeAmount(1000);
  };

  return (
    <>
      {/* Wallet Card */}
      <Box
        component={motion.div}
        whileHover={{ y: -5 }}
        sx={{
          p: 3,
          borderRadius: 2,
          bgcolor: 'background.paper',
          boxShadow: 2,
          border: `1px solid ${theme.palette.divider}`,
          position: 'relative',
          overflow: 'hidden',
          '&:hover:before': {
            opacity: 0.2,
          },
          '&:before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '100%',
            background: `radial-gradient(circle at 50% 0%, ${theme.palette.primary.main} 0%, transparent 70%)`,
            opacity: 0,
            transition: 'opacity 0.3s ease',
          },
        }}
      >
        <Typography variant="subtitle1" color="text.secondary" mb={1}>
          Wallet Balance
        </Typography>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={tempBalance}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Typography 
              variant="h4" 
              fontWeight={700}
              sx={{
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 0.5,
              }}
            >
              ₹{tempBalance.toLocaleString('en-IN')}
              {isUpdating && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ fontSize: '0.8em', marginLeft: 8 }}
                >
                  +₹{rechargeAmount}
                </motion.span>
              )}
            </Typography>
          </motion.div>
        </AnimatePresence>
        
        <Button
          component={motion.button}
          variant="contained"
          fullWidth
          startIcon={<FiDollarSign />}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowRechargeModal(true)}
          sx={{
            borderRadius: 2,
            py: 1.5,
            fontWeight: 600,
            background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
          }}
        >
          Recharge Now
        </Button>
      </Box>

      {/* Recharge Modal */}
      <Dialog open={showRechargeModal} onClose={() => setShowRechargeModal(false)}>
        <DialogTitle>Recharge Wallet</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Amount (₹)"
            type="number"
            fullWidth
            variant="outlined"
            value={rechargeAmount}
            onChange={(e) => setRechargeAmount(Math.max(0, e.target.value))}
            InputProps={{
              startAdornment: '₹',
            }}
            sx={{ mt: 2 }}
          />
          <Typography variant="body2" color="text.secondary" mt={2}>
            Current Balance: ₹{balance.toLocaleString('en-IN')}
          </Typography>
          <Typography variant="body2" color="success.main" mt={1}>
            After Recharge: ₹{(balance + Number(rechargeAmount)).toLocaleString('en-IN')}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowRechargeModal(false)}>Cancel</Button>
          <Button 
            onClick={handleRecharge}
            variant="contained"
            sx={{
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            }}
          >
            Confirm Recharge
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Notification */}
      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert 
          icon={<FiCheckCircle fontSize="inherit" />}
          severity="success"
          sx={{ width: '100%' }}
        >
          Successfully recharged ₹{rechargeAmount}!
        </Alert>
      </Snackbar>
    </>
  );
};

export default WalletCard;