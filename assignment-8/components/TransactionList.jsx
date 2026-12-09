import React from 'react';
import { Search, Download, Trash2, Filter, RotateCcw } from 'lucide-react';
import { CATEGORY_COLORS, formatCurrency } from '../data/initialTransactions';

export default function TransactionList({
  transactions,
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  typeFilter,
  onTypeFilterChange,
  allCategories,
  onDeleteTransaction,
  onExportCsv,
  onResetSample
}) {
  return (
    <section className="a8-panel" aria-labelledby="a8-list-heading">
      <div className="a8-list-header">
        <div>
          <h2 id="a8-list-heading" className="a8-panel-title">
            <Filter size={19} color="#818cf8" /> Transactions ({transactions.length})
          </h2>
        </div>

        <div className="a8-list-actions">
          <button
            type="button"
            className="a8-btn-secondary"
            onClick={onResetSample}
            title="Restore sample dataset"
          >
            <RotateCcw size={15} /> Reset Sample
          </button>
          <button
            type="button"
            className="a8-btn-export"
            onClick={onExportCsv}
            disabled={transactions.length === 0}
          >
            <Download size={15} /> Export CSV
          </button>
        </div>
      </div>

      <search className="a8-filter-bar" aria-label="Filter transactions">
        <div className="a8-search-wrap">
          <Search size={16} className="a8-search-icon" aria-hidden="true" />
          <label htmlFor="a8-search" className="visually-hidden">Search transactions</label>
          <input
            id="a8-search"
            name="search"
            type="search"
            className="a8-input a8-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, category, or notes..."
          />
        </div>

        <div className="a8-filter-selects">
          <div>
            <label htmlFor="a8-cat-filter" className="visually-hidden">Filter by Category</label>
            <select
              id="a8-cat-filter"
              name="categoryFilter"
              className="a8-select"
              value={categoryFilter}
              onChange={(e) => onCategoryFilterChange(e.target.value)}
            >
              <option value="All">All Categories</option>
              {allCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="a8-type-filter" className="visually-hidden">Filter by Type</label>
            <select
              id="a8-type-filter"
              name="typeFilter"
              className="a8-select"
              value={typeFilter}
              onChange={(e) => onTypeFilterChange(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="expense">Expenses Only</option>
              <option value="income">Income Only</option>
            </select>
          </div>
        </div>
      </search>

      {transactions.length === 0 ? (
        <div className="a8-empty-state">
          No transactions match your current filters. Try clearing the search or adding a new transaction.
        </div>
      ) : (
        <div className="a8-table-wrapper" tabIndex={0} role="region" aria-labelledby="a8-table-caption">
          <table className="a8-table">
            <caption id="a8-table-caption" className="visually-hidden">
              Filtered list of income and expense transactions
            </caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Title</th>
                <th scope="col">Category</th>
                <th scope="col">Type</th>
                <th scope="col" className="a8-align-right">Amount</th>
                <th scope="col" className="a8-align-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td data-label="Date" className="a8-cell-muted">{tx.date}</td>
                  <th scope="row" data-label="Title" className="a8-cell-title">
                    <div>{tx.title}</div>
                    {tx.notes && <div className="a8-cell-notes">{tx.notes}</div>}
                  </th>
                  <td data-label="Category">
                    <span
                      className="a8-cat-chip"
                      style={{
                        borderColor: `${CATEGORY_COLORS[tx.category] || '#94a3b8'}55`,
                        color: CATEGORY_COLORS[tx.category] || '#cbd5e1'
                      }}
                    >
                      {tx.category}
                    </span>
                  </td>
                  <td data-label="Type">
                    <span className={`a8-type-badge ${tx.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                      {tx.type === 'income' ? 'Income' : 'Expense'}
                    </span>
                  </td>
                  <td
                    data-label="Amount"
                    className={`a8-align-right a8-amount ${tx.type === 'income' ? 'a8-text-green' : 'a8-text-rose'}`}
                  >
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  <td data-label="Action" className="a8-align-center">
                    <button
                      type="button"
                      className="a8-btn-delete"
                      onClick={() => onDeleteTransaction(tx.id)}
                      aria-label={`Delete ${tx.title}`}
                      title="Delete transaction"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
