import React from 'react';
import { TrendingUp, TrendingDown, Wallet, PieChart as PieIcon } from 'lucide-react';
import { formatCurrency } from '../data/initialTransactions';

export default function SummaryCards({ summary, selectedMonthLabel }) {
  const { totalIncome, totalExpense, netBalance, topCategory, expenseCount, incomeCount } = summary;
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  return (
    <section aria-label="Monthly Summary" className="a8-summary-grid">
      <article className="a8-stat-card a8-stat-income">
        <div className="a8-stat-header">
          <span className="a8-stat-label">Total Income ({selectedMonthLabel})</span>
          <span className="a8-stat-icon a8-icon-green"><TrendingUp size={18} /></span>
        </div>
        <div className="a8-stat-value">{formatCurrency(totalIncome)}</div>
        <div className="a8-stat-sub">{incomeCount} income {incomeCount === 1 ? 'entry' : 'entries'}</div>
      </article>

      <article className="a8-stat-card a8-stat-expense">
        <div className="a8-stat-header">
          <span className="a8-stat-label">Total Expenses ({selectedMonthLabel})</span>
          <span className="a8-stat-icon a8-icon-rose"><TrendingDown size={18} /></span>
        </div>
        <div className="a8-stat-value">{formatCurrency(totalExpense)}</div>
        <div className="a8-stat-sub">{expenseCount} expense {expenseCount === 1 ? 'entry' : 'entries'}</div>
      </article>

      <article className="a8-stat-card a8-stat-balance">
        <div className="a8-stat-header">
          <span className="a8-stat-label">Net Balance</span>
          <span className="a8-stat-icon a8-icon-blue"><Wallet size={18} /></span>
        </div>
        <div className={`a8-stat-value ${netBalance < 0 ? 'a8-text-danger' : 'a8-text-sky'}`}>
          {formatCurrency(netBalance)}
        </div>
        <div className="a8-stat-sub">
          {totalIncome > 0 ? `Savings rate: ${savingsRate}%` : 'Add income to track savings'}
        </div>
      </article>

      <article className="a8-stat-card a8-stat-category">
        <div className="a8-stat-header">
          <span className="a8-stat-label">Top Expense Category</span>
          <span className="a8-stat-icon a8-icon-purple"><PieIcon size={18} /></span>
        </div>
        <div className="a8-stat-value a8-stat-value-sm">{topCategory.name || 'No Expenses'}</div>
        <div className="a8-stat-sub">
          {topCategory.amount > 0 ? `${formatCurrency(topCategory.amount)} spent` : 'No spending recorded'}
        </div>
      </article>
    </section>
  );
}
