import React from 'react';
import {
  Box,
  Card,
  CardHeader,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  useTheme
} from '@mui/material';
import { styled } from '@mui/material/styles';

const CourierStatusTable = () => {
  const theme = useTheme();
  
  // Sample data - replace with your actual data
  const courierData = [
    {
      courier: 'FedEx',
      total: 1245,
      unshipped: 120,
      pendingPickup: 85,
      inTransit: 215,
      delivered: 980,
      rto: 50
    },
    {
      courier: 'DHL',
      total: 980,
      unshipped: 80,
      pendingPickup: 65,
      inTransit: 180,
      delivered: 750,
      rto: 35
    },
    {
      courier: 'UPS',
      total: 750,
      unshipped: 60,
      pendingPickup: 45,
      inTransit: 150,
      delivered: 600,
      rto: 25
    },
    {
      courier: 'FedEx',
      total: 1245,
      unshipped: 120,
      pendingPickup: 85,
      inTransit: 215,
      delivered: 980,
      rto: 50
    },
    {
      courier: 'DHL',
      total: 980,
      unshipped: 80,
      pendingPickup: 65,
      inTransit: 180,
      delivered: 750,
      rto: 35
    },
    {
      courier: 'UPS',
      total: 750,
      unshipped: 60,
      pendingPickup: 45,
      inTransit: 150,
      delivered: 600,
      rto: 25
    },
    {
      courier: 'FedEx',
      total: 1245,
      unshipped: 120,
      pendingPickup: 85,
      inTransit: 215,
      delivered: 980,
      rto: 50
    },
    {
      courier: 'DHL',
      total: 980,
      unshipped: 80,
      pendingPickup: 65,
      inTransit: 180,
      delivered: 750,
      rto: 35
    },
    {
      courier: 'UPS',
      total: 750,
      unshipped: 60,
      pendingPickup: 45,
      inTransit: 150,
      delivered: 600,
      rto: 25
    },
    {
      courier: 'FedEx',
      total: 1245,
      unshipped: 120,
      pendingPickup: 85,
      inTransit: 215,
      delivered: 980,
      rto: 50
    },
    {
      courier: 'DHL',
      total: 980,
      unshipped: 80,
      pendingPickup: 65,
      inTransit: 180,
      delivered: 750,
      rto: 35
    },
    {
      courier: 'UPS',
      total: 750,
      unshipped: 60,
      pendingPickup: 45,
      inTransit: 150,
      delivered: 600,
      rto: 25
    },
    {
      courier: 'FedEx',
      total: 1245,
      unshipped: 120,
      pendingPickup: 85,
      inTransit: 215,
      delivered: 980,
      rto: 50
    },
    {
      courier: 'DHL',
      total: 980,
      unshipped: 80,
      pendingPickup: 65,
      inTransit: 180,
      delivered: 750,
      rto: 35
    },
    {
      courier: 'UPS',
      total: 750,
      unshipped: 60,
      pendingPickup: 45,
      inTransit: 150,
      delivered: 600,
      rto: 25
    },
    {
      courier: 'FedEx',
      total: 1245,
      unshipped: 120,
      pendingPickup: 85,
      inTransit: 215,
      delivered: 980,
      rto: 50
    },
    {
      courier: 'DHL',
      total: 980,
      unshipped: 80,
      pendingPickup: 65,
      inTransit: 180,
      delivered: 750,
      rto: 35
    },
    {
      courier: 'UPS',
      total: 750,
      unshipped: 60,
      pendingPickup: 45,
      inTransit: 150,
      delivered: 600,
      rto: 25
    },
    {
      courier: 'FedEx',
      total: 1245,
      unshipped: 120,
      pendingPickup: 85,
      inTransit: 215,
      delivered: 980,
      rto: 50
    },
    {
      courier: 'DHL',
      total: 980,
      unshipped: 80,
      pendingPickup: 65,
      inTransit: 180,
      delivered: 750,
      rto: 35
    },
    {
      courier: 'UPS',
      total: 750,
      unshipped: 60,
      pendingPickup: 45,
      inTransit: 150,
      delivered: 600,
      rto: 25
    },
    {
      courier: 'FedEx',
      total: 1245,
      unshipped: 120,
      pendingPickup: 85,
      inTransit: 215,
      delivered: 980,
      rto: 50
    },
    {
      courier: 'DHL',
      total: 980,
      unshipped: 80,
      pendingPickup: 65,
      inTransit: 180,
      delivered: 750,
      rto: 35
    },
    {
      courier: 'UPS',
      total: 750,
      unshipped: 60,
      pendingPickup: 45,
      inTransit: 150,
      delivered: 600,
      rto: 25
    },
    // Add more couriers as needed
  ];

  const StatusCell = styled(TableCell)(({ theme }) => ({
    fontWeight: 600,
    padding: '12px 16px',
    [theme.breakpoints.down('sm')]: {
      padding: '8px 12px'
    }
  }));

  const HeaderCell = styled(TableCell)(({ theme }) => ({
    fontWeight: 700,
    backgroundColor: theme.palette.grey[100],
    color: theme.palette.text.primary,
    position: 'sticky',
    top: 0,
    zIndex: 2
  }));

  return (
    <Card sx={{ height: '100%', boxShadow: theme.shadows[3] }}>
      <CardHeader
        title="Courier Wise Status"
        sx={{
          backgroundColor: theme.palette.grey[800],
          color: theme.palette.common.white,
          py: 2
        }}
        titleTypographyProps={{ variant: 'h6' }}
      />
      <Divider />
      <TableContainer 
        component={Paper} 
        sx={{ 
          maxHeight: 330,
          overflow: 'auto',
          '&::-webkit-scrollbar': {
            width: '6px',
            height: '6px'
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: theme.palette.grey[400],
            borderRadius: '4px'
          }
        }}
      >
        <Table stickyHeader aria-label="courier status table">
          <TableHead>
            <TableRow>
              <HeaderCell sx={{ minWidth: 150 }}>Courier</HeaderCell>
              <HeaderCell align="center">Total</HeaderCell>
              <HeaderCell align="center">Unshipped</HeaderCell>
              <HeaderCell align="center">Pending Pickup</HeaderCell>
              <HeaderCell align="center">In Transit</HeaderCell>
              <HeaderCell align="center">Delivered</HeaderCell>
              <HeaderCell align="center">RTO</HeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {courierData.length > 0 ? (
              courierData.map((row, index) => (
                <TableRow 
                  key={index}
                  hover
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <StatusCell component="th" scope="row">
                    {row.courier}
                  </StatusCell>
                  <StatusCell align="center">{row.total}</StatusCell>
                  <StatusCell align="center" sx={{ color: theme.palette.warning.main }}>
                    {row.unshipped}
                  </StatusCell>
                  <StatusCell align="center" sx={{ color: theme.palette.info.main }}>
                    {row.pendingPickup}
                  </StatusCell>
                  <StatusCell align="center" sx={{ color: theme.palette.primary.main }}>
                    {row.inTransit}
                  </StatusCell>
                  <StatusCell align="center" sx={{ color: theme.palette.success.main }}>
                    {row.delivered}
                  </StatusCell>
                  <StatusCell align="center" sx={{ color: theme.palette.error.main }}>
                    {row.rto}
                  </StatusCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  <Typography variant="body1" color="textSecondary">
                    No data to display
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
};

export default CourierStatusTable;