// 1. Customers (CRM Integration)
export const customers = [
  { id: 1, name: 'Walk-in Customer', phone: '', type: 'Retail' },
  { id: 2, name: 'Amal Perera', phone: '0771234567', type: 'Loyalty' },
  { id: 3, name: 'TechZone Ltd', phone: '0112233445', type: 'Wholesale' },
];

// 2. Recent Invoices (For History)
export const recentSales = [
  { 
    id: 'INV-1001', 
    date: '2024-01-16 10:30 AM', 
    customer: 'Walk-in Customer', 
    total: 350000, 
    paymentMethod: 'Cash', 
    status: 'Completed',
    items: 1
  },
  { 
    id: 'INV-1002', 
    date: '2024-01-16 11:15 AM', 
    customer: 'Amal Perera', 
    total: 5000, 
    paymentMethod: 'Card', 
    status: 'Completed',
    items: 2
  }
];