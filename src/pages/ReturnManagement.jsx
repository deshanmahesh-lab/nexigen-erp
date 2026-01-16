import React, { useState } from 'react';
import { salesReturns, mockInvoices, returnReasons } from '../data/returnData';
import Modal from '../components/Modal';
import { 
  RotateCcw, Search, AlertTriangle, CheckCircle2, FileText, 
  Banknote, ArrowLeftRight, ClipboardList, ShieldAlert, PackageX 
} from 'lucide-react';

const ReturnManagement = () => {
  const [activeTab, setActiveTab] = useState('create'); // create, history, supplier
  const [invoiceQuery, setInvoiceQuery] = useState('');
  const [foundInvoice, setFoundInvoice] = useState(null);
  const [returnCart, setReturnCart] = useState([]);
  const [history, setHistory] = useState(salesReturns);

  // --- KPI STATS ---
  const totalRefunds = history.reduce((acc, r) => acc + r.refundAmount, 0);
  const damagedCount = history.filter(r => r.condition === 'Unsellable').length;

  // 1. INVOICE SEARCH (VALIDATION)
  const handleSearch = (e) => {
    e.preventDefault();
    // Demo Logic: Only INV-1001 works
    const invoice = mockInvoices.find(inv => inv.id === invoiceQuery);
    if (invoice) {
        setFoundInvoice(invoice);
        setReturnCart([]); // Reset cart
    } else {
        alert("Invoice Not Found! Returns strictly require a valid invoice.");
        setFoundInvoice(null);
    }
  };

  // 2. ADD TO RETURN LIST
  const addToReturn = (item, qty, reasonId, condition) => {
    if (qty > item.soldQty) return alert("Error: Return Qty cannot exceed Sold Qty!");
    if (qty <= 0) return alert("Enter valid quantity");

    const reason = returnReasons.find(r => r.id === reasonId);
    
    setReturnCart([...returnCart, {
        ...item,
        returnQty: parseInt(qty),
        reason: reason.name,
        stockAction: reason.stockAction, // Logic: Where does stock go?
        condition: condition, // Resellable vs Damaged
        refundTotal: item.price * parseInt(qty)
    }]);
  };

  // 3. PROCESS REFUND (FINANCE & STOCK LINK)
  const processRefund = () => {
    if (window.confirm("Confirm Return? This will update Stock and Reverse Sales Revenue.")) {
        const newReturn = {
            id: `RTN-${Date.now().toString().slice(-4)}`,
            date: new Date().toISOString().split('T')[0],
            invoiceRef: foundInvoice.id,
            customer: foundInvoice.customer,
            itemName: returnCart[0].name + (returnCart.length > 1 ? ` + ${returnCart.length -1} others` : ''),
            qty: returnCart.reduce((acc, i) => acc + i.returnQty, 0),
            reason: returnCart[0].reason,
            condition: returnCart[0].condition,
            refundAmount: returnCart.reduce((acc, i) => acc + i.refundTotal, 0),
            status: 'Approved',
            action: 'Credit Note' // Default for demo
        };

        setHistory([newReturn, ...history]);
        setFoundInvoice(null);
        setInvoiceQuery('');
        setReturnCart([]);
        alert("Return Processed Successfully! \n\n1. Stock Updated (based on condition)\n2. Credit Note Generated\n3. Finance Ledger Posted");
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-10">
      
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Returns & Refunds</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage customer returns, warranties, and supplier RTV.</p>
        </div>
      </div>

      {/* 2. KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Refunds (Month)" 
          value={`LKR ${totalRefunds.toLocaleString()}`} 
          icon={<Banknote className="text-white" />} 
          bg="bg-gradient-to-br from-red-500 to-rose-600"
          sub="Reverse Revenue"
        />
        <StatCard 
          title="Damaged Returns" 
          value={damagedCount} 
          icon={<PackageX className="text-white" />} 
          bg="bg-gradient-to-br from-orange-500 to-amber-600"
          sub="Loss due to damage"
        />
        <StatCard 
          title="Return Rate" 
          value="1.2%" 
          icon={<RotateCcw className="text-white" />} 
          bg="bg-gradient-to-br from-blue-500 to-indigo-600"
          sub="Within acceptable limits"
        />
      </div>

      {/* 3. Navigation Tabs */}
      <div className="flex gap-4 border-b border-gray-200 dark:border-slate-700">
         <TabButton active={activeTab === 'create'} onClick={() => setActiveTab('create')} label="Process Return" icon={<RotateCcw size={18} />} />
         <TabButton active={activeTab === 'history'} onClick={() => setActiveTab('history')} label="Return History" icon={<ClipboardList size={18} />} />
         <TabButton active={activeTab === 'supplier'} onClick={() => setActiveTab('supplier')} label="Supplier RTV" icon={<ArrowLeftRight size={18} />} />
      </div>

      {/* 4. CONTENT AREA */}
      
      {/* --- TAB: PROCESS RETURN (THE CORE LOGIC) --- */}
      {activeTab === 'create' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left: Invoice Search */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-4">1. Validate Invoice</h3>
                    <form onSubmit={handleSearch} className="flex gap-3">
                        <input 
                            type="text" 
                            className="form-input flex-1" 
                            placeholder="Scan or Enter Invoice No (Try: INV-1001)" 
                            value={invoiceQuery}
                            onChange={(e) => setInvoiceQuery(e.target.value)}
                        />
                        <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center gap-2">
                            <Search size={18} /> Lookup
                        </button>
                    </form>
                </div>

                {/* Found Invoice Items */}
                {foundInvoice && (
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 animate-fadeIn">
                         <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100 dark:border-slate-700">
                             <div>
                                <h3 className="font-bold text-slate-800 dark:text-white">Invoice: {foundInvoice.id}</h3>
                                <p className="text-sm text-slate-500">Customer: {foundInvoice.customer} | Date: {foundInvoice.date}</p>
                             </div>
                             <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                 <CheckCircle2 size={14} /> Valid for Return
                             </span>
                         </div>
                         
                         <div className="space-y-4">
                             {foundInvoice.items.map((item) => (
                                 <ReturnItemRow key={item.productId} item={item} onAdd={addToReturn} />
                             ))}
                         </div>
                    </div>
                )}
            </div>

            {/* Right: Return Cart & Action */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col h-fit">
                <h3 className="font-bold text-slate-800 dark:text-white mb-4">2. Return Summary</h3>
                
                <div className="flex-1 space-y-3 mb-6">
                    {returnCart.length === 0 ? (
                        <div className="text-center py-10 text-slate-400">
                            <RotateCcw size={40} className="mx-auto mb-2 opacity-50" />
                            <p className="text-sm">No items selected for return</p>
                        </div>
                    ) : (
                        returnCart.map((item, idx) => (
                            <div key={idx} className="p-3 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-800/30">
                                <div className="flex justify-between mb-1">
                                    <span className="font-bold text-sm text-slate-700 dark:text-slate-200">{item.name}</span>
                                    <span className="font-bold text-red-600">LKR {item.refundTotal.toLocaleString()}</span>
                                </div>
                                <div className="text-xs text-slate-500 flex flex-wrap gap-2">
                                    <span>Qty: {item.returnQty}</span>
                                    <span className="px-1.5 py-0.5 bg-white rounded border">{item.reason}</span>
                                    <span className={`px-1.5 py-0.5 rounded border ${item.condition === 'Resellable' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                        {item.condition}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="border-t border-gray-100 dark:border-slate-700 pt-4 space-y-4">
                    <div className="flex justify-between font-bold text-lg text-slate-800 dark:text-white">
                        <span>Total Refund</span>
                        <span>LKR {returnCart.reduce((acc, i) => acc + i.refundTotal, 0).toLocaleString()}</span>
                    </div>
                    
                    <button 
                        onClick={processRefund}
                        disabled={returnCart.length === 0}
                        className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold shadow-lg shadow-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
                    >
                        Approve & Refund
                    </button>
                    <p className="text-xs text-center text-slate-400">
                        * Approving will generate a Credit Note automatically.
                    </p>
                </div>
            </div>
        </div>
      )}

      {/* --- TAB: RETURN HISTORY (AUDIT) --- */}
      {activeTab === 'history' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
           <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-5">Return ID / Date</th>
                  <th className="p-5">Customer / Ref</th>
                  <th className="p-5">Item & Reason</th>
                  <th className="p-5 text-right">Refund Value</th>
                  <th className="p-5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {history.map((rtn) => (
                  <tr key={rtn.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-5">
                      <p className="font-bold text-red-600 dark:text-red-400">{rtn.id}</p>
                      <p className="text-xs text-slate-500">{rtn.date}</p>
                    </td>
                    <td className="p-5">
                      <p className="font-medium text-slate-700 dark:text-slate-300">{rtn.customer}</p>
                      <p className="text-xs text-slate-400">Inv: {rtn.invoiceRef}</p>
                    </td>
                    <td className="p-5">
                       <p className="text-sm text-slate-800 dark:text-white">{rtn.itemName} (x{rtn.qty})</p>
                       <div className="flex gap-2 mt-1">
                           <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600 border border-slate-200">{rtn.reason}</span>
                           <span className={`text-[10px] px-2 py-0.5 rounded border ${rtn.condition === 'Unsellable' ? 'bg-orange-50 text-orange-600 border-orange-200' : 'bg-green-50 text-green-600 border-green-200'}`}>
                               {rtn.condition}
                           </span>
                       </div>
                    </td>
                    <td className="p-5 text-right font-bold text-slate-800 dark:text-white">
                        LKR {rtn.refundAmount.toLocaleString()}
                    </td>
                    <td className="p-5 text-center">
                        <span className="px-2.5 py-1 rounded-lg bg-green-50 text-green-700 border border-green-200 text-xs font-bold">
                            {rtn.status}
                        </span>
                        <p className="text-[10px] text-slate-400 mt-1">{rtn.action}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      )}

      {/* --- TAB: SUPPLIER RETURNS (RTV) --- */}
      {activeTab === 'supplier' && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-10 text-center">
              <ShieldAlert size={48} className="mx-auto text-orange-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">Purchase Returns (Debit Notes)</h3>
              <p className="text-slate-500 max-w-md mx-auto mt-2 mb-6">
                  Manage items sent back to suppliers due to damage or expiry. This will reduce your Accounts Payable balance automatically.
              </p>
              <button className="px-6 py-2 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-900">
                  Create Debit Note
              </button>
          </div>
      )}

    </div>
  );
};

// --- HELPER COMPONENT: RETURN ITEM ROW ---
const ReturnItemRow = ({ item, onAdd }) => {
    const [qty, setQty] = useState(1);
    const [reason, setReason] = useState(returnReasons[0].id);
    const [condition, setCondition] = useState('Resellable');

    return (
        <div className="p-4 border border-gray-200 dark:border-slate-600 rounded-xl bg-slate-50 dark:bg-slate-700/30">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h4 className="font-bold text-slate-700 dark:text-white">{item.name}</h4>
                    <p className="text-xs text-slate-500">Sold: {item.soldQty} | Price: {item.price}</p>
                </div>
            </div>
            
            <div className="grid grid-cols-4 gap-2 items-end">
                <div>
                    <label className="text-xs font-bold text-slate-500 mb-1 block">Return Qty</label>
                    <input 
                        type="number" max={item.soldQty} min="1"
                        className="form-input py-1.5 text-sm"
                        value={qty} onChange={e => setQty(e.target.value)}
                    />
                </div>
                <div>
                    <label className="text-xs font-bold text-slate-500 mb-1 block">Reason</label>
                    <select className="form-input py-1.5 text-sm" value={reason} onChange={e => setReason(e.target.value)}>
                        {returnReasons.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="text-xs font-bold text-slate-500 mb-1 block">Condition</label>
                    <select className="form-input py-1.5 text-sm" value={condition} onChange={e => setCondition(e.target.value)}>
                        <option value="Resellable">Good (Resellable)</option>
                        <option value="Unsellable">Damaged (Loss)</option>
                    </select>
                </div>
                <button 
                    onClick={() => onAdd(item, qty, reason, condition)}
                    className="px-4 py-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg font-bold text-sm transition-colors"
                >
                    Add
                </button>
            </div>
        </div>
    );
};

// --- SHARED COMPONENTS ---
const StatCard = ({ title, value, icon, bg, sub }) => (
    <div className="relative overflow-hidden bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 group">
        <div className={`absolute top-0 right-0 p-4 rounded-bl-3xl ${bg} opacity-10 group-hover:opacity-20 transition-opacity`}>
            {icon}
        </div>
        <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center shadow-lg`}>
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{value}</h3>
                {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
            </div>
        </div>
    </div>
);

const TabButton = ({ active, onClick, label, icon }) => (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all font-medium text-sm
      ${active 
          ? 'border-blue-600 text-blue-600 dark:text-blue-400' 
          : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
    >
      {icon}
      {label}
    </button>
);

export default ReturnManagement;