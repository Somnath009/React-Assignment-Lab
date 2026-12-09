import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line
} from 'recharts';
import { CATEGORY_COLORS, formatCurrency } from '../data/initialTransactions';

const tooltipStyle = {
  backgroundColor: '#0f172a',
  border: '1px solid rgba(255,255,255,0.14)',
  borderRadius: '10px',
  color: '#f8fafc',
  fontSize: '0.85rem'
};

export default function ExpenseCharts({ categoryData, monthlyBarData, dailyTrendData, selectedMonthLabel }) {
  return (
    <section aria-label="Expense Analytics Charts" className="a8-charts-grid">
      {/* 1. Pie Chart for Expenses by Category */}
      <article className="a8-panel a8-chart-card">
        <div className="a8-chart-header">
          <h3>Expenses by Category</h3>
          <span className="a8-badge">{selectedMonthLabel}</span>
        </div>
        {categoryData.length === 0 ? (
          <div className="a8-empty-chart">No expense entries for this selection.</div>
        ) : (
          <div className="a8-chart-box">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={92}
                  paddingAngle={3}
                >
                  {categoryData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={CATEGORY_COLORS[entry.name] || '#38bdf8'}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={tooltipStyle}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Legend wrapperStyle={{ fontSize: '0.78rem', color: '#cbd5e1' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </article>

      {/* 2. Bar Chart for Income vs Expense */}
      <article className="a8-panel a8-chart-card">
        <div className="a8-chart-header">
          <h3>Income vs Expense</h3>
          <span className="a8-badge">Monthly Breakdown</span>
        </div>
        {monthlyBarData.length === 0 ? (
          <div className="a8-empty-chart">Add transactions to compare Income vs Expense.</div>
        ) : (
          <div className="a8-chart-box">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyBarData} margin={{ top: 10, right: 12, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={tooltipStyle}
                />
                <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                <Bar dataKey="income" name="Income" fill="#34d399" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expense" name="Expense" fill="#fb7185" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </article>

      {/* 3. Line Chart for Per Day Expenses Trend */}
      <article className="a8-panel a8-chart-card a8-chart-wide">
        <div className="a8-chart-header">
          <h3>Per-Day Expenses Trend</h3>
          <span className="a8-badge">{selectedMonthLabel}</span>
        </div>
        {dailyTrendData.length === 0 ? (
          <div className="a8-empty-chart">No daily expense points available for the selected filter.</div>
        ) : (
          <div className="a8-chart-box">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={dailyTrendData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={tooltipStyle}
                />
                <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                <Line
                  type="monotone"
                  dataKey="expense"
                  name="Daily Expense"
                  stroke="#38bdf8"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#38bdf8', strokeWidth: 2, stroke: '#0f172a' }}
                  activeDot={{ r: 6, fill: '#818cf8' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </article>
    </section>
  );
}
