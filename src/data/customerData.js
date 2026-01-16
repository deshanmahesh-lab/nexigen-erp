// 1. Customer Segments
export const segments = [
  { id: 'VIP', name: 'VIP Gold', color: 'text-yellow-600 bg-yellow-100 border-yellow-200' },
  { id: 'REGULAR', name: 'Regular', color: 'text-blue-600 bg-blue-100 border-blue-200' },
  { id: 'WHOLESALE', name: 'Wholesale', color: 'text-purple-600 bg-purple-100 border-purple-200' },
  { id: 'NEW', name: 'New Joiner', color: 'text-green-600 bg-green-100 border-green-200' },
];

// 2. Customer Master Data
export const customers = [
  { 
    id: 1, 
    name: 'Amal Perera', 
    phone: '0771234567', 
    email: 'amal@gmail.com',
    type: 'Retail',
    segment: 'VIP',
    totalSpend: 450000,
    loyaltyPoints: 4500, // 1 Point = 1 LKR Redeem Value
    walletBalance: 0,
    creditLimit: 50000,
    creditUsed: 12000,
    status: 'Active',
    joinDate: '2023-05-12'
  },
  { 
    id: 2, 
    name: 'TechZone Ltd', 
    phone: '0112233445', 
    email: 'procure@techzone.lk',
    type: 'Wholesale',
    segment: 'WHOLESALE',
    totalSpend: 2500000,
    loyaltyPoints: 0, // Wholesale might not have loyalty
    walletBalance: 15000, // Advance payment
    creditLimit: 500000,
    creditUsed: 420000, // Near limit
    status: 'Active',
    joinDate: '2023-01-10'
  },
  { 
    id: 3, 
    name: 'Nimali Silva', 
    phone: '0719876543', 
    email: 'nimali@yahoo.com',
    type: 'Retail',
    segment: 'REGULAR',
    totalSpend: 45000,
    loyaltyPoints: 450,
    walletBalance: 0,
    creditLimit: 0, // Cash only
    creditUsed: 0,
    status: 'Active',
    joinDate: '2024-01-05'
  }
];

// 3. Loyalty Transaction Log (Audit)
export const loyaltyLogs = [
  { id: 101, customer: 'Amal Perera', action: 'EARN', points: 50, ref: 'INV-1002', date: '2024-01-16' },
  { id: 102, customer: 'Amal Perera', action: 'REDEEM', points: -100, ref: 'INV-0998', date: '2024-01-10' },
];