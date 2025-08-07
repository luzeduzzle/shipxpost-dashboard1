import React from "react";
import {
  Box,
  Typography,
  useTheme,
  alpha,
  MenuItem,
  Select,
  FormControl,
  Tooltip,
} from "@mui/material";
import {
  FiTruck,
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
  FiRefreshCw,
  FiTrendingUp,
  FiTrendingDown,
  FiCalendar,
  FiDollarSign,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { FaExchangeAlt } from "react-icons/fa";

const StatsOverview = () => {
  const theme = useTheme();
  const [dateRange, setDateRange] = React.useState("7days");

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "text.primary",
            fontSize: "1.5rem",
          }}
        >
          Shipments Analytics Dashboard
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          {/* Date Filter */}
          <FormControl size="small">
            <Select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              sx={{
                borderRadius: "8px",
                backgroundColor: theme.palette.background.paper,
                minWidth: 180,
                "& .MuiSelect-select": {
                  py: 1,
                  display: "flex",
                  alignItems: "center",
                },
              }}
              startAdornment={
                <FiCalendar
                  size={16}
                  color={theme.palette.text.secondary}
                  style={{ marginRight: 8 }}
                />
              }
            >
              <MenuItem value="24hours">Last 24 Hours</MenuItem>
              <MenuItem value="7days">Last 7 Days</MenuItem>
              <MenuItem value="30days">Last 30 Days</MenuItem>
              <MenuItem value="custom">Custom Range</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Metrics Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(6, minmax(200px, 1fr))",
          },
          gap: 3,
          mb: 4,
        }}
      >
        <MetricCard
          icon={<FiTruck size={20} />}
          value="1,245"
          label="Total Shipments"
          trend={12.5}
          color={theme.palette.primary.main}
          tooltip="Total shipments processed"
        />
        <MetricCard
          icon={<FiCheckCircle size={20} />}
          value="980"
          label="Delivered"
          trend={8.2}
          color={theme.palette.success.main}
          tooltip="Successfully delivered shipments"
        />
        <MetricCard
          icon={<FiClock size={20} />}
          value="215"
          label="In Transit"
          trend={-3.4}
          color={theme.palette.warning.main}
          tooltip="Shipments currently in transit"
        />
        <MetricCard
          icon={<FiAlertCircle size={20} />}
          value="50"
          label="Delayed"
          trend={2.1}
          color={theme.palette.error.main}
          tooltip="Delayed shipments"
        />
        <MetricCard
          icon={<FiDollarSign size={20} />}
          value="₹42,580"
          label="Revenue"
          trend={18.7}
          color="#8B5CF6"
          tooltip="Total revenue generated"
        />
        <MetricCard
          icon={<FaExchangeAlt size={18} />}
          value="85"
          label="Returns"
          trend={-5.2}
          color="#EC4899"
          tooltip="Returned shipments"
        />
      </Box>
    </Box>
  );
};

// Metric Card Component
const MetricCard = ({ icon, value, label, trend, color, tooltip }) => {
  const theme = useTheme();

  return (
    <Tooltip title={tooltip} arrow>
      <motion.div
        whileHover={{ y: -5 }}
        style={{
          backgroundColor: theme.palette.background.paper,
          borderRadius: "12px",
          padding: "24px",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.05)",
          borderLeft: `4px solid ${color}`,
          height: "100%",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "10px",
              backgroundColor: alpha(color, 0.1),
              color: color,
              mr: 2,
              fontSize: "20px",
            }}
          >
            {icon}
          </Box>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 600,
              color: "text.primary",
            }}
          >
            {label}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "flex-end", gap: 1.5 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: "text.primary",
              lineHeight: 1,
            }}
          >
            {value}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 0.5,
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color:
                  trend > 0
                    ? theme.palette.success.main
                    : theme.palette.error.main,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                fontSize: "0.875rem",
              }}
            >
              {trend > 0 ? (
                <FiTrendingUp style={{ marginRight: 4 }} />
              ) : (
                <FiTrendingDown style={{ marginRight: 4 }} />
              )}
              {Math.abs(trend)}%
            </Typography>
          </Box>
        </Box>
      </motion.div>
    </Tooltip>
  );
};

export default StatsOverview;
