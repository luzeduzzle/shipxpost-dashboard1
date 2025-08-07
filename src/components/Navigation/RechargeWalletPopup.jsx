import React, { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Divider,
  IconButton,
  useTheme,
  alpha,
} from "@mui/material";
import { PiCurrencyDollarBold, PiArrowsLeftRightBold } from "react-icons/pi";
import { FiX } from "react-icons/fi";

const RechargeWalletPopup = ({ onRecharge }) => {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [showRemittanceOption, setShowRemittanceOption] = useState(false);
  const theme = useTheme();

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setShowRemittanceOption(false);
  };

  const handleRecharge = () => {
    onRecharge(Number(amount)); // Call the callback with the recharge amount
    handleClose();
  };

  const handleRemittanceRecharge = () => {
    onRecharge(Number(amount)); // Call the callback with the recharge amount
    handleClose();
  };

  const quickAmounts = [500, 1000, 3000];

  return (
    <>
      <Button
        variant="contained"
        color="success"
        onClick={handleOpen}
        startIcon={<PiCurrencyDollarBold />}
        sx={{
          borderRadius: "12px",
          textTransform: "none",
          fontWeight: 600,
          px: 3,
          py: 1,
          boxShadow: `0 4px 12px ${alpha(theme.palette.success.main, 0.2)}`,
          "&:hover": {
            boxShadow: `0 6px 16px ${alpha(theme.palette.success.main, 0.3)}`,
            backgroundColor: theme.palette.success.dark,
          },
        }}
      >
        Recharge Wallet
      </Button>

      <Dialog
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            borderRadius: "16px",
            width: "400px",
            maxWidth: "90vw",
            boxShadow: `0 10px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pb: 1,
            borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          }}
        >
          <Typography variant="h6" fontWeight={600}>
            {showRemittanceOption
              ? "Recharge from Remittance"
              : "Recharge Wallet"}
          </Typography>
          <IconButton onClick={handleClose}>
            <FiX />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ pt: 3 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" color="text.secondary" mb={1}>
              Current Balance: ₹0.00
            </Typography>

            <TextField
              fullWidth
              label={
                showRemittanceOption
                  ? "Remittance Amount"
                  : "Enter Amount to Add"
              }
              variant="outlined"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              InputProps={{
                startAdornment: (
                  <Typography
                    color="text.primary"
                    fontWeight={500}
                    sx={{ mr: 1 }}
                  >
                    ₹
                  </Typography>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                },
                mb: 2,
              }}
            />

            {!showRemittanceOption && (
              <>
                <Typography variant="body2" color="text.secondary" mb={1.5}>
                  Quick Recharge
                </Typography>

                <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                  {quickAmounts.map((amt) => (
                    <Button
                      key={amt}
                      variant="outlined"
                      onClick={() => setAmount(amt.toString())}
                      sx={{
                        borderRadius: "8px",
                        textTransform: "none",
                        borderColor: alpha(theme.palette.success.main, 0.3),
                        "&:hover": {
                          borderColor: theme.palette.success.main,
                          backgroundColor: alpha(
                            theme.palette.success.main,
                            0.05
                          ),
                        },
                      }}
                    >
                      ₹{amt}
                    </Button>
                  ))}
                </Box>
              </>
            )}

            <Divider sx={{ my: 2 }} />

            <Box
              sx={{
                backgroundColor: alpha(theme.palette.success.main, 0.05),
                borderRadius: "12px",
                p: 2,
                border: `1px solid ${alpha(theme.palette.success.main, 0.1)}`,
                mb: 2,
              }}
            >
              <Typography variant="body2" fontWeight={500} mb={1}>
                {showRemittanceOption
                  ? "Remittance amount to transfer:"
                  : "Amount to be credited:"}{" "}
                ₹{amount || "0"}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {showRemittanceOption
                  ? "This amount will be transferred from your remittance balance"
                  : "Your wallet will be recharged immediately after payment"}
              </Typography>
            </Box>

            {!showRemittanceOption && (
              <Button
                fullWidth
                variant="text"
                color="primary"
                startIcon={<PiArrowsLeftRightBold />}
                onClick={() => setShowRemittanceOption(true)}
                sx={{
                  textTransform: "none",
                  justifyContent: "flex-start",
                  pl: 1,
                  mb: 1,
                }}
              >
                Recharge from Remittance
              </Button>
            )}
          </Box>
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 3,
            justifyContent: "space-between",
          }}
        >
          {showRemittanceOption && (
            <Button
              onClick={() => setShowRemittanceOption(false)}
              sx={{
                color: "text.secondary",
              }}
            >
              Back
            </Button>
          )}
          <Button
            onClick={handleClose}
            sx={{
              color: "text.secondary",
              "&:hover": {
                backgroundColor: alpha(theme.palette.text.secondary, 0.05),
              },
              visibility: showRemittanceOption ? "hidden" : "visible",
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="success"
            onClick={
              showRemittanceOption ? handleRemittanceRecharge : handleRecharge
            }
            disabled={!amount}
            sx={{
              borderRadius: "12px",
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              py: 1,
              minWidth: "120px",
              boxShadow: `0 4px 12px ${alpha(theme.palette.success.main, 0.2)}`,
              "&:hover": {
                boxShadow: `0 6px 16px ${alpha(
                  theme.palette.success.main,
                  0.3
                )}`,
                backgroundColor: theme.palette.success.dark,
              },
              "&:disabled": {
                backgroundColor: alpha(theme.palette.success.main, 0.5),
              },
            }}
          >
            {showRemittanceOption ? "Transfer Funds" : "Proceed to Pay"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default RechargeWalletPopup;
