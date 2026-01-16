import React, { useState, useMemo } from 'react';
import { products } from '../data/productData'; // අපි කලින් හදපු Product Data
import { customers } from '../data/salesData';
import Modal from '../components/Modal';
import { 
  Search, ShoppingCart, Trash2, Plus, Minus, CreditCard, Banknote, 
  RotateCcw, User, Printer, CheckCircle, Tag 
} from 'lucide-react';

const POS = () => {
  // --- STATE MANAGEMENT ---
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCustomer, setSelectedCustomer] = useState(customers[0]);
  
  // Payment States
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [amountPaid, setAmountPaid] = useState('');
  const [lastInvoice, setLastInvoice] = useState(null);

  // --- CART LOGIC ---
  const addToCart = (product) => {
    // Check if item exists in cart
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1, discount: 0 }]); // Default discount 0
    }
  };

  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // --- CALCULATIONS (ACCURACY) ---
  const cartTotals = useMemo(() => {
    const subtotal = cart.reduce((acc, item) => acc + (item.basePrice * item.qty), 0);
    const tax = cart.reduce((acc, item) => {
        // Simple Tax Logic: If product has taxRate
        const itemTotal = item.basePrice * item.qty;
        return acc + (itemTotal * (item.taxRate || 0) / 100);
    }, 0);
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }, [cart]);

  // Filter Products for Grid
  const filteredProducts = products.filter(p => 
    (selectedCategory === 'All' || p.category === selectedCategory) &&
    (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  
  // Categories extraction
  const categories = ['All', ...new Set(products.map(p => p.category))];

  // --- CHECKOUT PROCESS ---
  const handlePayment = () => {
    if (!amountPaid && paymentMethod === 'Cash') return alert("Enter Paid Amount");
    
    const change = parseFloat(amountPaid) - cartTotals.total;
    if (paymentMethod === 'Cash' && change < 0) return alert("Insufficient Amount");

    // 1. Generate Invoice Object
    const invoice = {
      invoiceNo: `INV-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleString(),
      customer: selectedCustomer.name,
      items: cart,
      totals: cartTotals,
      payment: { method: paymentMethod, paid: amountPaid, change: change > 0 ? change : 0 }
    };

    setLastInvoice(invoice);
    setIsPayModalOpen(false);
    setIsReceiptOpen(true);
    setCart([]); // Clear Cart
    setAmountPaid('');
    
    // NOTE: In a real app, here we would trigger the "Inventory API" to deduct stock.
    console.log("Stock Update Triggered: Deducted items from Inventory.");
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col lg:flex-row gap-4 animate-fadeIn">
      
      {/* ---------------- LEFT SIDE: PRODUCT GRID ---------------- */}
      <div className="flex-1 flex flex-col bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
        
        {/* Top Bar: Search & Categories */}
        <div className="p-4 border-b border-gray-100 dark:border-slate-700 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Scan Barcode or Search Product..." 
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-700 border-none focus:ring-2 focus:ring-blue-500 text-lg outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>
          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors
                ${selectedCategory === cat 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-gray-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map(product => {
                const totalStock = product.variants.reduce((acc, v) => acc + v.stock, 0);
                const isOutOfStock = totalStock <= 0;
                
                return (
                  <button 
                    key={product.id}
                    disabled={isOutOfStock}
                    onClick={() => addToCart(product)}
                    className={`relative flex flex-col text-left group bg-white dark:bg-slate-700 rounded-xl border border-gray-200 dark:border-slate-600 p-3 hover:border-blue-500 hover:shadow-md transition-all active:scale-95
                    ${isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="aspect-square rounded-lg bg-gray-100 dark:bg-slate-600 mb-3 overflow-hidden">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <h4 className="font-bold text-slate-800 dark:text-white text-sm line-clamp-2 leading-tight">{product.name}</h4>
                    <p className="text-xs text-slate-500 mb-2">{product.sku}</p>
                    <div className="mt-auto flex justify-between items-center">
                      <span className="font-bold text-blue-600 dark:text-blue-400">
                        LKR {product.basePrice.toLocaleString()}
                      </span>
                      {isOutOfStock ? (
                          <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">OUT</span>
                      ) : (
                          <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-slate-600 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                              <Plus size={14} />
                          </div>
                      )}
                    </div>
                  </button>
                );
            })}
          </div>
        </div>
      </div>

      {/* ---------------- RIGHT SIDE: CART & CHECKOUT ---------------- */}
      <div className="w-full lg:w-[400px] flex flex-col bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden">
        
        {/* Customer Selector */}
        <div className="p-3 bg-blue-50 dark:bg-slate-700/50 border-b border-blue-100 dark:border-slate-600 flex justify-between items-center">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                <User size={18} />
                <select 
                    className="bg-transparent font-semibold outline-none cursor-pointer"
                    value={selectedCustomer.id}
                    onChange={(e) => setSelectedCustomer(customers.find(c => c.id === parseInt(e.target.value)))}
                >
                    {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
            </div>
            <button className="text-xs font-bold text-blue-600 hover:underline">+ New</button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-60">
                    <ShoppingCart size={48} className="mb-2" />
                    <p>Cart is Empty</p>
                    <p className="text-xs">Scan items to start sale</p>
                </div>
            ) : (
                cart.map((item, index) => (
                    <div key={index} className="flex gap-3 bg-gray-50 dark:bg-slate-700/30 p-3 rounded-xl animate-fadeIn">
                         <div className="flex-1">
                             <h5 className="font-semibold text-slate-800 dark:text-white text-sm line-clamp-1">{item.name}</h5>
                             <p className="text-xs text-slate-500">LKR {item.basePrice} x {item.qty}</p>
                         </div>
                         <div className="flex flex-col items-end gap-2">
                             <span className="font-bold text-slate-800 dark:text-white text-sm">
                                 {((item.basePrice * item.qty)).toLocaleString()}
                             </span>
                             <div className="flex items-center gap-2 bg-white dark:bg-slate-700 rounded-lg p-1 border border-gray-200 dark:border-slate-600 shadow-sm">
                                 <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:text-red-500"><Minus size={12} /></button>
                                 <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                                 <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:text-green-500"><Plus size={12} /></button>
                             </div>
                         </div>
                         <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 self-center pl-2">
                             <Trash2 size={16} />
                         </button>
                    </div>
                ))
            )}
        </div>

        {/* Totals Section */}
        <div className="p-5 bg-gray-50 dark:bg-slate-900 border-t border-gray-100 dark:border-slate-700 space-y-2">
             <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
                 <span>Subtotal</span>
                 <span>{cartTotals.subtotal.toLocaleString()}</span>
             </div>
             <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
                 <span>Tax / VAT (Inclusive)</span>
                 <span>{cartTotals.tax.toLocaleString()}</span>
             </div>
             <div className="flex justify-between items-center pt-2 mt-2 border-t border-gray-200 dark:border-slate-700">
                 <span className="font-bold text-lg text-slate-800 dark:text-white">Total Payable</span>
                 <span className="font-bold text-2xl text-blue-600">LKR {cartTotals.total.toLocaleString()}</span>
             </div>

             <div className="grid grid-cols-2 gap-3 pt-4">
                 <button 
                    onClick={() => setCart([])}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-slate-600 bg-white border border-gray-200 hover:bg-gray-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-600 transition-colors"
                 >
                    <RotateCcw size={18} /> Hold / Reset
                 </button>
                 <button 
                    disabled={cart.length === 0}
                    onClick={() => setIsPayModalOpen(true)}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                    Pay Now
                 </button>
             </div>
        </div>

      </div>

      {/* ================= PAYMENT MODAL ================= */}
      <Modal isOpen={isPayModalOpen} onClose={() => setIsPayModalOpen(false)} title="Complete Payment">
         <div className="space-y-6">
             <div className="text-center">
                 <p className="text-slate-500 mb-1">Total Amount Due</p>
                 <h2 className="text-4xl font-bold text-slate-800 dark:text-white">LKR {cartTotals.total.toLocaleString()}</h2>
             </div>

             {/* Payment Method Selector */}
             <div className="grid grid-cols-2 gap-4">
                 {['Cash', 'Card', 'QR', 'Credit'].map(method => (
                     <button
                        key={method}
                        onClick={() => setPaymentMethod(method)}
                        className={`py-4 rounded-xl border-2 font-bold text-sm flex flex-col items-center gap-2 transition-all
                        ${paymentMethod === method 
                            ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' 
                            : 'border-gray-200 bg-white text-slate-500 hover:border-gray-300 dark:bg-slate-700 dark:border-slate-600'}`}
                     >
                        {method === 'Cash' && <Banknote size={24} />}
                        {method === 'Card' && <CreditCard size={24} />}
                        {method}
                     </button>
                 ))}
             </div>

             {/* Cash Input */}
             {paymentMethod === 'Cash' && (
                 <div>
                     <label className="form-label">Amount Received</label>
                     <input 
                        type="number" 
                        autoFocus
                        className="form-input text-xl font-bold text-center"
                        placeholder="0.00" 
                        value={amountPaid}
                        onChange={(e) => setAmountPaid(e.target.value)}
                     />
                     {amountPaid && (
                         <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl flex justify-between items-center">
                             <span className="font-bold text-green-700 dark:text-green-400">Change Due:</span>
                             <span className="font-bold text-xl text-green-700 dark:text-green-400">
                                LKR {Math.max(0, parseFloat(amountPaid) - cartTotals.total).toLocaleString()}
                             </span>
                         </div>
                     )}
                 </div>
             )}

             <button 
                onClick={handlePayment}
                className="w-full py-3.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-green-500/30 transition-transform active:scale-95"
             >
                Confirm Payment
             </button>
         </div>
      </Modal>

      {/* ================= RECEIPT MODAL (INVOICE) ================= */}
      <Modal isOpen={isReceiptOpen} onClose={() => setIsReceiptOpen(false)} title="Payment Success">
         <div className="text-center space-y-6">
             <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600">
                 <CheckCircle size={32} />
             </div>
             <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Transaction Completed!</h2>
             
             {/* Virtual Receipt Preview */}
             {lastInvoice && (
                 <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm text-left font-mono text-sm mx-auto max-w-sm">
                     <div className="text-center mb-4 pb-4 border-b border-dashed border-gray-300">
                         <h3 className="font-bold text-lg">NEXIGEN STORE</h3>
                         <p>No 123, High Level Road, Colombo</p>
                         <p>Tel: 011-2345678</p>
                     </div>
                     <div className="flex justify-between mb-2">
                         <span>Date: {lastInvoice.date}</span>
                         <span>No: {lastInvoice.invoiceNo}</span>
                     </div>
                     <div className="flex justify-between mb-4">
                         <span>Cashier: Admin</span>
                         <span>Cust: {lastInvoice.customer}</span>
                     </div>
                     <div className="space-y-2 mb-4 pb-4 border-b border-dashed border-gray-300">
                         {lastInvoice.items.map((item, i) => (
                             <div key={i} className="flex justify-between">
                                 <span>{item.name} x {item.qty}</span>
                                 <span>{(item.basePrice * item.qty).toLocaleString()}</span>
                             </div>
                         ))}
                     </div>
                     <div className="flex justify-between font-bold text-lg">
                         <span>TOTAL</span>
                         <span>{lastInvoice.totals.total.toLocaleString()}</span>
                     </div>
                     <div className="text-center mt-6 text-xs">
                         <p>Thank you for shopping with us!</p>
                         <p>Software by Nexigen ERP</p>
                     </div>
                 </div>
             )}

             <div className="flex gap-3 justify-center">
                 <button onClick={() => setIsReceiptOpen(false)} className="px-6 py-2 rounded-xl font-bold text-slate-600 bg-gray-100 hover:bg-gray-200">
                    New Sale
                 </button>
                 <button className="px-6 py-2 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 flex items-center gap-2">
                    <Printer size={18} /> Print Bill
                 </button>
             </div>
         </div>
      </Modal>

    </div>
  );
};

export default POS;