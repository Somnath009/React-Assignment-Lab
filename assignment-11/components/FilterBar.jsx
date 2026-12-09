import React from 'react';
import {
  Paper,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Typography
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { ORDER_CATEGORIES, ORDER_STATUSES } from '../data/ordersData';

export default function FilterBar({
  datePreset,
  onDatePresetChange,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  onReset
}) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2.25,
        background: 'rgba(30, 41, 59, 0.6)',
        borderColor: 'rgba(255, 255, 255, 0.09)',
        borderRadius: 3
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        gap={1}
        mb={2}
      >
        <Stack direction="row" alignItems="center" gap={1}>
          <FilterListIcon color="primary" fontSize="small" />
          <Typography variant="subtitle1" fontWeight={700}>
            Filter Orders &amp; Analytics
          </Typography>
        </Stack>

        <Button
          variant="outlined"
          size="small"
          startIcon={<RestartAltIcon />}
          onClick={onReset}
        >
          Reset Filters
        </Button>
      </Stack>

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} flexWrap="wrap">
        <FormControl size="small" sx={{ minWidth: 165, flex: 1 }}>
          <InputLabel id="a11-date-preset-label">Date Range</InputLabel>
          <Select
            labelId="a11-date-preset-label"
            label="Date Range"
            value={datePreset}
            onChange={(e) => onDatePresetChange(e.target.value)}
          >
            <MenuItem value="7">Last 7 Days</MenuItem>
            <MenuItem value="30">Last 30 Days</MenuItem>
            <MenuItem value="90">Last 90 Days</MenuItem>
            <MenuItem value="ALL">All Time</MenuItem>
            <MenuItem value="CUSTOM">Custom Range</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="Start Date"
          type="date"
          size="small"
          value={startDate}
          onChange={(e) => {
            onDatePresetChange('CUSTOM');
            onStartDateChange(e.target.value);
          }}
          slotProps={{ inputLabel: { shrink: true } }}
          sx={{ minWidth: 155, flex: 1 }}
        />

        <TextField
          label="End Date"
          type="date"
          size="small"
          value={endDate}
          onChange={(e) => {
            onDatePresetChange('CUSTOM');
            onEndDateChange(e.target.value);
          }}
          slotProps={{ inputLabel: { shrink: true } }}
          sx={{ minWidth: 155, flex: 1 }}
        />

        <FormControl size="small" sx={{ minWidth: 165, flex: 1 }}>
          <InputLabel id="a11-cat-label">Category</InputLabel>
          <Select
            labelId="a11-cat-label"
            label="Category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <MenuItem value="All">All Categories</MenuItem>
            {ORDER_CATEGORIES.map((cat) => (
              <MenuItem key={cat} value={cat}>{cat}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 165, flex: 1 }}>
          <InputLabel id="a11-status-label">Order Status</InputLabel>
          <Select
            labelId="a11-status-label"
            label="Order Status"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <MenuItem value="All">All Statuses</MenuItem>
            {ORDER_STATUSES.map((st) => (
              <MenuItem key={st} value={st}>{st}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
    </Paper>
  );
}
