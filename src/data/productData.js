// 1. Categories (Hierarchy Concept)
export const categories = [
  { id: 1, name: 'Electronics', parent: null, status: 'Active' },
  { id: 2, name: 'Mobile Phones', parent: 1, status: 'Active' }, // Child of Electronics
  { id: 3, name: 'Clothing', parent: null, status: 'Active' },
  { id: 4, name: 'Men\'s Wear', parent: 3, status: 'Active' },
];

// 2. Product Master Data (Single Source of Truth)
export const products = [
  { 
    id: 1, 
    name: 'iPhone 15 Pro', 
    sku: 'APP-IP15P', 
    category: 'Mobile Phones', 
    brand: 'Apple',
    type: 'Standard', // Standard, Service, Digital
    basePrice: 350000,
    taxRate: 18, // 18% VAT
    status: 'Active',
    uom: 'Unit',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=200',
    variants: [
      { id: 101, attribute: '256GB - Blue', stock: 5, price: 350000, sku: 'APP-IP15P-BL-256' },
      { id: 102, attribute: '512GB - Titanium', stock: 2, price: 420000, sku: 'APP-IP15P-TI-512' }
    ],
    inventoryRules: { minStock: 2, reorderLevel: 5 }
  },
  { 
    id: 2, 
    name: 'Men\'s Cotton T-Shirt', 
    sku: 'CLO-TS-001', 
    category: 'Men\'s Wear', 
    brand: 'NexWear',
    type: 'Variable',
    basePrice: 2500,
    taxRate: 0,
    status: 'Active',
    uom: 'Pcs',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=200',
    variants: [
      { id: 201, attribute: 'Size M - Black', stock: 50, price: 2500, sku: 'CLO-TS-BLK-M' },
      { id: 202, attribute: 'Size L - Black', stock: 30, price: 2500, sku: 'CLO-TS-BLK-L' },
      { id: 203, attribute: 'Size M - Red', stock: 0, price: 2500, sku: 'CLO-TS-RED-M' } // Out of stock example
    ],
    inventoryRules: { minStock: 20, reorderLevel: 50 }
  }
];

// 3. Activity Log (Audit)
export const productLogs = [
  { id: 1, product: 'iPhone 15 Pro', action: 'Price Update', oldValue: '340,000', newValue: '350,000', user: 'Manager', date: '2024-01-16 10:30 AM' },
  { id: 2, product: 'Men\'s T-Shirt', action: 'Stock Adjustment', oldValue: '45', newValue: '50', user: 'Store Keeper', date: '2024-01-15 02:15 PM' },
];