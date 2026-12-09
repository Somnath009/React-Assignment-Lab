import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Stack, Chip } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import { formatCurrency } from '../data/ordersData';

export default function KpiWidgets({ metrics }) {
  const widgets = [
    {
      key: 'revenue',
      label: 'Revenue',
      value: formatCurrency(metrics.revenue),
      sub: `${metrics.completedCount} completed orders`,
      badge: 'Gross Revenue',
      color: '#10b981',
      icon: <AttachMoneyIcon />
    },
    {
      key: 'sales',
      label: 'Sales',
      value: `${metrics.salesUnits.toLocaleString()} units`,
      sub: `Avg ${metrics.avgOrderValue} / order`,
      badge: 'Units Sold',
      color: '#38bdf8',
      icon: <TrendingUpIcon />
    },
    {
      key: 'orders',
      label: 'Orders',
      value: metrics.totalOrders.toLocaleString(),
      sub: `${metrics.activeOrders} active in pipeline`,
      badge: 'Total Orders',
      color: '#818cf8',
      icon: <ShoppingBagIcon />
    },
    {
      key: 'customers',
      label: 'Customers',
      value: metrics.uniqueCustomers.toLocaleString(),
      sub: 'Unique active buyers',
      badge: 'Customer Base',
      color: '#f59e0b',
      icon: <PeopleAltIcon />
    }
  ];

  return (
    <Grid container spacing={2.5}>
      {widgets.map((w) => (
        <Grid key={w.key} size={{ xs: 12, sm: 6, lg: 3 }}>
          <Card
            variant="outlined"
            sx={{
              height: '100%',
              background: 'rgba(30, 41, 59, 0.65)',
              borderColor: 'rgba(255, 255, 255, 0.09)',
              borderRadius: 3,
              backdropFilter: 'blur(12px)'
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={700}>
                  {w.label}
                </Typography>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: `${w.color}22`,
                    color: w.color
                  }}
                >
                  {w.icon}
                </Box>
              </Stack>

              <Typography variant="h4" fontWeight={800} color="text.primary" gutterBottom>
                {w.value}
              </Typography>

              <Stack direction="row" justifyContent="space-between" alignItems="center" gap={1}>
                <Typography variant="caption" color="text.secondary">
                  {w.sub}
                </Typography>
                <Chip
                  label={w.badge}
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    bgcolor: `${w.color}1a`,
                    color: w.color,
                    border: `1px solid ${w.color}44`
                  }}
                />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
