import React, { useState } from 'react';
import { products as initialProducts, categories, productLogs } from '../data/productData';
import { 
  Package, Search, Plus, Filter, MoreVertical, 
  Tag, Layers, BarChart3, AlertCircle, History, Edit3, Archive, Image as ImageIcon, CheckCircle2 
} from 'lucide-react';
import Modal from '../components/Modal';

const ProductManagement = () => {
  const [productList, setProductList] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('list'); 
  
  // Stats Calculation
  const totalProducts = productList.length;
  const totalStock = productList.reduce((acc, prod) => acc + prod.variants.reduce((vAcc, v) => vAcc + v.stock, 0), 0);
  const lowStockItems = productList.filter(p => p.variants.some(v => v.stock < p.inventoryRules.minStock)).length;

  return (
    <div className="space-y-8 animate-fadeIn pb-10">
      
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Inventory Manager</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your products, variants, and stock levels efficiently.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 active:scale-95"
        >
          <Plus size={20} />
          <span>Add Product</span>
        </button>
      </div>

      {/* 2. Modern KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Products" 
          value={totalProducts} 
          icon={<Package className="text-white" size={24} />} 
          bg="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <StatCard 
          title="Stock Value (LKR)" 
          value={(totalStock * 2500).toLocaleString()} 
          icon={<BarChart3 className="text-white" size={24} />} 
          bg="bg-gradient-to-br from-emerald-500 to-teal-600"
        />
        <StatCard 
          title="Low Stock Items" 
          value={lowStockItems} 
          icon={<AlertCircle className="text-white" size={24} />} 
          bg="bg-gradient-to-br from-rose-500 to-pink-600"
        />
      </div>

      {/* 3. Navigation & Filters */}
      <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-wrap gap-2">
         {['list', 'categories', 'history'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all capitalize
              ${activeTab === tab 
                ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}
            >
              {tab === 'list' ? 'All Products' : tab}
            </button>
         ))}
      </div>

      {/* 4. CONTENT AREA */}
      {activeTab === 'list' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
          {/* Search Toolbar */}
          <div className="p-5 border-b border-gray-100 dark:border-slate-700 flex flex-col sm:flex-row gap-4 justify-between bg-slate-50/50 dark:bg-slate-800/50">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm" 
              />
            </div>
            <button className="px-4 py-2.5 border border-gray-200 dark:border-slate-600 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 font-medium flex items-center gap-2 transition-colors shadow-sm bg-white dark:bg-slate-800">
              <Filter size={18} /> Filters
            </button>
          </div>

          {/* Styled Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-5">Product Info</th>
                  <th className="p-5">Category & Brand</th>
                  <th className="p-5 text-right">Price</th>
                  <th className="p-5 text-center">Inventory</th>
                  <th className="p-5 text-center">Status</th>
                  <th className="p-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {productList.map((product) => {
                  const totalVariantStock = product.variants.reduce((acc, v) => acc + v.stock, 0);
                  return (
                    <tr key={product.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors group">
                      <td className="p-5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-slate-700 overflow-hidden border border-gray-200 dark:border-slate-600">
                            <img src={product.image} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-800 dark:text-white text-sm">{product.name}</p>
                            <p className="text-xs text-slate-500 font-mono mt-0.5">{product.sku}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-5">
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{product.category}</span>
                            <span className="text-xs text-slate-500">{product.brand}</span>
                        </div>
                      </td>
                      <td className="p-5 text-right">
                          <span className="font-bold text-slate-800 dark:text-slate-200">
                            LKR {product.basePrice.toLocaleString()}
                          </span>
                      </td>
                      <td className="p-5 text-center">
                           <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ring-1 ring-inset ${
                               totalVariantStock < product.inventoryRules.minStock 
                               ? 'bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-400' 
                               : 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-900/30 dark:text-emerald-400'
                           }`}>
                               {totalVariantStock} Units
                           </span>
                      </td>
                      <td className="p-5 text-center">
                        <StatusBadge status={product.status} />
                      </td>
                      <td className="p-5 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <ActionBtn icon={<Edit3 size={16} />} color="blue" />
                              <ActionBtn icon={<Archive size={16} />} color="red" />
                          </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-8 text-center">
              <History size={48} className="mx-auto text-slate-300 mb-4" />
              <h3 className="text-lg font-bold text-slate-700 dark:text-white">Audit Logs</h3>
              <p className="text-slate-500">History view styling updated (See Mock Data)</p>
          </div>
      )}

      {/* 5. Modern Add Product Modal */}
      <ProductFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} categories={categories} />

    </div>
  );
};

// --- Sub Components ---

