export const ORDER_CATEGORIES = [
  'Electronics',
  'Apparel',
  'Home & Living',
  'Software',
  'Accessories'
];

export const ORDER_STATUSES = [
  'Completed',
  'Processing',
  'Pending',
  'Cancelled'
];

export const STATUS_CONFIG = {
  Completed: {
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.16)',
    border: 'rgba(16, 185, 129, 0.45)'
  },
  Processing: {
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.16)',
    border: 'rgba(56, 189, 248, 0.45)'
  },
  Pending: {
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.16)',
    border: 'rgba(245, 158, 11, 0.45)'
  },
  Cancelled: {
    color: '#f43f5e',
    bg: 'rgba(244, 63, 94, 0.16)',
    border: 'rgba(244, 63, 94, 0.45)'
  }
};

function daysAgoIso(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().split('T')[0];
}

export const INITIAL_ORDERS = [
  { id: 'ORD-9024', customerId: 'CUST-101', customerName: 'Ananya Mehta', customerEmail: 'ananya.m@example.com', product: 'ProBook 14 Laptop', category: 'Electronics', itemsSold: 2, amount: 2490, status: 'Completed', date: daysAgoIso(1) },
  { id: 'ORD-9023', customerId: 'CUST-102', customerName: 'Liam Carter', customerEmail: 'liam.c@example.com', product: 'CloudSuite Team License', category: 'Software', itemsSold: 5, amount: 750, status: 'Processing', date: daysAgoIso(1) },
  { id: 'ORD-9022', customerId: 'CUST-103', customerName: 'Sofia Patel', customerEmail: 'sofia.p@example.com', product: 'Merino Knit Jacket', category: 'Apparel', itemsSold: 3, amount: 420, status: 'Completed', date: daysAgoIso(2) },
  { id: 'ORD-9021', customerId: 'CUST-104', customerName: 'Marcus Chen', customerEmail: 'marcus.c@example.com', product: 'Ergonomic Desk Lamp', category: 'Home & Living', itemsSold: 4, amount: 360, status: 'Pending', date: daysAgoIso(3) },
  { id: 'ORD-9020', customerId: 'CUST-105', customerName: 'Elena Rostova', customerEmail: 'elena.r@example.com', product: 'USB-C Thunderbolt Dock', category: 'Accessories', itemsSold: 3, amount: 540, status: 'Completed', date: daysAgoIso(4) },
  { id: 'ORD-9019', customerId: 'CUST-106', customerName: 'David Kim', customerEmail: 'david.k@example.com', product: 'Noise-Canceling Studio Headphones', category: 'Electronics', itemsSold: 1, amount: 349, status: 'Cancelled', date: daysAgoIso(5) },
  { id: 'ORD-9018', customerId: 'CUST-107', customerName: 'Nadia Al-Mansoor', customerEmail: 'nadia.a@example.com', product: 'Analytics Pro Annual Plan', category: 'Software', itemsSold: 8, amount: 1280, status: 'Completed', date: daysAgoIso(6) },
  { id: 'ORD-9017', customerId: 'CUST-101', customerName: 'Ananya Mehta', customerEmail: 'ananya.m@example.com', product: 'Minimalist Ceramic Vase Set', category: 'Home & Living', itemsSold: 2, amount: 190, status: 'Processing', date: daysAgoIso(8) },
  { id: 'ORD-9016', customerId: 'CUST-108', customerName: 'Lucas Meyer', customerEmail: 'lucas.m@example.com', product: 'Mechanical Keycap Kit', category: 'Accessories', itemsSold: 6, amount: 480, status: 'Completed', date: daysAgoIso(10) },
  { id: 'ORD-9015', customerId: 'CUST-109', customerName: 'Zara Khan', customerEmail: 'zara.k@example.com', product: 'Athletic Running Sneakers', category: 'Apparel', itemsSold: 2, amount: 280, status: 'Pending', date: daysAgoIso(12) },
  { id: 'ORD-9014', customerId: 'CUST-110', customerName: 'Ethan Brooks', customerEmail: 'ethan.b@example.com', product: '4K UltraWide Monitor', category: 'Electronics', itemsSold: 2, amount: 1580, status: 'Completed', date: daysAgoIso(15) },
  { id: 'ORD-9013', customerId: 'CUST-111', customerName: 'Chloe Dubois', customerEmail: 'chloe.d@example.com', product: 'Smart Standing Desk', category: 'Home & Living', itemsSold: 1, amount: 690, status: 'Processing', date: daysAgoIso(18) },
  { id: 'ORD-9012', customerId: 'CUST-112', customerName: 'Arjun Nair', customerEmail: 'arjun.n@example.com', product: 'DevOps Security Add-on', category: 'Software', itemsSold: 4, amount: 640, status: 'Completed', date: daysAgoIso(22) },
  { id: 'ORD-9011', customerId: 'CUST-113', customerName: 'Hannah Abbott', customerEmail: 'hannah.a@example.com', product: 'Leather Laptop Sleeve', category: 'Accessories', itemsSold: 5, amount: 325, status: 'Cancelled', date: daysAgoIso(26) },
  { id: 'ORD-9010', customerId: 'CUST-114', customerName: 'Omar Farooq', customerEmail: 'omar.f@example.com', product: 'Smartwatch Series X', category: 'Electronics', itemsSold: 3, amount: 1170, status: 'Completed', date: daysAgoIso(34) },
  { id: 'ORD-9009', customerId: 'CUST-115', customerName: 'Mia Lindqvist', customerEmail: 'mia.l@example.com', product: 'Linen Tailored Blazer', category: 'Apparel', itemsSold: 2, amount: 460, status: 'Completed', date: daysAgoIso(45) },
  { id: 'ORD-9008', customerId: 'CUST-103', customerName: 'Sofia Patel', customerEmail: 'sofia.p@example.com', product: 'Acoustic Wall Panels', category: 'Home & Living', itemsSold: 6, amount: 540, status: 'Pending', date: daysAgoIso(58) },
  { id: 'ORD-9007', customerId: 'CUST-116', customerName: 'Noah Alvarez', customerEmail: 'noah.a@example.com', product: 'Wireless Presenter Pro', category: 'Accessories', itemsSold: 4, amount: 310, status: 'Completed', date: daysAgoIso(72) }
];

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}
