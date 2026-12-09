import React, { useState, useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Box, Container, Typography, Stack, Chip } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { INITIAL_ORDERS, ORDER_STATUSES, formatCurrency } from './data/ordersData';
import KpiWidgets from './components/KpiWidgets';
import FilterBar from './components/FilterBar';
import DashboardCharts from './components/DashboardCharts';
import RecentOrdersTable from './components/RecentOrdersTable';
import './styles.css';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#38bdf8' },
    secondary: { main: '#818cf8' },
    background: {
      default: '#080d1a',
      paper: '#0f172a'
    },
    text: {
      primary: '#f8fafc',
      secondary: '#94a3b8'
    }
  },
  typography: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
  }
});

function getDateWindow(daysBack) {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - Number(daysBack));
  return {
    start: start.toISOString().split('T')[0],
    end: end.toISOString().split('T')[0]
  };
}

export default function Assignment11App() {
  const [datePreset, setDatePreset] = useState('ALL');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');

  const handleDatePresetChange = (nextPreset) => {
    setDatePreset(nextPreset);
    if (nextPreset === 'ALL') {
      setStartDate('');
      setEndDate('');
    } else if (nextPreset !== 'CUSTOM') {
      const win = getDateWindow(nextPreset);
      setStartDate(win.start);
      setEndDate(win.end);
    }
  };

  const handleReset = () => {
    setDatePreset('ALL');
    setStartDate('');
    setEndDate('');
    setCategory('All');
    setStatus('All');
  };

  const filteredOrders = useMemo(() => {
    return INITIAL_ORDERS.filter((order) => {
      if (category !== 'All' && order.category !== category) return false;
      if (status !== 'All' && order.status !== status) return false;
      if (startDate && order.date < startDate) return false;
      if (endDate && order.date > endDate) return false;
      return true;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }, [category, status, startDate, endDate]);

  const metrics = useMemo(() => {
    let revenue = 0;
    let salesUnits = 0;
    let completedCount = 0;
    let activeOrders = 0;
    const customerSet = new Set();

    for (const order of filteredOrders) {
      customerSet.add(order.customerId);
      if (order.status !== 'Cancelled') {
        revenue += order.amount;
        salesUnits += order.itemsSold;
      }
      if (order.status === 'Completed') completedCount += 1;
      if (order.status === 'Processing' || order.status === 'Pending') activeOrders += 1;
    }

    const totalOrders = filteredOrders.length;
    const nonCancelledCount = filteredOrders.filter((o) => o.status !== 'Cancelled').length;
    const avgOrderValue = nonCancelledCount > 0 ? formatCurrency(revenue / nonCancelledCount) : '$0';

    return {
      revenue,
      salesUnits,
      totalOrders,
      uniqueCustomers: customerSet.size,
      completedCount,
      activeOrders,
      avgOrderValue
    };
  }, [filteredOrders]);

  const trendData = useMemo(() => {
    const map = {};
    for (const order of filteredOrders) {
      if (!map[order.date]) {
        map[order.date] = { rawDate: order.date, date: order.date.slice(5), revenue: 0, sales: 0 };
      }
      if (order.status !== 'Cancelled') {
        map[order.date].revenue += order.amount;
        map[order.date].sales += order.itemsSold;
      }
    }
    return Object.values(map).sort((a, b) => a.rawDate.localeCompare(b.rawDate));
  }, [filteredOrders]);

  const statusData = useMemo(() => {
    const counts = {};
    for (const st of ORDER_STATUSES) counts[st] = 0;
    for (const order of filteredOrders) {
      counts[order.status] = (counts[order.status] || 0) + 1;
    }
    return ORDER_STATUSES.map((name) => ({ name, value: counts[name] })).filter((d) => d.value > 0);
  }, [filteredOrders]);

  return (
    <ThemeProvider theme={darkTheme}>
      <Box className="a11-container">
        <Box className="a11-header">
          <Container maxWidth="xl">
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
              gap={2}
            >
              <div>
                <Chip
                  icon={<DashboardIcon sx={{ fontSize: 16 }} />}
                  label="Assignment 11 · Material UI + Recharts"
                  size="small"
                  sx={{
                    mb: 1.2,
                    bgcolor: 'rgba(56, 189, 248, 0.14)',
                    color: '#38bdf8',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    fontWeight: 700
                  }}
                />
                <Typography variant="h4" fontWeight={800} className="a11-title">
                  Order Management Analytics Dashboard
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={0.5}>
                  Monitor Revenue, Sales, Orders, Customers, and Recent Orders with interactive Date Range, Category, and Status filtering.
                </Typography>
              </div>
            </Stack>
          </Container>
        </Box>

        <Container maxWidth="xl" sx={{ mt: 3 }}>
          <Stack spacing={3}>
            <FilterBar
              datePreset={datePreset}
              onDatePresetChange={handleDatePresetChange}
              startDate={startDate}
              endDate={endDate}
              onStartDateChange={setStartDate}
              onEndDateChange={setEndDate}
              category={category}
              onCategoryChange={setCategory}
              status={status}
              onStatusChange={setStatus}
              onReset={handleReset}
            />

            <KpiWidgets metrics={metrics} />

            <DashboardCharts trendData={trendData} statusData={statusData} />

            <RecentOrdersTable orders={filteredOrders} />
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
