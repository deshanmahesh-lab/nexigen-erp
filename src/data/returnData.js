// 1. Mandatory Return Reason Codes
export const returnReasons = [
  { id: 'DMG', name: 'Damaged Item', stockAction: 'Quarantine' },
  { id: 'WRG', name: 'Wrong Item Sent', stockAction: 'Restock' },
  { id: 'EXP', name: 'Expired Product', stockAction: 'Quarantine' },
  { id: 'CNG', name: 'Customer Changed Mind', stockAction: 'Restock' },
  { id: 'DEF', name: 'Factory Defect', stockAction: 'Return to Supplier' },
];

// 2. Mock Invoice Data (To simulate validation)
// ඇත්තටම නම් මෙය එන්නේ Database එකෙන්
export const mockInvoices = [
  {
    id: 'INV-1001',
    date: '2024-01-15',
    customer: 'Amal Perera',
    items: [
      { productId: 1, name: 'iPhone 15 Pro', soldQty: 2, price: 350000, returnable: true },
      { productId: 2, name: 'Phone Case', soldQty: 5, price: 5000, returnable: true }
    ]
  }
];

// 3. Sales Return History
export const salesReturns = [
  {
    id: 'RTN-2024-001',
    date: '2024-01-16',
    invoiceRef: 'INV-0990',
    customer: 'Walk-in Customer',
    itemName: 'Wireless Mouse',
    qty: 1,
    reason: 'Damaged Item',
    condition: 'Unsellable',
    refundAmount: 2500,
    status: 'Approved',
    action: 'Credit Note'
  }
];