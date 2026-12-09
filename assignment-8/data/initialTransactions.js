export const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Housing & Rent',
  'Transportation',
  'Utilities & Bills',
  'Shopping',
  'Entertainment',
  'Healthcare',
  'Education',
  'Other'
];

export const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Investments',
  'Bonus',
  'Other Income'
];

export const CATEGORY_COLORS = {
  'Food & Dining': '#38bdf8',
  'Housing & Rent': '#818cf8',
  'Transportation': '#34d399',
  'Utilities & Bills': '#fbbf24',
  'Shopping': '#f472b6',
  'Entertainment': '#c084fc',
  'Healthcare': '#fb7185',
  'Education': '#2dd4bf',
  'Other': '#94a3b8',
  'Salary': '#10b981',
  'Freelance': '#06b6d4',
  'Investments': '#6366f1',
  'Bonus': '#f59e0b',
  'Other Income': '#64748b'
};

function getRelativeMonthDate(monthsAgo, day) {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth() - monthsAgo, day);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const dateDay = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${dateDay}`;
}

export function createInitialTransactions() {
  return [
    {
      id: 'tx-101',
      title: 'Monthly Tech Salary',
      amount: 5400,
      type: 'income',
      category: 'Salary',
      date: getRelativeMonthDate(0, 1),
      notes: 'Direct deposit'
    },
    {
      id: 'tx-102',
      title: 'Apartment Rent',
      amount: 1450,
      type: 'expense',
      category: 'Housing & Rent',
      date: getRelativeMonthDate(0, 2),
      notes: 'Monthly lease payment'
    },
    {
      id: 'tx-103',
      title: 'Organic Grocery Market',
      amount: 185.5,
      type: 'expense',
      category: 'Food & Dining',
      date: getRelativeMonthDate(0, 3),
      notes: 'Weekly groceries'
    },
    {
      id: 'tx-104',
      title: 'UI Design Freelance Sprint',
      amount: 950,
      type: 'income',
      category: 'Freelance',
      date: getRelativeMonthDate(0, 5),
      notes: 'Client milestone 1'
    },
    {
      id: 'tx-105',
      title: 'Electricity & Fiber Internet',
      amount: 142,
      type: 'expense',
      category: 'Utilities & Bills',
      date: getRelativeMonthDate(0, 6),
      notes: 'Auto-debit utility bill'
    },
    {
      id: 'tx-106',
      title: 'Metro Pass & Fuel',
      amount: 95,
      type: 'expense',
      category: 'Transportation',
      date: getRelativeMonthDate(0, 8),
      notes: 'Commute pass'
    },
    {
      id: 'tx-107',
      title: 'React Books & Online Course',
      amount: 120,
      type: 'expense',
      category: 'Education',
      date: getRelativeMonthDate(0, 10),
      notes: 'Skill upgrade'
    },
    {
      id: 'tx-108',
      title: 'Weekend Dinner & Cinema',
      amount: 112.75,
      type: 'expense',
      category: 'Entertainment',
      date: getRelativeMonthDate(0, 12),
      notes: 'Friends outing'
    },
    {
      id: 'tx-109',
      title: 'Pharmacy & Dental Checkup',
      amount: 165,
      type: 'expense',
      category: 'Healthcare',
      date: getRelativeMonthDate(0, 14),
      notes: 'Routine checkup'
    },
    {
      id: 'tx-110',
      title: 'Mechanical Keyboard',
      amount: 159,
      type: 'expense',
      category: 'Shopping',
      date: getRelativeMonthDate(0, 16),
      notes: 'Workstation upgrade'
    },
    {
      id: 'tx-111',
      title: 'Previous Month Salary',
      amount: 5400,
      type: 'income',
      category: 'Salary',
      date: getRelativeMonthDate(1, 1),
      notes: 'Direct deposit'
    },
    {
      id: 'tx-112',
      title: 'Previous Month Rent',
      amount: 1450,
      type: 'expense',
      category: 'Housing & Rent',
      date: getRelativeMonthDate(1, 2),
      notes: 'Monthly lease'
    },
    {
      id: 'tx-113',
      title: 'Groceries & Dining Out',
      amount: 420,
      type: 'expense',
      category: 'Food & Dining',
      date: getRelativeMonthDate(1, 9),
      notes: 'Monthly food expenses'
    },
    {
      id: 'tx-114',
      title: 'Dividend Payout',
      amount: 320,
      type: 'income',
      category: 'Investments',
      date: getRelativeMonthDate(1, 15),
      notes: 'Quarterly index ETF'
    },
    {
      id: 'tx-115',
      title: 'Flight Ticket Booking',
      amount: 380,
      type: 'expense',
      category: 'Transportation',
      date: getRelativeMonthDate(1, 20),
      notes: 'Conference travel'
    },
    {
      id: 'tx-116',
      title: 'Two Months Ago Salary',
      amount: 5100,
      type: 'income',
      category: 'Salary',
      date: getRelativeMonthDate(2, 1),
      notes: 'Direct deposit'
    },
    {
      id: 'tx-117',
      title: 'Two Months Ago Rent & Bills',
      amount: 1680,
      type: 'expense',
      category: 'Housing & Rent',
      date: getRelativeMonthDate(2, 3),
      notes: 'Rent + Utilities'
    },
    {
      id: 'tx-118',
      title: 'Shopping & Gadgets',
      amount: 510,
      type: 'expense',
      category: 'Shopping',
      date: getRelativeMonthDate(2, 14),
      notes: 'Accessories'
    }
  ];
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
}

export function exportTransactionsToCsv(transactions, filename = 'expense-tracker-export.csv') {
  const headers = ['ID', 'Date', 'Type', 'Title', 'Category', 'Amount', 'Notes'];
  const escapeCsv = (val) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = transactions.map((tx) => [
    escapeCsv(tx.id),
    escapeCsv(tx.date),
    escapeCsv(tx.type),
    escapeCsv(tx.title),
    escapeCsv(tx.category),
    escapeCsv(tx.amount.toFixed(2)),
    escapeCsv(tx.notes)
  ].join(','));

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
