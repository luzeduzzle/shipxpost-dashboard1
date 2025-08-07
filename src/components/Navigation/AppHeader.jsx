import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiSearch,
  FiSun,
  FiMoon,
  FiUser,
  FiChevronDown,
  FiLogOut,
  FiCreditCard,
} from "react-icons/fi";
import {
  Box,
  IconButton,
  InputBase,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Typography,
  Divider,
  Tooltip,
  useMediaQuery,
  useTheme,
  alpha,
  Select,
  FormControl,
  OutlinedInput,
} from "@mui/material";
import { PiNoteFill, PiCurrencyDollarBold } from "react-icons/pi";
import { FaGift, FaCrown, FaRegBell } from "react-icons/fa";
import { RiKeyboardBoxFill } from "react-icons/ri";
import { FaNoteSticky } from "react-icons/fa6";
import { ArrowDropDown as ArrowDropDownIcon } from "@mui/icons-material";
import RechargeWalletPopup from "./RechargeWalletPopup";
import { GrMoney } from "react-icons/gr";

const AppHeader = ({ onMenuClick, themeMode, setThemeMode }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [shipment, setShipment] = useState("");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const open = Boolean(anchorEl);
  const [walletBalance, setWalletBalance] = useState(1234.0); // Initial balance
  const [lastRechargeAmount, setLastRechargeAmount] = useState(0); // Track last recharge

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const toggleTheme = () =>
    setThemeMode(themeMode === "dark" ? "light" : "dark");
  const handleShipmentChange = (event) => setShipment(event.target.value);

  const handleRecharge = (amount) => {
    setWalletBalance((prev) => prev + amount); // Update wallet balance
    setLastRechargeAmount(amount); // Store last recharge amount
    setTimeout(() => setLastRechargeAmount(0), 3000); // Reset after 3 sec
  };

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          p: { xs: 1.2, sm: 1.8 },
          borderRadius: "14px",
          backgroundColor: alpha(theme.palette.background.paper, 0.98),
          backdropFilter: "blur(12px)",
          boxShadow: scrolled
            ? `0 6px 30px ${alpha(theme.palette.primary.main, 0.1)}`
            : `0 4px 16px ${alpha(theme.palette.primary.main, 0.05)}`,
          position: "sticky",
          top: 8,
          zIndex: 1300,
          mx: { xs: 1, sm: 2 },
          mb: 3,
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          border: `1px solid ${alpha(theme.palette.divider, 0.15)}`,
          "&:hover": {
            boxShadow: `0 10px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
          },
        }}
      >
        {/* Left Section - Menu and Search */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Tooltip title="Toggle sidebar" arrow>
            <IconButton
              onClick={onMenuClick}
              sx={{
                color: "text.primary",
                "&:hover": {
                  backgroundColor: alpha(theme.palette.primary.main, 0.08),
                },
              }}
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <FiMenu style={{ fontSize: "1.2rem" }} />
              </motion.div>
            </IconButton>
          </Tooltip>

          <Tooltip
            title={
              themeMode === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            arrow
          >
            <IconButton
              onClick={toggleTheme}
              sx={{
                color: "text.primary",
                p: 1.2,
                "&:hover": {
                  backgroundColor: alpha(
                    themeMode === "dark"
                      ? theme.palette.warning.light
                      : theme.palette.info.light,
                    0.15
                  ),
                },
              }}
            >
              <motion.div
                animate={{ rotate: themeMode === "dark" ? 20 : 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 500 }}
                key={themeMode}
              >
                {themeMode === "dark" ? (
                  <FiSun
                    style={{
                      color: alpha(theme.palette.warning.main, 0.9),
                      fontSize: "1.2rem",
                    }}
                  />
                ) : (
                  <FiMoon
                    style={{
                      color: alpha(theme.palette.info.main, 0.9),
                      fontSize: "1.2rem",
                    }}
                  />
                )}
              </motion.div>
            </IconButton>
          </Tooltip>
        </Box>

        {/* Right Section - Theme, Notifications and Profile */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Theme Toggle */}

          <FormControl sx={{ minWidth: 180 }} size="small">
            <Select
              value={shipment}
              onChange={handleShipmentChange}
              displayEmpty
              input={<OutlinedInput />}
              IconComponent={ArrowDropDownIcon}
              sx={{
                borderRadius: "12px",
                backgroundColor: alpha(theme.palette.background.default, 0.6),
                "& .MuiSelect-select": {
                  py: 1,
                  px: 2,
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    mt: 1,
                    borderRadius: "12px",
                    boxShadow: `0 8px 24px ${alpha(
                      theme.palette.primary.main,
                      0.15
                    )}`,
                    "& .MuiMenuItem-root": {
                      px: 2,
                      py: 1,
                    },
                  },
                },
              }}
            >
              <Menu value="" disabled>
                Select Shipment
              </Menu>
              <MenuItem value="overnight">Shipment(B2C)</MenuItem>
              <MenuItem value="overnight">NDR</MenuItem>
              <MenuItem value="overnight">Wallet Transactions</MenuItem>
              <MenuItem value="overnight">Shipping Charges</MenuItem>
              <MenuItem value="overnight">Weight Dispute</MenuItem>
              <MenuItem value="overnight">Shipment(B2B)</MenuItem>
            </Select>
          </FormControl>
          <motion.div
            animate={{
              width: searchFocused && !isMobile ? 360 : 280,
            }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            <Box
              sx={{
                position: "relative",
                borderRadius: "12px",
                backgroundColor: searchFocused
                  ? alpha(theme.palette.background.paper, 1)
                  : alpha(theme.palette.background.default, 0.6),
                display: "flex",
                alignItems: "center",
                px: 2,
                py: 0.8,
                border: `1px solid ${
                  searchFocused
                    ? alpha(theme.palette.primary.main, 0.5)
                    : "transparent"
                }`,
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                boxShadow: searchFocused
                  ? `0 0 0 4px ${alpha(theme.palette.primary.main, 0.15)}`
                  : "none",
              }}
            >
              <FiSearch
                style={{
                  color: searchFocused
                    ? theme.palette.primary.main
                    : alpha(theme.palette.text.secondary, 0.8),
                  marginRight: "12px",
                  flexShrink: 0,
                  fontSize: "1.1rem",
                }}
              />
              <InputBase
                placeholder="Search shipments, customers..."
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                sx={{
                  color: "text.primary",
                  width: "100%",
                  fontSize: "0.95rem",
                  "& input::placeholder": {
                    color: alpha(theme.palette.text.secondary, 0.8),
                    fontSize: "0.9rem",
                  },
                }}
              />
              {!searchFocused && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      borderRadius: "6px",
                      px: 1,
                      py: 0.4,
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      letterSpacing: "0.5px",
                      color: theme.palette.primary.main,
                      border: `1px solid ${alpha(
                        theme.palette.primary.main,
                        0.15
                      )}`,
                    }}
                  >
                    ⌘K
                  </Box>
                </motion.div>
              )}
            </Box>
          </motion.div>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              backgroundColor: alpha(theme.palette.background.default, 0.6),
              borderRadius: "12px",
              px: 2,
              py: 0.8,
              position: "relative",
            }}
          >
            <PiCurrencyDollarBold
              style={{
                color: theme.palette.success.main,
                fontSize: "1.2rem",
              }}
            />
            <Typography variant="body2" fontWeight={600}>
              ₹{walletBalance.toFixed(2)}
            </Typography>

            {/* Show "+₹X" when recharge happens */}
            <AnimatePresence>
              {lastRechargeAmount > 0 && (
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    color: theme.palette.success.main,
                    fontWeight: 600,
                    marginLeft: "8px",
                  }}
                >
                  +₹{lastRechargeAmount.toFixed(2)}
                </motion.span>
              )}
            </AnimatePresence>

            <RechargeWalletPopup onRecharge={handleRecharge} />
          </Box>

          {/* User Profile */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 0.8,
                pl: 1.2,
                borderRadius: "12px",
                cursor: "pointer",
                "&:hover": {
                  backgroundColor: alpha(theme.palette.primary.main, 0.08),
                },
                transition: "all 0.2s ease",
              }}
              onClick={handleProfileMenuOpen}
            >
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  fontWeight: 600,
                  boxShadow: `0 2px 12px ${alpha(
                    theme.palette.primary.main,
                    0.3
                  )}`,
                }}
              >
                JD
              </Avatar>
              {!isMobile && (
                <Box sx={{ textAlign: "left", mr: 1 }}>
                  <Typography
                    variant="subtitle2"
                    fontWeight={600}
                    fontSize="0.85rem"
                  >
                    John Doe
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    fontSize="0.7rem"
                    sx={{ display: "block" }}
                  >
                    Admin
                  </Typography>
                </Box>
              )}
              <FiChevronDown
                style={{
                  color: "text.secondary",
                  transition: "transform 0.3s ease",
                  transform: open ? "rotate(180deg)" : "rotate(0)",
                  fontSize: "1.1rem",
                }}
              />
            </Box>
          </motion.div>
        </Box>

        {/* Profile Menu */}
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
          PaperProps={{
            elevation: 0,
            sx: {
              width: 300,
              overflow: "visible",
              filter: "drop-shadow(0px 10px 30px rgba(0,0,0,0.2))",
              mt: 1.8,
              borderRadius: "16px",
              border: `1px solid ${alpha(theme.palette.divider, 0.15)}`,
              py: 0.5,
              "&:before": {
                content: '""',
                display: "block",
                position: "absolute",
                top: 0,
                right: 16,
                width: 12,
                height: 12,
                bgcolor: "background.paper",
                transform: "translateY(-50%) rotate(45deg)",
                zIndex: 0,
                borderTop: `1px solid ${alpha(theme.palette.divider, 0.15)}`,
                borderLeft: `1px solid ${alpha(theme.palette.divider, 0.15)}`,
              },
              "& .MuiMenuItem-root": {
                py: 1.2,
                px: 2,
                fontSize: "0.9rem",
              },
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <Box sx={{ px: 2, py: 2, textAlign: "center" }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                fontWeight: 600,
                mx: "auto",
                mb: 1.8,
                boxShadow: `0 6px 24px ${alpha(
                  theme.palette.primary.main,
                  0.25
                )}`,
                border: `2px solid ${alpha(theme.palette.primary.light, 0.3)}`,
              }}
            >
              JD
            </Avatar>
            <Typography variant="subtitle1" fontWeight={700} fontSize="1.1rem">
              John Doe
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              fontSize="0.8rem"
              mt={0.5}
            >
              admin@example.com
            </Typography>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.main,
                px: 1.8,
                py: 0.6,
                borderRadius: "20px",
                mt: 1.5,
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.5px",
                border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              }}
            >
              <FaCrown style={{ marginRight: 8, fontSize: "0.9rem" }} /> PRO
              PLAN
            </Box>
          </Box>
          <Divider
            sx={{ my: 0.5, borderColor: alpha(theme.palette.divider, 0.1) }}
          />

          <MenuItem onClick={handleMenuClose}>
            <Box
              sx={{
                width: 26,
                height: 26,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1.8,
                color: theme.palette.primary.main,
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                borderRadius: "8px",
              }}
            >
              <FiUser size={16} />
            </Box>
            <Typography variant="body2" fontSize="0.9rem">
              My Profile
            </Typography>
          </MenuItem>

          <MenuItem onClick={handleMenuClose}>
            <Box
              sx={{
                width: 26,
                height: 26,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1.8,
                color: theme.palette.info.main,
                backgroundColor: alpha(theme.palette.info.main, 0.1),
                borderRadius: "8px",
              }}
            >
              <FiCreditCard size={16} />
            </Box>
            <Typography variant="body2" fontSize="0.9rem">
              Payment Methods
            </Typography>
          </MenuItem>

          <MenuItem onClick={handleMenuClose}>
            <Box
              sx={{
                width: 26,
                height: 26,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1.8,
                color: theme.palette.warning.main,
                backgroundColor: alpha(theme.palette.warning.main, 0.1),
                borderRadius: "8px",
              }}
            >
              <FaGift size={16} />
            </Box>
            <Typography variant="body2" fontSize="0.9rem">
              Refer & Earn
            </Typography>
          </MenuItem>

          <Divider
            sx={{ my: 0.5, borderColor: alpha(theme.palette.divider, 0.1) }}
          />

          <MenuItem onClick={handleMenuClose}>
            <Box
              sx={{
                width: 26,
                height: 26,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1.8,
                color: theme.palette.success.main,
                backgroundColor: alpha(theme.palette.success.main, 0.1),
                borderRadius: "8px",
              }}
            >
              <GrMoney size={16} />
            </Box>
            <Typography variant="body2" fontSize="0.9rem">
              Early COD
            </Typography>
          </MenuItem>

          <MenuItem onClick={handleMenuClose}>
            <Box
              sx={{
                width: 26,
                height: 26,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1.8,
                color: theme.palette.text.secondary,
                backgroundColor: alpha(theme.palette.text.secondary, 0.1),
                borderRadius: "8px",
              }}
            >
              <FaNoteSticky size={16} />
            </Box>
            <Typography variant="body2" fontSize="0.9rem">
              Terms & Conditions
            </Typography>
          </MenuItem>

          <MenuItem onClick={handleMenuClose}>
            <Box
              sx={{
                width: 26,
                height: 26,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1.8,
                color: theme.palette.secondary.main,
                backgroundColor: alpha(theme.palette.secondary.main, 0.1),
                borderRadius: "8px",
              }}
            >
              <RiKeyboardBoxFill size={16} />
            </Box>
            <Typography variant="body2" fontSize="0.9rem">
              Shortcuts
            </Typography>
          </MenuItem>

          <Divider
            sx={{ my: 0.5, borderColor: alpha(theme.palette.divider, 0.1) }}
          />

          <MenuItem onClick={handleMenuClose}>
            <Box
              sx={{
                width: 26,
                height: 26,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1.8,
                color: theme.palette.error.main,
                backgroundColor: alpha(theme.palette.error.main, 0.1),
                borderRadius: "8px",
              }}
            >
              <FiLogOut size={16} />
            </Box>
            <Typography variant="body2" color="error" fontSize="0.9rem">
              Sign Out
            </Typography>
          </MenuItem>
        </Menu>
      </Box>
    </motion.div>
  );
};

export default AppHeader;
