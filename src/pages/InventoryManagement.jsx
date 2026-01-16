import React, { useState, useMemo } from 'react';
import { initialMovements, locations } from '../data/inventoryData';
import { products } from '../data/productData'; // Product Select කරන්න ඕන නිසා
import Modal from '../components/Modal';
import { 
  Warehouse, ArrowRightLeft, ClipboardList, AlertTriangle, 
  PackageCheck, Truck, History, TrendingDown, TrendingUp, Search, Filter 
} from 'lucide-react';

const InventoryManagement = () => {
  const [activeTab, setActiveTab] = useState('stock'); // stock, movements
  const [movements, setMovements] = useState(initialMovements);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [operationType, setOperationType] = useState(null); // 'GRN', 'TRANSFER', 'ADJUST'

  // --- CORE LOGIC: CALCULATE STOCK BALANCE (The Heart) ---
  // Movement Log එක පාවිච්චි කරලා තමයි අපි Stock එක ගණන් හදන්නේ.
  // මෙය තමයි ඔබ ඉල්ලූ "Movement-based" ක්‍රමය.
  const stockBalance = useMemo(() => {
    const balances = [];

    products.forEach(product => {
      locations.forEach(location => {
        // IN: මේ Location එකට ආපු බඩු
        const totalIn = movements
          .filter(m => m.productId === product.id && m.to === location.id)
          .reduce((acc, curr) => acc + Number(curr.qty), 0);

        // OUT: මේ Location එකෙන් එළියට ගිය බඩු
        const totalOut = movements
          .filter(m => m.productId === product.id && m.from === location.id)
          .reduce((acc, curr) => acc + Number(curr.qty), 0);

        const currentQty = totalIn - totalOut;

        if (currentQty > 0 || location.id === 1) { // 0 වුනත් Warehouse එක පෙන්නමු
          balances.push({
            productId: product.id,
            productName: product.name,
            sku: product.sku,
            locationId: location.id,
            locationName: location.name,
            qty: currentQty,
            value: currentQty * product.basePrice,
            status: currentQty < product.inventoryRules.minStock ? 'Low Stock' : 'Good'
          });
        }
      });
    });
    return balances;
  }, [movements]);

  // Stats Calculation
  const totalValue = stockBalance.reduce((acc, item) => acc + item.value, 0);
  const lowStockCount = stockBalance.filter(item => item.status === 'Low Stock').length;

  return (
    <div className="space-y-8 animate-fadeIn pb-10">
      
      {/* 1. Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Inventory Control</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Movement-based tracking across all warehouses.</p>
        </div>
        
        {/* Operation Buttons */}
        <div className="flex gap-3">
          <ActionButton 
            label="GRN (Stock In)" 
            icon={<Truck size={18} />} 
            color="emerald" 
            onClick={() => { setOperationType('GRN'); setIsModalOpen(true); }} 
          />
          <ActionButton 
            label="Transfer" 
            icon={<ArrowRightLeft size={18} />} 
            color="blue" 
            onClick={() => { setOperationType('TRANSFER'); setIsModalOpen(true); }} 
          />
          <ActionButton 
            label="Adjustment" 
            icon={<AlertTriangle size={18} />} 
            color="orange" 
            onClick={() => { setOperationType('ADJUST'); setIsModalOpen(true); }} 
          />
        </div>
      </div>

      {/* 2. KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Inventory Value" value={`LKR ${totalValue.toLocaleString()}`} icon={<Warehouse className="text-white" />} bg="bg-gradient-to-br from-indigo-500 to-purple-600" />
        <StatCard title="Low Stock Alerts" value={lowStockCount} icon={<TrendingDown className="text-white" />} bg="bg-gradient-to-br from-rose-500 to-red-600" />
        <StatCard title="Total Movements (Month)" value={movements.length} icon={<History className="text-white" />} bg="bg-gradient-to-br from-blue-500 to-cyan-600" />
      </div>

      {/* 3. Navigation Tabs */}
      <div className="flex gap-4 border-b border-gray-200 dark:border-slate-700">
         <TabButton active={activeTab === 'stock'} onClick={() => setActiveTab('stock')} label="Current Stock Balance" icon={<PackageCheck size={18} />} />
         <TabButton active={activeTab === 'movements'} onClick={() => setActiveTab('movements')} label="Movement History (Audit)" icon={<ClipboardList size={18} />} />
      </div>

      {/* 4. CONTENT AREA */}
      
      {/* --- TAB: STOCK BALANCE --- */}
      {activeTab === 'stock' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
           <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-5">Item Details</th>
                  <th className="p-5">Location</th>
                  <th className="p-5 text-center">On Hand Qty</th>
                  <th className="p-5 text-right">Stock Value</th>
                  <th className="p-5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {stockBalance.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-5">
                      <p className="font-bold text-slate-800 dark:text-white">{item.productName}</p>
                      <p className="text-xs text-slate-500 font-mono">{item.sku}</p>
                    </td>
                    <td className="p-5">
                      <span className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <Warehouse size={14} /> {item.locationName}
                      </span>
                    </td>
                    <td className="p-5 text-center">
                      <span className="font-bold text-lg text-slate-800 dark:text-white">{item.qty}</span>
                    </td>
                    <td className="p-5 text-right font-mono text-slate-600 dark:text-slate-400">
                      {item.value.toLocaleString()}
                    </td>
                    <td className="p-5 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        item.status === 'Low Stock' 
                        ? 'bg-red-100 text-red-600 dark:bg-red-900/30' 
                        : 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
           {stockBalance.length === 0 && <div className="p-10 text-center text-slate-500">No stock found. Perform a GRN to add stock.</div>}
        </div>
      )}

      {/* --- TAB: MOVEMENT HISTORY (AUDIT) --- */}
      {activeTab === 'movements' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
           <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-5">Date / Ref</th>
                  <th className="p-5">Type</th>
                  <th className="p-5">Product</th>
                  <th className="p-5 text-center">Movement</th>
                  <th className="p-5">User</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {movements.sort((a,b) => b.id - a.id).map((mov) => (
                  <tr key={mov.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-5">
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">{mov.date}</p>
                      <p className="text-xs text-slate-500 font-mono">{mov.reference}</p>
                    </td>
                    <td className="p-5">
                      <MovementBadge type={mov.type} />
                    </td>
                    <td className="p-5 text-sm text-slate-700 dark:text-slate-300">
                      {mov.productName}
                      {mov.batch && <span className="block text-[10px] text-slate-500">Batch: {mov.batch}</span>}
                    </td>
                    <td className="p-5 text-center">
                      <div className="flex flex-col items-center">
                        <span className="font-bold text-slate-800 dark:text-white text-lg">{mov.qty}</span>
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                           <span>{getLocationName(mov.from)}</span>
                           <ArrowRightLeft size={10} />
                           <span>{getLocationName(mov.to)}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-5 text-sm text-slate-500">
                      {mov.user}
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      )}

      {/* 5. OPERATIONS MODAL (GRN / TRANSFER / ADJUST) */}
      <InventoryOperationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        type={operationType}
        onSave={(newMovement) => {
          setMovements([newMovement, ...movements]); // Add new movement to log
          setIsModalOpen(false);
        }}
      />

    </div>
  );
};

// --- HELPER FUNCTIONS ---
const getLocationName = (id) => {
  if (typeof id === 'string') return id; // e.g., 'Supplier'
  const loc = locations.find(l => l.id === id);
  return loc ? loc.name : 'Unknown';
};

// --- SUB COMPONENTS ---

const StatCard = ({ title, value, icon, bg }) => (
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
            </div>
        </div>
    </div>
);

const ActionButton = ({ label, icon, color, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-md transition-transform active:scale-95
    ${color === 'emerald' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/30' : ''}
    ${color === 'blue' ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/30' : ''}
    ${color === 'orange' ? 'bg-orange-600 hover:bg-orange-700 shadow-orange-500/30' : ''}`}
  >
    {icon} {label}
  </button>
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

const MovementBadge = ({ type }) => {
  const styles = {
    GRN: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    TRANSFER: 'bg-blue-100 text-blue-700 border-blue-200',
    SALE: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    ADJUSTMENT: 'bg-orange-100 text-orange-700 border-orange-200'
  };
  return (
    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${styles[type] || 'bg-gray-100'}`}>
      {type}
    </span>
  );
};

// --- COMPLEX FORM MODAL FOR OPERATIONS ---
const InventoryOperationModal = ({ isOpen, onClose, type, onSave }) => {
  // Form handling simple state for demo
  const [formData, setFormData] = useState({ prodId: '', qty: '', from: '', to: '', ref: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.prodId || !formData.qty) return alert("Fill all fields");
    
    // Find Product Name for Log
    const prod = products.find(p => p.id === parseInt(formData.prodId));

    const newMov = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      type: type,
      productId: parseInt(formData.prodId),
      productName: prod ? prod.name : 'Unknown',
      qty: parseInt(formData.qty),
      from: type === 'GRN' ? 'Supplier' : (type === 'ADJUST' ? parseInt(formData.from) : parseInt(formData.from)),
      to: type === 'ADJUST' ? 3 : (type === 'GRN' ? parseInt(formData.to) : parseInt(formData.to)), // 3 is Damaged/Adjustment location
      reference: formData.ref || `AUTO-${type}`,
      user: 'Demo User'
    };
    onSave(newMov);
    setFormData({ prodId: '', qty: '', from: '', to: '', ref: '' });
  };

  const titles = { GRN: 'Goods Received Note (IN)', TRANSFER: 'Stock Transfer', ADJUST: 'Stock Adjustment' };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={titles[type]} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Product Select */}
        <div>
           <label className="form-label">Select Product</label>
           <select className="form-input" onChange={e => setFormData({...formData, prodId: e.target.value})}>
              <option value="">-- Choose Item --</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name} - {p.sku}</option>)}
           </select>
        </div>

        {/* Location Logic based on Operation Type */}
        <div className="grid grid-cols-2 gap-4">
           {type === 'GRN' && (
             <div className="col-span-2">
                <label className="form-label">To Location (Receive At)</label>
                <select className="form-input" onChange={e => setFormData({...formData, to: e.target.value})}>
                   <option value="">-- Select Warehouse/Shop --</option>
                   {locations.filter(l => l.type !== 'Quarantine').map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                </select>
             </div>
           )}

           {type === 'TRANSFER' && (
             <>
               <div>
                  <label className="form-label">From (Source)</label>
                  <select className="form-input" onChange={e => setFormData({...formData, from: e.target.value})}>
                    <option value="">-- From --</option>
                    {locations.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                  </select>
               </div>
               <div>
                  <label className="form-label">To (Destination)</label>
                  <select className="form-input" onChange={e => setFormData({...formData, to: e.target.value})}>
                    <option value="">-- To --</option>
                    {locations.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                  </select>
               </div>
             </>
           )}

           {type === 'ADJUST' && (
              <div className="col-span-2">
                <label className="form-label">Location (Where is the issue?)</label>
                <select className="form-input" onChange={e => setFormData({...formData, from: e.target.value})}>
                   <option value="">-- Select Location --</option>
                   {locations.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                </select>
                <p className="text-xs text-orange-500 mt-1">* Items will be moved to "Damaged/Quarantine"</p>
              </div>
           )}
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div>
              <label className="form-label">Quantity</label>
              <input type="number" className="form-input" placeholder="0" onChange={e => setFormData({...formData, qty: e.target.value})} />
           </div>
           <div>
              <label className="form-label">Reference / Note</label>
              <input type="text" className="form-input" placeholder="PO-001 / Reason" onChange={e => setFormData({...formData, ref: e.target.value})} />
           </div>
        </div>

        {/* Batch/Expiry (Mock UI only for GRN) */}
        {type === 'GRN' && (
           <div className="p-3 bg-gray-50 dark:bg-slate-700/50 rounded-lg border border-dashed border-gray-300 dark:border-slate-600">
              <p className="text-xs font-bold text-slate-500 mb-2 uppercase">Batch Control</p>
              <div className="grid grid-cols-2 gap-4">
                 <input type="text" className="form-input text-xs" placeholder="Batch Number" />
                 <input type="date" className="form-input text-xs" />
              </div>
           </div>
        )}

        <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 dark:border-slate-700 mt-4">
           <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-800">Cancel</button>
           <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-500/30">
              Confirm {type}
           </button>
        </div>
      </form>
    </Modal>
  );
};

export default InventoryManagement;