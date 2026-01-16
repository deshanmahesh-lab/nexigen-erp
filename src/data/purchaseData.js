// 1. Supplier Master Data
export const suppliers = [
  { 
    id: 1, 
    name: 'ABC Traders Pvt Ltd', 
    contact: 'Mr. Kamal', 
    phone: '0777123456', 
    email: 'sales@abc.lk',
    category: 'Local',
    creditPeriod: 30, // Days
    balance: 150000, // Accounts Payable (අපි ණය ගාන)
    status: 'Active',
    rating: 4.5
  },
  { 
    id: 2, 
    name: 'Global Tech Importers', 
    contact: 'Ms. Sarah', 
    phone: '0112233445', 
    email: 'info@globaltech.com', 
    category: 'Import',
    creditPeriod: 60,
    balance: 4500000, 
    status: 'Active',
    rating: 5.0
  },
  { 
    id: 3, 
    name: 'City Packaging', 
    contact: 'Manager', 
    phone: '0711122334', 
    email: 'orders@citypack.lk', 
    category: 'Consumables',
    creditPeriod: 0, // Cash only
    balance: 0, 
    status: 'Active',
    rating: 3.0
  }
];

// 2. Purchase Order History (Audit Trail)
export const purchaseOrders = [
  { 
    id: 'PO-2024-001', 
    date: '2024-01-10', 
    supplier: 'ABC Traders Pvt Ltd', 
    totalAmount: 150000, 
    status: 'Received', // GRN Done
    items: 2,
    paymentStatus: 'Pending' // Finance වලට link වෙනවා
  },
  { 
    id: 'PO-2024-002', 
    date: '2024-01-15', 
    supplier: 'Global Tech Importers', 
    totalAmount: 850000, 
    status: 'Pending', // තාම බඩු ඇවිත් නෑ
    items: 5,
    paymentStatus: 'Unpaid'
  }
];