const StatCard = ({ title, value, icon, bg }) => (
    <div className="relative overflow-hidden bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 group hover:-translate-y-1 transition-transform duration-300">
        <div className={`absolute top-0 right-0 p-4 rounded-bl-3xl ${bg} opacity-10 group-hover:opacity-20 transition-opacity`}>
            {icon}
        </div>
        <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center shadow-lg shadow-blue-500/20`}>
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{value}</h3>
            </div>
        </div>
    </div>
);

const StatusBadge = ({ status }) => {
    const isActive = status === 'Active';
    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
            isActive 
            ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800' 
            : 'bg-slate-100 text-slate-600 border-slate-200'
        }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-blue-600' : 'bg-slate-500'}`}></span>
            {status}
        </span>
    );
};

const ActionBtn = ({ icon, color }) => (
    <button className={`p-2 rounded-lg transition-colors ${
        color === 'blue' 
        ? 'text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30' 
        : 'text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30'
    }`}>
        {icon}
    </button>
);

// --- IMPROVED FORM MODAL ---
const ProductFormModal = ({ isOpen, onClose, categories }) => {
    const [formTab, setFormTab] = useState('basic'); 

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Product" size="lg">
            <div className="flex flex-col h-full">
                
                {/* Form Progress Steps */}
                <div className="flex items-center gap-2 mb-8 bg-slate-50 dark:bg-slate-900/50 p-1.5 rounded-xl">
                    {['Basic Info', 'Pricing & Tax', 'Variants', 'Inventory'].map((tab) => {
                        const tabKey = tab.split(' ')[0].toLowerCase();
                        const isActive = formTab === tabKey;
                        return (
                            <button
                                key={tabKey}
                                onClick={() => setFormTab(tabKey)}
                                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2
                                ${isActive 
                                    ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-white shadow-sm ring-1 ring-gray-200 dark:ring-slate-600' 
                                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'}`}
                            >
                                {isActive && <CheckCircle2 size={14} />}
                                {tab}
                            </button>
                        )
                    })}
                </div>

                <form className="space-y-6">
                    {formTab === 'basic' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
                            <div className="col-span-2">
                                <label className="form-label">Product Name</label>
                                <input type="text" className="form-input" placeholder="e.g. Wireless Noise Cancelling Headphones" autoFocus />
                            </div>
                            
                            <div>
                                <label className="form-label">SKU Code</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">#</span>
                                    <input type="text" className="form-input pl-7 font-mono" placeholder="PROD-001" />
                                </div>
                            </div>
                            
                            <div>
                                <label className="form-label">Brand Name</label>
                                <input type="text" className="form-input" placeholder="e.g. Sony" />
                            </div>

                            <div>
                                <label className="form-label">Category</label>
                                <select className="form-input">
                                    <option value="">Select Category...</option>
                                    {categories.map(c => <option key={c.id}>{c.name}</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="form-label">Unit (UOM)</label>
                                <select className="form-input">
                                    <option>Piece (pcs)</option>
                                    <option>Kilogram (kg)</option>
                                    <option>Box (box)</option>
                                </select>
                            </div>

                            <div className="col-span-2">
                                <label className="form-label">Description</label>
                                <textarea className="form-input resize-none" rows="3" placeholder="Enter detailed product description..."></textarea>
                            </div>
                        </div>
                    )}

                    {formTab === 'pricing' && (
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
                            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800 col-span-2 flex items-center gap-3">
                                <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg text-blue-600 dark:text-white"><Tag size={20} /></div>
                                <div>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white">Pricing Strategy</p>
                                    <p className="text-xs text-slate-500">Base prices are calculated before tax.</p>
                                </div>
                            </div>

                            <div>
                                <label className="form-label">Cost Price (LKR)</label>
                                <input type="number" className="form-input" placeholder="0.00" />
                            </div>
                            <div>
                                <label className="form-label">Selling Price (LKR)</label>
                                <input type="number" className="form-input" placeholder="0.00" />
                            </div>

                            <div>
                                <label className="form-label">Tax Rate</label>
                                <select className="form-input">
                                    <option>VAT (18%)</option>
                                    <option>None (0%)</option>
                                </select>
                            </div>
                         </div>
                    )}
                    
                    {/* Placeholder for other tabs */}
                    {['variants', 'inventory'].includes(formTab) && (
                        <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-xl bg-gray-50 dark:bg-slate-800/50">
                            <Layers size={48} className="text-slate-300 mb-2" />
                            <p className="text-slate-500 font-medium">Advanced Configuration</p>
                            <p className="text-xs text-slate-400">This section will be implemented in the next step.</p>
                        </div>
                    )}

                    {/* Footer Actions */}
                    <div className="pt-6 mt-4 flex items-center justify-between border-t border-gray-100 dark:border-slate-700">
                        <button type="button" onClick={onClose} className="text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors">
                            Cancel
                        </button>
                        <div className="flex gap-3">
                            <button type="button" className="px-5 py-2 rounded-xl text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-slate-700 dark:text-blue-400 transition-colors">
                                Save as Draft
                            </button>
                            <button type="button" className="px-6 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all active:scale-95">
                                Create Product
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </Modal>
    );
}

export default ProductManagement;