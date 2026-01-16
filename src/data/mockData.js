// මේක තමා අපේ තාවකාලික Database එක
export const users = [
  { id: 1, name: 'Deshan Mahesh', role: 'Super Admin', email: 'deshan@nexigen.lk', status: 'Active', lastLogin: '2024-01-16 08:30 AM' },
  { id: 2, name: 'Kasun Perera', role: 'Manager', email: 'kasun@nexigen.lk', status: 'Active', lastLogin: '2024-01-15 04:15 PM' },
  { id: 3, name: 'Nimali Silva', role: 'Cashier', email: 'nimali@store.lk', status: 'Inactive', lastLogin: '2024-01-10 09:00 AM' },
];

export const roles = [
  { id: 1, name: 'Super Admin', usersCount: 1, description: 'Full Access to the system' },
  { id: 2, name: 'Manager', usersCount: 5, description: 'Can manage staff and view reports' },
  { id: 3, name: 'Cashier', usersCount: 12, description: 'Sales and Billing only' },
  { id: 4, name: 'Store Keeper', usersCount: 3, description: 'Inventory management' },
];

// ඔබ කිව්ව Permission Matrix එක මෙතන හදමු
export const permissionsMatrix = [
  { module: 'User Management', action: 'Create User', admin: true, manager: false, cashier: false },
  { module: 'User Management', action: 'View List', admin: true, manager: true, cashier: false },
  { module: 'Inventory', action: 'Add Stock', admin: true, manager: true, cashier: false },
  { module: 'Sales', action: 'Create Invoice', admin: true, manager: true, cashier: true },
  { module: 'Finance', action: 'View Reports', admin: true, manager: true, cashier: false },
];

export const auditLogs = [
  { id: 1, user: 'Deshan Mahesh', action: 'Updated Role', target: 'Kasun Perera', timestamp: '10 mins ago' },
  { id: 2, user: 'Kasun Perera', action: 'Added Stock', target: 'Item #4421', timestamp: '1 hour ago' },
  { id: 3, user: 'System', action: 'Backup Completed', target: 'Database', timestamp: '5 hours ago' },
];