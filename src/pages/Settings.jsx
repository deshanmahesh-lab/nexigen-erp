import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, Building, DollarSign, ShoppingCart, 
  Shield, Bell, Save, RotateCcw, Database, Activity, ToggleLeft, ToggleRight 
} from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [isSaved, setIsSaved] = useState(false);

  // --- MOCK CONFIGURATION STATE ---
  const [config, setConfig] = useState({
    // 1. Company Profile
    companyName: 'Nexigen ERP Solutions',
    phone: '011-2345678',
    email: 'admin@nexigen.lk',
    address: 'No 123, Tech Park, Colombo 03',
    currency: 'LKR',
    
    // 2. Finance
    taxRate: 18,
    fiscalYearStart: '04-01', // April 1st
    allowNegativeStock: false,
    
    // 3. Sales & POS
    invoicePrefix: 'INV-',
    enableDiscounts: true,
    requireCustomerDetails: false,
    
    // 4. Security
    twoFactorAuth: true,
    sessionTimeout: 30, // Minutes
    dataBackupFrequency: 'Daily'
  });

  // Handle Input Change
  const handleChange = (field, value) => {
    setConfig({ ...config, [field]: value });
    setIsSaved(false);
  };

  // Simulate Save
  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
    // API Call would go here
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">System Configuration</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage global settings, preferences, and security protocols.</p>
        </div>
        <div className="flex gap-3">
            <button className="px-4 py-2 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-gray-200 dark:border-slate-600 rounded-xl font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors">
                <RotateCcw size={18} /> Reset
            </button>
            <button 
                onClick={handleSave}
                className={`px-6 py-2 text-white rounded-xl font-medium flex items-center gap-2 shadow-lg transition-all active:scale-95 ${isSaved ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
                <Save size={18} /> {isSaved ? 'Saved!' : 'Save Changes'}
            </button>
        </div>
      </div>

      {/* 2. Main Layout (Sidebar + Content) */}
      <div className="flex flex-col lg:flex-row gap-6">
          
          {/* Sidebar Navigation */}
          <div className="w-full lg:w-64 flex flex-col gap-1">
              <NavButton active={activeTab === 'general'} onClick={() => setActiveTab('general')} icon={<Building size={18} />} label="Company Profile" />
              <NavButton active={activeTab === 'finance'} onClick={() => setActiveTab('finance')} icon={<DollarSign size={18} />} label="Finance & Tax" />
              <NavButton active={activeTab === 'inventory'} onClick={() => setActiveTab('inventory')} icon={<ShoppingCart size={18} />} label="Sales & Inventory" />
              <NavButton active={activeTab === 'security'} onClick={() => setActiveTab('security')} icon={<Shield size={18} />} label="Security & Access" />
              <NavButton active={activeTab === 'backup'} onClick={() => setActiveTab('backup')} icon={<Database size={18} />} label="Data & Backup" />
              <NavButton active={activeTab === 'logs'} onClick={() => setActiveTab('logs')} icon={<Activity size={18} />} label="Audit Logs" />
          </div>

          {/* Content Area */}
          <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 min-h-[500px]">
              
              {/* --- GENERAL SETTINGS --- */}
              {activeTab === 'general' && (
                  <div className="space-y-6 animate-fadeIn">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-gray-100 dark:border-slate-700 pb-3">Company Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <InputGroup label="Company Name" value={config.companyName} onChange={(e) => handleChange('companyName', e.target.value)} />
                          <InputGroup label="Contact Phone" value={config.phone} onChange={(e) => handleChange('phone', e.target.value)} />
                          <InputGroup label="Official Email" value={config.email} onChange={(e) => handleChange('email', e.target.value)} />
                          <InputGroup label="Base Currency" value={config.currency} onChange={(e) => handleChange('currency', e.target.value)} />
                          <div className="md:col-span-2">
                              <label className="text-xs font-bold text-slate-500 mb-1 block uppercase">Address (For Invoice)</label>
                              <textarea 
                                className="form-input" rows="3" 
                                value={config.address} onChange={(e) => handleChange('address', e.target.value)}
                              ></textarea>
                          </div>
                      </div>
                  </div>
              )}

              {/* --- FINANCE SETTINGS --- */}
              {activeTab === 'finance' && (
                  <div className="space-y-6 animate-fadeIn">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-gray-100 dark:border-slate-700 pb-3">Financial Configuration</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <InputGroup label="Default VAT Rate (%)" type="number" value={config.taxRate} onChange={(e) => handleChange('taxRate', e.target.value)} />
                          <InputGroup label="Fiscal Year Start (MM-DD)" value={config.fiscalYearStart} onChange={(e) => handleChange('fiscalYearStart', e.target.value)} />
                      </div>
                      
                      <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800/50 mt-4">
                          <h4 className="font-bold text-yellow-800 dark:text-yellow-500 mb-1 flex items-center gap-2"><Shield size={16} /> Restricted Zone</h4>
                          <p className="text-xs text-yellow-700 dark:text-yellow-400">Changing Financial settings affects historical reports. Only Super Admin can modify these.</p>
                      </div>
                  </div>
              )}

              {/* --- INVENTORY SETTINGS --- */}
              {activeTab === 'inventory' && (
                  <div className="space-y-6 animate-fadeIn">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-gray-100 dark:border-slate-700 pb-3">Operational Rules</h3>
                      
                      <div className="space-y-4">
                          <ToggleItem 
                            label="Allow Negative Stock" 
                            desc="Allow POS sales even if inventory count is zero."
                            checked={config.allowNegativeStock} 
                            onChange={() => handleChange('allowNegativeStock', !config.allowNegativeStock)} 
                          />
                          <ToggleItem 
                            label="Enable Invoice Discounts" 
                            desc="Cashiers can give manual discounts at checkout."
                            checked={config.enableDiscounts} 
                            onChange={() => handleChange('enableDiscounts', !config.enableDiscounts)} 
                          />
                          <ToggleItem 
                            label="Mandatory Customer Details" 
                            desc="Require customer phone/name for every sale."
                            checked={config.requireCustomerDetails} 
                            onChange={() => handleChange('requireCustomerDetails', !config.requireCustomerDetails)} 
                          />
                      </div>

                      <div className="grid grid-cols-2 gap-6 mt-6">
                          <InputGroup label="Invoice Number Prefix" value={config.invoicePrefix} onChange={(e) => handleChange('invoicePrefix', e.target.value)} />
                      </div>
                  </div>
              )}

              {/* --- SECURITY SETTINGS --- */}
              {activeTab === 'security' && (
                  <div className="space-y-6 animate-fadeIn">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-gray-100 dark:border-slate-700 pb-3">Security & Access</h3>
                      <div className="space-y-4">
                          <ToggleItem 
                            label="Two-Factor Authentication (2FA)" 
                            desc="Enforce OTP login for Admin and Manager roles."
                            checked={config.twoFactorAuth} 
                            onChange={() => handleChange('twoFactorAuth', !config.twoFactorAuth)} 
                          />
                      </div>
                      <div className="grid grid-cols-2 gap-6 mt-4">
                          <InputGroup label="Session Timeout (Minutes)" type="number" value={config.sessionTimeout} onChange={(e) => handleChange('sessionTimeout', e.target.value)} />
                      </div>
                  </div>
              )}

              {/* --- BACKUP SETTINGS --- */}
              {activeTab === 'backup' && (
                  <div className="space-y-6 animate-fadeIn text-center py-10">
                      <Database size={48} className="mx-auto text-blue-500 mb-4" />
                      <h3 className="text-xl font-bold text-slate-800 dark:text-white">Database Management</h3>
                      <p className="text-slate-500 max-w-md mx-auto">
                          Last backup was taken on <b>Today, 10:00 AM</b>. <br/>
                          Automated backups are enabled ({config.dataBackupFrequency}).
                      </p>
                      <div className="flex justify-center gap-4 mt-6">
                          <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg">Download Backup</button>
                          <button className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold">Restore Data</button>
                      </div>
                  </div>
              )}

              {/* --- AUDIT LOGS --- */}
              {activeTab === 'logs' && (
                  <div className="space-y-4 animate-fadeIn">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-gray-100 dark:border-slate-700 pb-3">Recent Configuration Changes</h3>
                      {[1,2,3].map((i) => (
                          <div key={i} className="flex gap-3 p-3 bg-gray-50 dark:bg-slate-700/30 rounded-xl text-sm">
                              <span className="font-mono text-slate-400">10:3{i} AM</span>
                              <p className="text-slate-700 dark:text-slate-300">
                                  <span className="font-bold">Super Admin</span> changed 
                                  <span className="font-bold text-blue-600"> Tax Rate</span> from 15% to 18%.
                              </p>
                          </div>
                      ))}
                  </div>
              )}

          </div>
      </div>
    </div>
  );
};

// --- SUB COMPONENTS ---

const NavButton = ({ active, onClick, icon, label }) => (
    <button 
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-left
        ${active 
            ? 'bg-blue-600 text-white shadow-md' 
            : 'text-slate-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-700'}`}
    >
        {icon}
        <span>{label}</span>
    </button>
);

const InputGroup = ({ label, value, onChange, type = "text" }) => (
    <div>
        <label className="text-xs font-bold text-slate-500 mb-1.5 block uppercase tracking-wide">{label}</label>
        <input 
            type={type} 
            className="form-input" 
            value={value} 
            onChange={onChange} 
        />
    </div>
);

const ToggleItem = ({ label, desc, checked, onChange }) => (
    <div className="flex justify-between items-center p-4 border border-gray-100 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
        <div>
            <h4 className="font-bold text-slate-800 dark:text-white">{label}</h4>
            <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
        </div>
        <button onClick={onChange} className={`transition-colors ${checked ? 'text-green-500' : 'text-slate-300'}`}>
            {checked ? <ToggleRight size={40} /> : <ToggleLeft size={40} />}
        </button>
    </div>
);

export default Settings;