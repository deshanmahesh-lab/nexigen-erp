// 1. Stock Locations (Where stock lives)
export const locations = [
  { id: 1, name: 'Main Warehouse', type: 'Warehouse', status: 'Active' },
  { id: 2, name: 'Kandy Showroom', type: 'Shop Floor', status: 'Active' },
  { id: 3, name: 'Damaged Goods', type: 'Quarantine', status: 'Active' },
];

// 2. Initial Stock Movements (History)
// අපි කෙලින්ම Stock Balance තියාගන්නේ නෑ. අපි තියාගන්නේ "Movements".
// Balance = Sum(IN) - Sum(OUT)
export const initialMovements = [
  { 
    id: 1001, 
    date: '2024-01-10', 
    type: 'GRN', // Goods Received Note (IN)
    productId: 1, 
    productName: 'iPhone 15 Pro', 
    qty: 50, 
    from: 'Supplier (Apple Inc)', 
    to: 1, // To Warehouse
    reference: 'PO-2024-001',
    user: 'Super Admin',
    batch: 'BATCH-001',
    expiry: '2025-12-31'
  },
  { 
    id: 1002, 
    date: '2024-01-12', 
    type: 'TRANSFER', // Internal Transfer
    productId: 1, 
    productName: 'iPhone 15 Pro', 
    qty: 10, 
    from: 1, // From Warehouse
    to: 2,   // To Showroom
    reference: 'TR-001',
    user: 'Manager'
  },
  { 
    id: 1003, 
    date: '2024-01-14', 
    type: 'SALE', // Sales OUT
    productId: 1, 
    productName: 'iPhone 15 Pro', 
    qty: 2, 
    from: 2, // From Showroom
    to: 'Customer',
    reference: 'INV-1001',
    user: 'Cashier'
  },
  { 
    id: 1004, 
    date: '2024-01-15', 
    type: 'ADJUSTMENT', // Correction (Damage/Loss)
    productId: 1, 
    productName: 'iPhone 15 Pro', 
    qty: 1, 
    from: 2, 
    to: 3, // To Damaged
    reference: 'ADJ-DMG-001',
    user: 'Manager',
    reason: 'Screen Damaged during handling'
  }
];