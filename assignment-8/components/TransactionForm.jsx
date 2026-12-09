import React, { useState, useRef } from 'react';
import { PlusCircle, AlertCircle } from 'lucide-react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../data/initialTransactions';

const getTodayIso = () => new Date().toISOString().split('T')[0];

export default function TransactionForm({ onAddTransaction }) {
  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState(getTodayIso());
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const titleInputRef = useRef(null);
  const amountInputRef = useRef(null);
  const dateInputRef = useRef(null);

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleTypeChange = (nextType) => {
    setType(nextType);
    const nextCategories = nextType === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
    setCategory(nextCategories[0]);
  };

  const validate = () => {
    const nextErrors = {};
    if (!title.trim() || title.trim().length < 2) {
      nextErrors.title = 'Enter a description of at least 2 characters.';
    }
    const numAmount = Number(amount);
    if (!amount || Number.isNaN(numAmount) || numAmount <= 0) {
      nextErrors.amount = 'Enter a valid amount greater than 0.';
    }
    if (!date) {
      nextErrors.date = 'Select a transaction date.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.title) titleInputRef.current?.focus();
      else if (nextErrors.amount) amountInputRef.current?.focus();
      else if (nextErrors.date) dateInputRef.current?.focus();
      return;
    }

    onAddTransaction({
      id: `tx-${Date.now()}`,
      title: title.trim(),
      amount: Math.round(Number(amount) * 100) / 100,
      type,
      category,
      date,
      notes: notes.trim()
    });

    setTitle('');
    setAmount('');
    setNotes('');
    setErrors({});
    setStatusMessage(`Added ${type}: ${title.trim()}`);
    setTimeout(() => setStatusMessage(''), 3000);
  };

  return (
    <section className="a8-panel" aria-labelledby="a8-form-heading">
      <h2 id="a8-form-heading" className="a8-panel-title">
        <PlusCircle size={20} color="#38bdf8" /> Record Transaction
      </h2>

      <form onSubmit={handleSubmit} noValidate className="a8-form" aria-labelledby="a8-form-heading">
        <fieldset className="a8-fieldset">
          <legend className="a8-legend">Transaction Type</legend>
          <div className="a8-radio-group">
            <label className={`a8-radio-pill ${type === 'expense' ? 'active-expense' : ''}`} htmlFor="tx-type-expense">
              <input
                type="radio"
                id="tx-type-expense"
                name="type"
                value="expense"
                checked={type === 'expense'}
                onChange={() => handleTypeChange('expense')}
              />
              <span>Expense</span>
            </label>
            <label className={`a8-radio-pill ${type === 'income' ? 'active-income' : ''}`} htmlFor="tx-type-income">
              <input
                type="radio"
                id="tx-type-income"
                name="type"
                value="income"
                checked={type === 'income'}
                onChange={() => handleTypeChange('income')}
              />
              <span>Income</span>
            </label>
          </div>
        </fieldset>

        <div className="a8-field">
          <label htmlFor="tx-title" className="a8-label">
            Title / Description <span aria-hidden="true" className="a8-req">*</span>
          </label>
          <input
            ref={titleInputRef}
            id="tx-title"
            name="title"
            type="text"
            className="a8-input"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
            }}
            placeholder={type === 'expense' ? 'e.g., Coffee & Lunch' : 'e.g., Freelance Milestone'}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'tx-title-err' : undefined}
            required
          />
          {errors.title && (
            <span id="tx-title-err" className="a8-error-text" role="alert">
              <AlertCircle size={13} /> {errors.title}
            </span>
          )}
        </div>

        <div className="a8-form-row">
          <div className="a8-field">
            <label htmlFor="tx-amount" className="a8-label">
              Amount (USD) <span aria-hidden="true" className="a8-req">*</span>
            </label>
            <input
              ref={amountInputRef}
              id="tx-amount"
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              inputMode="decimal"
              className="a8-input"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
              }}
              placeholder="0.00"
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? 'tx-amount-err' : undefined}
              required
            />
            {errors.amount && (
              <span id="tx-amount-err" className="a8-error-text" role="alert">
                <AlertCircle size={13} /> {errors.amount}
              </span>
            )}
          </div>

          <div className="a8-field">
            <label htmlFor="tx-date" className="a8-label">
              Date <span aria-hidden="true" className="a8-req">*</span>
            </label>
            <input
              ref={dateInputRef}
              id="tx-date"
              name="date"
              type="date"
              className="a8-input"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
              }}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'tx-date-err' : undefined}
              required
            />
            {errors.date && (
              <span id="tx-date-err" className="a8-error-text" role="alert">
                <AlertCircle size={13} /> {errors.date}
              </span>
            )}
          </div>
        </div>

        <div className="a8-field">
          <label htmlFor="tx-category" className="a8-label">Category</label>
          <select
            id="tx-category"
            name="category"
            className="a8-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="a8-field">
          <label htmlFor="tx-notes" className="a8-label">Notes (optional)</label>
          <input
            id="tx-notes"
            name="notes"
            type="text"
            className="a8-input"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Payment method or memo"
          />
        </div>

        <button type="submit" className="a8-btn-primary">
          <PlusCircle size={17} /> Add {type === 'expense' ? 'Expense' : 'Income'}
        </button>

        <div role="status" aria-live="polite" className="a8-status-toast">
          {statusMessage}
        </div>
      </form>
    </section>
  );
}
