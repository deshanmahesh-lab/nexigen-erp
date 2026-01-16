import React, { useState } from 'react';
import { suppliers as initialSuppliers, purchaseOrders } from '../data/purchaseData';
import { products } from '../data/productData'; // PO එකට බඩු තෝරන්න
import Modal from '../components/Modal';
import { 
  Truck, FileText, DollarSign, Plus, Search, Filter, 
  CheckCircle2, Clock, AlertTriangle, PackagePlus, Trash2 
} from 'lucide-react';

const PurchaseManagement = () => {
  const [activeTab, setActiveTab] = useState('orders'); // suppliers, orders, payables
  const [supplierList, setSupplierList] = useState(initialSuppliers);
  const [poList, setPoList] = useState(purchaseOrders);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'SUPPLIER' or 'PO'

  // --- STATS ---
  const totalPayable = supplierList.reduce((acc, s) => acc + s.balance, 0);
  const openOrders = poList.filter(po => po.status === 'Pending').length;

  // --- GRN ACTION (Mock Function) ---
  const handleGRN = (poId) => {
    if(window.confirm("Confirm Goods Receipt (GRN)? This will update Inventory.")) {
        setPoList(poList.map(po => 
            po.id === poId ? { ...po, status: 'Received' } : po
        ));
        alert("GRN Created! Stock updated successfully.");
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-10">
      
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Procurement & Suppliers</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage purchasing, GRNs, and supplier relationships.</p>
        </div>
        <div className="flex gap-3">
            <button 
            onClick={() => { setModalType('SUPPLIER'); setIsModalOpen(true); }}
            className="px-4 py-2 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-gray-200 dark:border-slate-600 rounded-xl font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors"
            >
            <Plus size={18} /> Supplier
            </button>
            <button 
            onClick={() => { setModalType('PO'); setIsModalOpen(true); }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium flex items-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95"
            >
            <FileText size={18} /> Create PO
            </button>
        </div>
      </div>

      {/* 2. KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Accounts Payable" 
          value={`LKR ${totalPayable.toLocaleString()}`} 
          sub="Total Debt to Suppliers"
          icon={<DollarSign className="text-white" />} 
          bg="bg-gradient-to-br from-rose-500 to-red-600"
        />
        <StatCard 
          title="Open Purchase Orders" 
          value={openOrders} 
          sub="Pending Delivery"
          icon={<Clock className="text-white" />} 
          bg="bg-gradient-to-br from-orange-500 to-amber-600"
        />
        <StatCard 
          title="Active Suppliers" 
          value={supplierList.length} 
          icon={<Truck className="text-white" />} 
          bg="bg-gradient-to-br from-blue-500 to-indigo-600"
        />
      </div>

      {/* 3. Navigation Tabs */}
      <div className="flex gap-4 border-b border-gray-200 dark:border-slate-700">
         <TabButton active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} label="Purchase Orders (PO)" icon={<FileText size={18} />} />
         <TabButton active={activeTab === 'suppliers'} onClick={() => setActiveTab('suppliers')} label="Supplier Database" icon={<Truck size={18} />} />
         <TabButton active={activeTab === 'payables'} onClick={() => setActiveTab('payables')} label="Accounts Payable" icon={<DollarSign size={18} />} />
      </div>

      {/* 4. CONTENT AREA */}
      
      {/* --- TAB: PURCHASE ORDERS (PO) --- */}
      {activeTab === 'orders' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
           <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-5">PO Number / Date</th>
                  <th className="p-5">Supplier</th>
                  <th className="p-5 text-right">Amount (LKR)</th>
                  <th className="p-5 text-center">Status</th>
                  <th className="p-5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {poList.map((po) => (
                  <tr key={po.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-5">
                      <p className="font-bold text-blue-600 dark:text-blue-400">{po.id}</p>
                      <p className="text-xs text-slate-500">{po.date}</p>
                    </td>
                    <td className="p-5 font-medium text-slate-700 dark:text-slate-300">
                        {po.supplier}
                    </td>
                    <td className="p-5 text-right font-mono font-bold text-slate-800 dark:text-white">
                        {po.totalAmount.toLocaleString()}
                    </td>
                    <td className="p-5 text-center">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                            po.status === 'Received' 
                            ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400'
                        }`}>
                            {po.status}
                        </span>
                    </td>
                    <td className="p-5 text-center">
                        {po.status === 'Pending' && (
                            <button 
                                onClick={() => handleGRN(po.id)}
                                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1 mx-auto"
                            >
                                <PackagePlus size={14} /> GRN
                            </button>
                        )}
                         {po.status === 'Received' && (
                            <span className="text-xs text-green-600 font-bold flex items-center justify-center gap-1">
                                <CheckCircle2 size={14} /> Completed
                            </span>
                        )}
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      )}

      {/* --- TAB: SUPPLIER LIST --- */}
      {activeTab === 'suppliers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supplierList.map(sup => (
                <div key={sup.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex gap-3">
                            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-500">
                                <Truck size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 dark:text-white">{sup.name}</h3>
                                <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded border border-blue-100">{sup.category}</span>
                            </div>
                        </div>
                        <span className="text-sm font-bold text-yellow-500 flex items-center gap-1">★ {sup.rating}</span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
                        <p className="flex items-center gap-2"><CheckCircle2 size={14} /> {sup.contact}</p>
                        <p className="flex items-center gap-2"><CheckCircle2 size={14} /> {sup.phone}</p>
                    </div>

                    <div className="pt-4 border-t border-gray-100 dark:border-slate-700 flex justify-between items-center">
                        <span className="text-xs font-medium text-slate-400">Balance Due</span>
                        <span className={`font-bold ${sup.balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                            LKR {sup.balance.toLocaleString()}
                        </span>
                    </div>
                </div>
            ))}
        </div>
      )}

      {/* --- TAB: ACCOUNTS PAYABLE --- */}
      {activeTab === 'payables' && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-8 text-center">
              <AlertTriangle size={48} className="mx-auto text-rose-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">Finance Module Integration</h3>
              <p className="text-slate-500 max-w-md mx-auto mt-2">
                  This section connects with the Finance module to handle Aging Reports, Payment Schedules, and Bank Transfers for the <b>LKR {totalPayable.toLocaleString()}</b> outstanding balance.
              </p>
          </div>
      )}

      {/* 5. MODALS */}
      {modalType === 'SUPPLIER' && (
          <SupplierFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      )}
      {modalType === 'PO' && (
          <PurchaseOrderFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} suppliers={supplierList} />
      )}

    </div>
  );
};

