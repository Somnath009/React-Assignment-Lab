import React from 'react';
import { Grid, Paper, Typography, Box, Stack, Chip } from '@mui/material';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { STATUS_CONFIG, ORDER_STATUSES, formatCurrency } from '../data/ordersData';

const tooltipStyle = {
  backgroundColor: '#0f172a',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: '10px',
  color: '#f8fafc',
  fontSize: '0.85rem'
};

export default function DashboardCharts({ trendData, statusData }) {
  return (
    <Grid container spacing={2.5}>
      {/* Revenue & Sales Trend -> Line Chart */}
      <Grid size={{ xs: 12, lg: 7 }}>
        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            height: '100%',
            background: 'rgba(30, 41, 59, 0.65)',
            borderColor: 'rgba(255, 255, 255, 0.09)',
            borderRadius: 3
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
            <div>
              <Typography variant="h6" fontWeight={700}>
                Revenue / Sales Trend
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Daily revenue ($) and sales value comparison across selected period
              </Typography>
            </div>
            <Chip label="Line Chart" size="small" color="primary" variant="outlined" />
          </Stack>

          {trendData.length === 0 ? (
            <Box
              sx={{
                height: 290,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px dashed rgba(255,255,255,0.14)',
                borderRadius: 2,
                color: 'text.secondary'
              }}
            >
              No orders in the selected filters to plot trend.
            </Box>
          ) : (
            <Box sx={{ width: '100%', height: 295 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 10, right: 16, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                  <YAxis yAxisId="left" stroke="#10b981" fontSize={12} tickFormatter={(v) => `$${v}`} />
                  <YAxis yAxisId="right" orientation="right" stroke="#38bdf8" fontSize={12} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(val, name) =>
                      name === 'Revenue' ? formatCurrency(val) : `${val} units`
                    }
                  />
                  <Legend wrapperStyle={{ fontSize: '0.82rem' }} />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 4, fill: '#10b981' }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="sales"
                    name="Sales (Units)"
                    stroke="#38bdf8"
                    strokeWidth={3}
                    dot={{ r: 4, fill: '#38bdf8' }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          )}
        </Paper>
      </Grid>

      {/* Order Status -> Pie Chart */}
      <Grid size={{ xs: 12, lg: 5 }}>
        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            height: '100%',
            background: 'rgba(30, 41, 59, 0.65)',
            borderColor: 'rgba(255, 255, 255, 0.09)',
            borderRadius: 3
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
            <div>
              <Typography variant="h6" fontWeight={700}>
                Order Status Breakdown
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Distribution across Completed, Processing, Pending &amp; Cancelled
              </Typography>
            </div>
            <Chip label="Pie Chart" size="small" color="secondary" variant="outlined" />
          </Stack>

          <Stack direction="row" flexWrap="wrap" gap={0.75} mb={1}>
            {ORDER_STATUSES.map((st) => {
              const cfg = STATUS_CONFIG[st];
              return (
                <Chip
                  key={st}
                  size="small"
                  label={st}
                  icon={
                    <Box
                      component="span"
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        bgcolor: cfg.color,
                        ml: 1
                      }}
                    />
                  }
                  sx={{
                    bgcolor: cfg.bg,
                    color: cfg.color,
                    border: `1px solid ${cfg.border}`,
                    fontWeight: 700,
                    fontSize: '0.72rem'
                  }}
                />
              );
            })}
          </Stack>

          {statusData.length === 0 ? (
            <Box
              sx={{
                height: 250,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px dashed rgba(255,255,255,0.14)',
                borderRadius: 2,
                color: 'text.secondary'
              }}
            >
              No orders match the active filters.
            </Box>
          ) : (
            <Box sx={{ width: '100%', height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={88}
                    paddingAngle={4}
                  >
                    {statusData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={STATUS_CONFIG[entry.name]?.color || '#94a3b8'}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    itemStyle={{ color: '#f8fafc' }}
                    formatter={(val, name) => [`${val} orders`, name]}
                  />
                  <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
}
