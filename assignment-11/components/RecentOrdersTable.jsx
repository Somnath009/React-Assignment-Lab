import React from 'react';
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Stack,
  Box
} from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import { STATUS_CONFIG, formatCurrency } from '../data/ordersData';

export default function RecentOrdersTable({ orders }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2.5,
        background: 'rgba(30, 41, 59, 0.65)',
        borderColor: 'rgba(255, 255, 255, 0.09)',
        borderRadius: 3
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Stack direction="row" alignItems="center" gap={1}>
          <ReceiptLongIcon color="primary" />
          <div>
            <Typography variant="h6" fontWeight={700}>
              Recent Orders ({orders.length})
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Live order stream with colored status indicators
            </Typography>
          </div>
        </Stack>
      </Stack>

      {orders.length === 0 ? (
        <Box
          sx={{
            p: 4,
            textAlign: 'center',
            border: '1px dashed rgba(255,255,255,0.14)',
            borderRadius: 2,
            color: 'text.secondary'
          }}
        >
          No orders match your selected Date Range, Category, or Status filters.
        </Box>
      ) : (
        <TableContainer sx={{ maxHeight: 420 }}>
          <Table stickyHeader size="small" aria-label="Recent orders table">
            <TableHead>
              <TableRow>
                <TableCell sx={{ bgcolor: '#0f172a', fontWeight: 700 }}>Order ID</TableCell>
                <TableCell sx={{ bgcolor: '#0f172a', fontWeight: 700 }}>Customer</TableCell>
                <TableCell sx={{ bgcolor: '#0f172a', fontWeight: 700 }}>Product</TableCell>
                <TableCell sx={{ bgcolor: '#0f172a', fontWeight: 700 }}>Category</TableCell>
                <TableCell sx={{ bgcolor: '#0f172a', fontWeight: 700 }}>Date</TableCell>
                <TableCell align="right" sx={{ bgcolor: '#0f172a', fontWeight: 700 }}>Units</TableCell>
                <TableCell align="right" sx={{ bgcolor: '#0f172a', fontWeight: 700 }}>Amount</TableCell>
                <TableCell align="center" sx={{ bgcolor: '#0f172a', fontWeight: 700 }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => {
                const st = STATUS_CONFIG[order.status] || STATUS_CONFIG.Pending;
                return (
                  <TableRow key={order.id} hover>
                    <TableCell sx={{ fontWeight: 700, color: '#38bdf8', whiteSpace: 'nowrap' }}>
                      {order.id}
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>
                        {order.customerName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {order.customerEmail}
                      </Typography>
                    </TableCell>
                    <TableCell>{order.product}</TableCell>
                    <TableCell>
                      <Chip
                        label={order.category}
                        size="small"
                        variant="outlined"
                        sx={{ borderColor: 'rgba(255,255,255,0.16)', fontSize: '0.74rem' }}
                      />
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap', color: 'text.secondary' }}>
                      {order.date}
                    </TableCell>
                    <TableCell align="right">{order.itemsSold}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {formatCurrency(order.amount)}
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={order.status}
                        size="small"
                        icon={
                          <Box
                            component="span"
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              bgcolor: st.color,
                              ml: 1
                            }}
                          />
                        }
                        sx={{
                          bgcolor: st.bg,
                          color: st.color,
                          border: `1px solid ${st.border}`,
                          fontWeight: 700,
                          minWidth: 108
                        }}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
}
