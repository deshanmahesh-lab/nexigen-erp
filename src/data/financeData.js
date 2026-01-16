// 1. Chart of Accounts (COA) - The Foundation
export const chartOfAccounts = [
  // Assets
  { id: 1001, code: '1001', name: 'Cash on Hand', type: 'Asset', category: 'Current Asset' },
  { id: 1002, code: '1002', name: 'Sampath Bank', type: 'Asset', category: 'Current Asset' },
  { id: 1003, code: '1003', name: 'Accounts Receivable', type: 'Asset', category: 'Current Asset' },
  { id: 1004, code: '1004', name: 'Inventory Asset', type: 'Asset', category: 'Current Asset' },
  // Liabilities
  { id: 2001, code: '2001', name: 'Accounts Payable', type: 'Liability', category: 'Current Liability' },
  { id: 2002, code: '2002', name: 'VAT Payable', type: 'Liability', category: 'Current Liability' },
  // Equity
  { id: 3001, code: '3001', name: 'Owner\'s Capital', type: 'Equity', category: 'Equity' },
  // Income
  { id: 4001, code: '4001', name: 'Sales Revenue', type: 'Income', category: 'Operating Income' },
  // Expenses
  { id: 5001, code: '5001', name: 'Cost of Goods Sold (COGS)', type: 'Expense', category: 'Cost of Sales' },
  { id: 5002, code: '5002', name: 'Shop Rent', type: 'Expense', category: 'Operating Expense' },
  { id: 5003, code: '5003', name: 'Electricity Bill', type: 'Expense', category: 'Operating Expense' },
];

// 2. Journal Entries (Transaction History)
export const journalEntries = [
  {
    id: 'JRN-001',
    date: '2024-01-01',
    description: 'Initial Capital Investment',
    ref: 'REF-001',
    lines: [
      { accountId: 1002, accountName: 'Sampath Bank', debit: 1000000, credit: 0 },
      { accountId: 3001, accountName: 'Owner\'s Capital', debit: 0, credit: 1000000 }
    ]
  },
  {
    id: 'JRN-002',
    date: '2024-01-15',
    description: 'Purchase Inventory (Cash)',
    ref: 'PO-2024-001',
    lines: [
      { accountId: 1004, accountName: 'Inventory Asset', debit: 150000, credit: 0 },
      { accountId: 1001, accountName: 'Cash on Hand', debit: 0, credit: 150000 }
    ]
  },
  {
    id: 'JRN-003',
    date: '2024-01-16',
    description: 'Sales Transaction (POS)',
    ref: 'INV-1001',
    lines: [
      { accountId: 1001, accountName: 'Cash on Hand', debit: 350000, credit: 0 },
      { accountId: 4001, accountName: 'Sales Revenue', debit: 0, credit: 350000 }
    ]
  },
  {
    id: 'JRN-004',
    date: '2024-01-16',
    description: 'Cost of Sales Adjustment',
    ref: 'INV-1001',
    lines: [
      { accountId: 5001, accountName: 'Cost of Goods Sold (COGS)', debit: 280000, credit: 0 },
      { accountId: 1004, accountName: 'Inventory Asset', debit: 0, credit: 280000 }
    ]
  }
];