// --- SUB COMPONENTS ---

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

// --- MODAL: ADD SUPPLIER ---
const SupplierFormModal = ({ isOpen, onClose }) => (
    <Modal isOpen={isOpen} onClose={onClose} title="Register New Supplier" size="md">
        <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                    <label className="form-label">Company Name</label>
                    <input type="text" className="form-input" placeholder="e.g. ABC Traders" autoFocus />
                </div>
                <div>
                    <label className="form-label">Contact Person</label>
                    <input type="text" className="form-input" placeholder="Name" />
                </div>
                <div>
                    <label className="form-label">Phone</label>
                    <input type="text" className="form-input" placeholder="07XXXXXXXX" />
                </div>
                <div>
                    <label className="form-label">Category</label>
                    <select className="form-input">
                        <option>Local Distributor</option>
                        <option>Direct Importer</option>
                        <option>Service Provider</option>
                    </select>
                </div>
                <div>
                    <label className="form-label">Credit Period (Days)</label>
                    <input type="number" className="form-input" placeholder="30" />
                </div>
            </div>
            <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 dark:border-slate-700">
                <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
                <button type="button" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold">Save Supplier</button>
            </div>
        </form>
    </Modal>
);

// --- MODAL: CREATE PO (COMPLEX) ---
const PurchaseOrderFormModal = ({ isOpen, onClose, suppliers }) => {
    const [poItems, setPoItems] = useState([]);
    const [currentItem, setCurrentItem] = useState({ id: '', qty: '', cost: '' });

    const addItem = () => {
        if(!currentItem.id || !currentItem.qty) return;
        const prod = products.find(p => p.id === parseInt(currentItem.id));
        setPoItems([...poItems, { ...prod, ...currentItem }]);
        setCurrentItem({ id: '', qty: '', cost: '' });
    };

    const total = poItems.reduce((acc, item) => acc + (item.cost * item.qty), 0);

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create Purchase Order" size="lg">
            <div className="space-y-6">
                {/* Header Info */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="form-label">Select Supplier</label>
                        <select className="form-input">
                            <option>-- Select --</option>
                            {suppliers.map(s => <option key={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="form-label">Expected Delivery</label>
                        <input type="date" className="form-input" />
                    </div>
                </div>

                {/* Add Item Section */}
                <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-gray-200 dark:border-slate-600">
                    <h4 className="text-xs font-bold text-slate-500 mb-3 uppercase">Add Products to Order</h4>
                    <div className="flex gap-2 items-end">
                        <div className="flex-1">
                            <label className="text-xs mb-1 block">Product</label>
                            <select 
                                className="form-input text-sm py-2"
                                value={currentItem.id}
                                onChange={e => setCurrentItem({...currentItem, id: e.target.value})}
                            >
                                <option value="">Select Item...</option>
                                {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                            </select>
                        </div>
                        <div className="w-24">
                            <label className="text-xs mb-1 block">Cost (LKR)</label>
                            <input 
                                type="number" className="form-input text-sm py-2" placeholder="0.00" 
                                value={currentItem.cost}
                                onChange={e => setCurrentItem({...currentItem, cost: e.target.value})}
                            />
                        </div>
                        <div className="w-20">
                            <label className="text-xs mb-1 block">Qty</label>
                            <input 
                                type="number" className="form-input text-sm py-2" placeholder="0" 
                                value={currentItem.qty}
                                onChange={e => setCurrentItem({...currentItem, qty: e.target.value})}
                            />
                        </div>
                        <button onClick={addItem} className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mb-[1px]">
                            <Plus size={20} />
                        </button>
                    </div>
                </div>

                {/* Items Table */}
                <div className="border border-gray-100 dark:border-slate-700 rounded-xl overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 dark:bg-slate-800 text-slate-500">
                            <tr>
                                <th className="p-3">Product</th>
                                <th className="p-3 text-right">Cost</th>
                                <th className="p-3 text-center">Qty</th>
                                <th className="p-3 text-right">Total</th>
                                <th className="p-3"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                            {poItems.length === 0 ? (
                                <tr><td colSpan="5" className="p-4 text-center text-slate-400">No items added yet</td></tr>
                            ) : (
                                poItems.map((item, idx) => (
                                    <tr key={idx}>
                                        <td className="p-3">{item.name}</td>
                                        <td className="p-3 text-right">{item.cost}</td>
                                        <td className="p-3 text-center">{item.qty}</td>
                                        <td className="p-3 text-right font-bold">{(item.cost * item.qty).toLocaleString()}</td>
                                        <td className="p-3 text-center">
                                            <button onClick={() => setPoItems(poItems.filter((_, i) => i !== idx))} className="text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                        {poItems.length > 0 && (
                            <tfoot className="bg-gray-50 dark:bg-slate-800 font-bold">
                                <tr>
                                    <td colSpan="3" className="p-3 text-right">Total Payable Amount:</td>
                                    <td className="p-3 text-right text-blue-600">LKR {total.toLocaleString()}</td>
                                    <td></td>
                                </tr>
                            </tfoot>
                        )}
                    </table>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 dark:border-slate-700">
                    <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
                    <button type="button" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30">
                        Confirm Order
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default PurchaseManagement;