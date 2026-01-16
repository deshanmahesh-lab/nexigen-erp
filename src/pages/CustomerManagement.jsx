import React, { useState } from 'react';
import { customers as initialCustomers, segments, loyaltyLogs } from '../data/customerData';
import Modal from '../components/Modal';
import { 
  Users, Search, Plus, Filter, Crown, CreditCard, 
  Phone, Mail, MapPin, Award, TrendingUp, AlertCircle, CheckCircle2 
} from 'lucide-react';

const CustomerManagement = () => {
  const [customerList, setCustomerList] = useState(initialCustomers);
  const [activeTab, setActiveTab] = useState('list'); // list, loyalty, credit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // --- STATS CALCULATION ---
  const totalCustomers = customerList.length;
  const totalLiability = customerList.reduce((acc, c) => acc + c.loyaltyPoints, 0); // Points Value
  const totalCreditDue = customerList.reduce((acc, c) => acc + c.creditUsed, 0);

  // Filter Logic
  const filteredCustomers = customerList.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.phone.includes(searchQuery)
  );

  return (
    <div className="space-y-8 animate-fadeIn pb-10">
      
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Customer Relationships (CRM)</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage profiles, loyalty points, and credit limits.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
        >
          <Plus size={20} />
          <span>Add Customer</span>
        </button>
      </div>

      {/* 2. KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Customers" 
          value={totalCustomers} 
          icon={<Users className="text-white" />} 
          bg="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <StatCard 
          title="Loyalty Liability (Pts)" 
          value={totalLiability.toLocaleString()} 
          sub="Points to be redeemed"
          icon={<Crown className="text-white" />} 
          bg="bg-gradient-to-br from-yellow-500 to-amber-600"
        />
        <StatCard 
          title="Outstanding Credit" 
          value={`LKR ${totalCreditDue.toLocaleString()}`} 
          icon={<CreditCard className="text-white" />} 
          bg="bg-gradient-to-br from-purple-500 to-indigo-600"
        />
      </div>

      {/* 3. Navigation Tabs */}
      <div className="flex gap-4 border-b border-gray-200 dark:border-slate-700">
         <TabButton active={activeTab === 'list'} onClick={() => setActiveTab('list')} label="All Customers" icon={<Users size={18} />} />
         <TabButton active={activeTab === 'loyalty'} onClick={() => setActiveTab('loyalty')} label="Loyalty Program" icon={<Crown size={18} />} />
         <TabButton active={activeTab === 'credit'} onClick={() => setActiveTab('credit')} label="Credit Control" icon={<CreditCard size={18} />} />
      </div>

      {/* 4. CONTENT AREA */}
      
      {/* --- TAB: CUSTOMER LIST --- */}
      {activeTab === 'list' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
          {/* Toolbar */}
          <div className="p-5 border-b border-gray-100 dark:border-slate-700 flex flex-col sm:flex-row gap-4 justify-between bg-slate-50/50 dark:bg-slate-800/50">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by Name or Phone..." 
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="px-4 py-2.5 border border-gray-200 dark:border-slate-600 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 font-medium flex items-center gap-2 bg-white dark:bg-slate-800">
              <Filter size={18} /> Segments
            </button>
          </div>

          <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-5">Customer Profile</th>
                  <th className="p-5">Segment</th>
                  <th className="p-5 text-right">Total Spend</th>
                  <th className="p-5 text-center">Loyalty Pts</th>
                  <th className="p-5 text-right">Credit Due</th>
                  <th className="p-5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {filteredCustomers.map((cust) => (
                  <tr key={cust.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 flex items-center justify-center font-bold text-lg">
                            {cust.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white text-sm">{cust.name}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1"><Phone size={10} /> {cust.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-5">
                        <SegmentBadge segment={cust.segment} />
                    </td>
                    <td className="p-5 text-right font-medium text-slate-700 dark:text-slate-300">
                        {cust.totalSpend.toLocaleString()}
                    </td>
                    <td className="p-5 text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-yellow-50 text-yellow-700 border border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800/30 font-bold text-xs">
                            <Crown size={12} /> {cust.loyaltyPoints}
                        </span>
                    </td>
                    <td className="p-5 text-right">
                         <span className={`font-bold ${cust.creditUsed > (cust.creditLimit * 0.8) ? 'text-red-600' : 'text-slate-600 dark:text-slate-400'}`}>
                            {cust.creditUsed > 0 ? cust.creditUsed.toLocaleString() : '-'}
                         </span>
                    </td>
                    <td className="p-5 text-center">
                        <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800">
                            {cust.status}
                        </span>
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      )}

      {/* --- TAB: LOYALTY PROGRAM --- */}
      {activeTab === 'loyalty' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
              {/* Program Config Card */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10"><Crown size={100} /></div>
                  <h3 className="text-xl font-bold mb-1">Nexigen Rewards</h3>
                  <p className="text-slate-400 text-sm mb-6">Active Configuration</p>
                  
                  <div className="space-y-4">
                      <div className="flex justify-between items-center bg-white/10 p-3 rounded-xl">
                          <span className="text-sm font-medium">Earn Rate</span>
                          <span className="font-bold text-yellow-400">1 Pt = LKR 100 Spend</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/10 p-3 rounded-xl">
                          <span className="text-sm font-medium">Redemption</span>
                          <span className="font-bold text-green-400">1 Pt = LKR 1.00</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/10 p-3 rounded-xl">
                          <span className="text-sm font-medium">Min Redeem</span>
                          <span className="font-bold">500 Points</span>
                      </div>
                  </div>
              </div>

              {/* Recent Transactions */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
                  <h3 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                      <Award size={20} className="text-blue-500" /> Recent Loyalty Activity
                  </h3>
                  <div className="space-y-3">
                      {loyaltyLogs.map(log => (
                          <div key={log.id} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                              <div className="flex items-center gap-3">
                                  <div className={`p-2 rounded-full ${log.action === 'EARN' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                                      {log.action === 'EARN' ? <TrendingUp size={16} /> : <Crown size={16} />}
                                  </div>
                                  <div>
                                      <p className="text-sm font-bold text-slate-800 dark:text-white">{log.customer}</p>
                                      <p className="text-xs text-slate-500">{log.date} • Ref: {log.ref}</p>
                                  </div>
                              </div>
                              <span className={`font-bold ${log.action === 'EARN' ? 'text-green-600' : 'text-orange-600'}`}>
                                  {log.action === 'EARN' ? '+' : ''}{log.points} Pts
                              </span>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      )}

      {/* --- TAB: CREDIT CONTROL --- */}
      {activeTab === 'credit' && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
               <div className="p-6 border-b border-gray-100 dark:border-slate-700">
                   <h3 className="font-bold text-slate-800 dark:text-white">Credit Utilization Report</h3>
                   <p className="text-xs text-slate-500">Customers nearing credit limits (Risk Management)</p>
               </div>
               <div className="p-6 grid gap-6">
                   {customerList.filter(c => c.creditLimit > 0).map(c => {
                       const percentage = (c.creditUsed / c.creditLimit) * 100;
                       return (
                           <div key={c.id} className="space-y-2">
                               <div className="flex justify-between items-end">
                                   <div>
                                       <h4 className="font-bold text-slate-700 dark:text-slate-200">{c.name}</h4>
                                       <p className="text-xs text-slate-500">Limit: {c.creditLimit.toLocaleString()}</p>
                                   </div>
                                   <div className="text-right">
                                       <span className={`font-bold ${percentage > 80 ? 'text-red-600' : 'text-blue-600'}`}>
                                           {c.creditUsed.toLocaleString()}
                                       </span>
                                       <span className="text-xs text-slate-400 block">Used</span>
                                   </div>
                               </div>
                               {/* Progress Bar */}
                               <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                   <div 
                                      className={`h-full rounded-full transition-all duration-500 ${
                                          percentage > 90 ? 'bg-red-500' : percentage > 50 ? 'bg-yellow-500' : 'bg-green-500'
                                      }`} 
                                      style={{ width: `${percentage}%` }}
                                   ></div>
                               </div>
                           </div>
                       )
                   })}
               </div>
          </div>
      )}

      {/* 5. ADD CUSTOMER MODAL */}
      <CustomerFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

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

const SegmentBadge = ({ segment }) => {
    const seg = segments.find(s => s.id === segment) || segments[1];
    return (
        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${seg.color}`}>
            {seg.name}
        </span>
    );
};

// --- CUSTOMER FORM MODAL ---
const CustomerFormModal = ({ isOpen, onClose }) => {
    const [formStep, setFormStep] = useState(1);

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Register New Customer" size="lg">
            <div className="space-y-6">
                
                <div className="flex justify-between items-center mb-6">
                    <div className={`flex-1 h-1 rounded-full ${formStep >= 1 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                    <div className="px-2 text-xs font-bold text-slate-500">PROFILE</div>
                    <div className={`flex-1 h-1 rounded-full ${formStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                    <div className="px-2 text-xs font-bold text-slate-500">FINANCIAL</div>
                    <div className={`flex-1 h-1 rounded-full ${formStep >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                </div>

                <form className="space-y-4">
                    {/* Basic Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="form-label">Full Name</label>
                            <input type="text" className="form-input" placeholder="e.g. Kasun Perera" autoFocus />
                        </div>
                        <div>
                            <label className="form-label">Mobile Number (Unique ID)</label>
                            <input type="text" className="form-input" placeholder="07XXXXXXXX" />
                        </div>
                         <div>
                            <label className="form-label">Email Address</label>
                            <input type="email" className="form-input" placeholder="email@domain.com" />
                        </div>
                        <div className="col-span-2">
                            <label className="form-label">Address</label>
                            <input type="text" className="form-input" placeholder="Street, City" />
                        </div>
                    </div>

                    {/* Financial Settings */}
                    <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-dashed border-gray-200 dark:border-slate-600">
                        <h4 className="font-bold text-sm text-slate-700 dark:text-white mb-3 flex items-center gap-2">
                            <CreditCard size={16} /> Financial Settings
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label className="form-label">Customer Type</label>
                                <select className="form-input">
                                    <option>Retail (Cash)</option>
                                    <option>Wholesale</option>
                                    <option>Credit Customer</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label">Credit Limit (LKR)</label>
                                <input type="number" className="form-input" placeholder="0.00" />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 dark:border-slate-700">
                        <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
                        <button type="button" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30">
                            Save Customer
                        </button>
                    </div>
                </form>
            </div>
        </Modal>
    );
};

export default CustomerManagement;