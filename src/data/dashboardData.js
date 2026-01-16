// 1. Sales Trend (Last 7 Days) - For Chart
export const salesTrend = [
  { day: 'Mon', sales: 45000, visits: 120 },
  { day: 'Tue', sales: 52000, visits: 145 },
  { day: 'Wed', sales: 38000, visits: 100 },
  { day: 'Thu', sales: 65000, visits: 180 },
  { day: 'Fri', sales: 55000, visits: 160 },
  { day: 'Sat', sales: 85000, visits: 250 },
  { day: 'Sun', sales: 90000, visits: 300 },
];

// 2. Top Selling Products
export const topProducts = [
  { id: 1, name: 'iPhone 15 Pro', sold: 12, revenue: 4200000, trend: '+15%' },
  { id: 2, name: 'Wireless Mouse', sold: 45, revenue: 112500, trend: '+5%' },
  { id: 3, name: 'Samsung 24" Monitor', sold: 8, revenue: 360000, trend: '-2%' },
  { id: 4, name: 'USB-C Cable', sold: 150, revenue: 75000, trend: '+20%' },
];

// 3. Actionable Alerts (Risk Detection)
export const systemAlerts = [
  { id: 1, type: 'CRITICAL', msg: 'Low Stock: iPhone 15 Pro (Only 2 left)', module: 'Inventory' },
  { id: 2, type: 'WARNING', msg: 'Payment Due: Global Tech Importers (LKR 450k)', module: 'Finance' },
  { id: 3, type: 'INFO', msg: '3 Returns pending approval', module: 'Returns' },
  { id: 4, type: 'WARNING', msg: 'Credit Limit Reached: TechZone Ltd', module: 'CRM' },
];

// 4. Quick Stats (KPI Aggregations)
export const quickStats = {
  totalSales: 1250000,
  salesGrowth: 12.5, // %
  totalProfit: 450000,
  profitGrowth: 8.2, // %
  newCustomers: 15,
  pendingOrders: 5,
  cashOnHand: 150000
};