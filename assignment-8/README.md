# Assignment 8: Expense Tracker

## Problem Statement
Develop a responsive Expense Tracker Single Page Application (SPA) using React that enables users to record, manage, categorize, search, filter, and analyze their income and expenses.

## Features
- **Add & Delete Transactions**: Controlled form with validation for Income and Expense entries plus one-click deletion.
- **Monthly Summary**: Period selector with KPI cards for Total Income, Total Expenses, Net Balance, Savings Rate, and Top Expense Category.
- **Search & Category Filtering**: Real-time search across titles, categories, and notes alongside Category, Type, and Month filters.
- **Interactive Recharts Visualizations**:
  - **Pie Chart**: Expenses by category.
  - **Bar Chart**: Monthly Income vs Expense comparison.
  - **Line Chart**: Per-day expenses trend.
- **Export CSV**: Downloads the active filtered transactions as a properly formatted `.csv` report.
- **localStorage Persistence**: Automatically persists transactions under `a8_expense_tracker_transactions_v1`.
