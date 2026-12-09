import React, { useState, useEffect, useMemo } from 'react';
import { Wallet, Calendar } from 'lucide-react';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  createInitialTransactions,
  exportTransactionsToCsv
} from './data/initialTransactions';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import ExpenseCharts from './components/ExpenseCharts';
import TransactionList from './components/TransactionList';
import './styles.css';

const STORAGE_KEY = 'a8_expense_tracker_transactions_v1';

function formatMonthLabel(ym) {
  if (ym === 'ALL') return 'All Months';
  const [y, m] = ym.split('-');
  const d = new Date(Number(y), Number(m) - 1, 1);
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function Assignment8App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to initial seed data if localStorage is unavailable or corrupted
    }
    return createInitialTransactions();
  });

  const [selectedMonth, setSelectedMonth] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      // Ignore storage quota errors
    }
  }, [transactions]);

  const availableMonths = useMemo(() => {
    const set = new Set(transactions.map((tx) => tx.date.slice(0, 7)));
    return Array.from(set).sort().reverse();
  }, [transactions]);

  const allCategories = useMemo(
    () => Array.from(new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])),
    []
  );

  // Transactions scoped by selected month (used for Monthly Summary & Pie/Line charts)
  const monthScopedTransactions = useMemo(() => {
    if (selectedMonth === 'ALL') return transactions;
    return transactions.filter((tx) => tx.date.startsWith(selectedMonth));
  }, [transactions, selectedMonth]);

  // Filtered list for table & CSV export
  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return monthScopedTransactions
      .filter((tx) => {
        if (categoryFilter !== 'All' && tx.category !== categoryFilter) return false;
        if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
        if (q) {
          const haystack = `${tx.title} ${tx.category} ${tx.notes || ''} ${tx.date}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [monthScopedTransactions, categoryFilter, typeFilter, searchQuery]);

  // Monthly Summary KPIs
  const summary = useMemo(() => {
    let totalIncome = 0;
    let totalExpense = 0;
    let incomeCount = 0;
    let expenseCount = 0;
    const categoryTotals = {};

    for (const tx of monthScopedTransactions) {
      if (tx.type === 'income') {
        totalIncome += tx.amount;
        incomeCount += 1;
      } else {
        totalExpense += tx.amount;
        expenseCount += 1;
        categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + tx.amount;
      }
    }

    let topCategory = { name: '', amount: 0 };
    for (const [name, amount] of Object.entries(categoryTotals)) {
      if (amount > topCategory.amount) {
        topCategory = { name, amount };
      }
    }

    return {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      topCategory,
      incomeCount,
      expenseCount
    };
  }, [monthScopedTransactions]);

  // Pie chart data (expenses by category within selected month/category filter)
  const categoryData = useMemo(() => {
    const map = {};
    for (const tx of filteredTransactions) {
      if (tx.type !== 'expense') continue;
      map[tx.category] = (map[tx.category] || 0) + tx.amount;
    }
    return Object.entries(map)
      .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  // Bar chart data (Income vs Expense across months)
  const monthlyBarData = useMemo(() => {
    const map = {};
    for (const tx of transactions) {
      const ym = tx.date.slice(0, 7);
      if (!map[ym]) map[ym] = { ym, month: formatMonthLabel(ym), income: 0, expense: 0 };
      if (tx.type === 'income') map[ym].income += tx.amount;
      else map[ym].expense += tx.amount;
    }
    return Object.values(map)
      .sort((a, b) => a.ym.localeCompare(b.ym))
      .map((item) => ({
        month: item.month,
        income: Math.round(item.income * 100) / 100,
        expense: Math.round(item.expense * 100) / 100
      }));
  }, [transactions]);

  // Line chart data (Per day expenses trend)
  const dailyTrendData = useMemo(() => {
    const map = {};
    for (const tx of filteredTransactions) {
      if (tx.type !== 'expense') continue;
      map[tx.date] = (map[tx.date] || 0) + tx.amount;
    }
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, expense]) => ({
        date: date.slice(5), // MM-DD for compact x-axis
        expense: Math.round(expense * 100) / 100
      }));
  }, [filteredTransactions]);

  const handleAddTransaction = (tx) => {
    setTransactions((prev) => [tx, ...prev]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  const handleExportCsv = () => {
    exportTransactionsToCsv(
      filteredTransactions,
      `expenses-${selectedMonth.toLowerCase()}.csv`
    );
  };

  const handleResetSample = () => {
    setTransactions(createInitialTransactions());
    setSelectedMonth('ALL');
    setCategoryFilter('All');
    setTypeFilter('all');
    setSearchQuery('');
  };

  const selectedMonthLabel = formatMonthLabel(selectedMonth);

  return (
    <div className="a8-container">
      <header className="a8-header">
        <div className="a8-header-content">
          <div>
            <div className="a8-eyebrow">
              <Wallet size={15} /> Assignment 8 · Personal Finance SPA
            </div>
            <h1 className="a8-title">Expense Tracker &amp; Analytics</h1>
            <p className="a8-subtitle">
              Track income &amp; expenses, inspect monthly summaries, visualize trends with Recharts, and export CSV reports with localStorage persistence.
            </p>
          </div>

          <div className="a8-month-picker">
            <label htmlFor="a8-month-select" className="a8-month-label">
              <Calendar size={15} /> Summary Period
            </label>
            <select
              id="a8-month-select"
              className="a8-select"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              <option value="ALL">All Months</option>
              {availableMonths.map((ym) => (
                <option key={ym} value={ym}>{formatMonthLabel(ym)}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="a8-main">
        <SummaryCards summary={summary} selectedMonthLabel={selectedMonthLabel} />

        <div className="a8-workspace-grid">
          <div className="a8-sidebar-col">
            <TransactionForm onAddTransaction={handleAddTransaction} />
          </div>

          <div className="a8-content-col">
            <ExpenseCharts
              categoryData={categoryData}
              monthlyBarData={monthlyBarData}
              dailyTrendData={dailyTrendData}
              selectedMonthLabel={selectedMonthLabel}
            />
          </div>
        </div>

        <TransactionList
          transactions={filteredTransactions}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          allCategories={allCategories}
          onDeleteTransaction={handleDeleteTransaction}
          onExportCsv={handleExportCsv}
          onResetSample={handleResetSample}
        />
      </main>
    </div>
  );
}
