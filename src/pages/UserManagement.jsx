import React, { useState } from 'react';
import { users as initialUsers, roles, permissionsMatrix, auditLogs } from '../data/mockData';
import { Users, Shield, Activity, Plus, MoreVertical, Check, X, Search, Filter, Save } from 'lucide-react';
import Modal from '../components/Modal';

const UserManagement = () => {
  const [activeTab, setActiveTab] = useState('users');
  
  // State Management
  const [userList, setUserList] = useState(initialUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form Data Handling
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Viewer',
    status: 'Active'
  });

  // User Save Function
  const handleSaveUser = (e) => {
    e.preventDefault();
    
    if(!formData.name || !formData.email) return alert("Please fill all fields");

    const newUser = {
      id: userList.length + 1,
      ...formData,
      lastLogin: 'Never',
    };

    setUserList([newUser, ...userList]);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', role: 'Viewer', status: 'Active' });
    // In a real app, you would show a success toast here
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">User & Role Management</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage system access, user roles, and security logs.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-blue-500/30"
        >
          <Plus size={18} />
          <span>Add New User</span>
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 dark:border-slate-700">
        <nav className="flex gap-6">
          <TabButton active={activeTab === 'users'} onClick={() => setActiveTab('users')} icon={<Users size={18} />} label="Users List" />
          <TabButton active={activeTab === 'roles'} onClick={() => setActiveTab('roles')} icon={<Shield size={18} />} label="Roles & Permissions" />
          <TabButton active={activeTab === 'audit'} onClick={() => setActiveTab('audit')} icon={<Activity size={18} />} label="Audit Logs" />
        </nav>
      </div>

      {/* ================= TAB 01: USERS LIST ================= */}
      {activeTab === 'users' && (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
          {/* Filters Bar */}
           <div className="p-4 border-b border-gray-200 dark:border-slate-700 flex gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="text" placeholder="Search users..." className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 uppercase text-xs font-semibold">
              <tr>
                <th className="p-4">User Details</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Last Login</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
              {userList.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-white">{user.name}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                      user.status === 'Active' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800'
                      : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-600 dark:text-slate-400">{user.lastLogin}</td>
                  <td className="p-4 text-right">
                    <button className="text-slate-400 hover:text-blue-600 p-2"><MoreVertical size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ================= TAB 02: ROLES & PERMISSIONS ================= */}
      {activeTab === 'roles' && (
        <div className="grid lg:grid-cols-3 gap-6 animate-fadeIn">
          {/* Roles List */}
          <div className="lg:col-span-1 space-y-4">
             {roles.map(role => (
                <div key={role.id} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm hover:border-blue-500 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">{role.name}</h3>
                        <Shield size={16} className="text-slate-400 group-hover:text-blue-500" />
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{role.description}</p>
                    <div className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded inline-block">
                        {role.usersCount} Active Users
                    </div>
                </div>
             ))}
          </div>

          {/* Permission Matrix */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden shadow-sm">
             <div className="p-4 border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-700/50">
                <h3 className="font-bold text-slate-800 dark:text-white">Permission Matrix</h3>
                <p className="text-xs text-slate-500">View and manage access control across modules</p>
             </div>
             <table className="w-full text-left">
                <thead>
                    <tr className="border-b border-gray-200 dark:border-slate-700">
                        <th className="p-4 text-xs uppercase text-slate-500 font-semibold">Module / Action</th>
                        <th className="p-4 text-center text-xs uppercase text-slate-500 font-semibold">Admin</th>
                        <th className="p-4 text-center text-xs uppercase text-slate-500 font-semibold">Manager</th>
                        <th className="p-4 text-center text-xs uppercase text-slate-500 font-semibold">Cashier</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                    {permissionsMatrix.map((perm, idx) => (
                        <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-slate-700/30">
                            <td className="p-3 pl-4">
                                <p className="font-medium text-slate-800 dark:text-white text-sm">{perm.action}</p>
                                <p className="text-xs text-slate-500">{perm.module}</p>
                            </td>
                            <td className="p-3 text-center text-green-500"><Check size={18} className="mx-auto" /></td>
                            <td className="p-3 text-center">
                                {perm.manager ? <Check size={18} className="mx-auto text-green-500" /> : <X size={18} className="mx-auto text-red-400 opacity-50" />}
                            </td>
                            <td className="p-3 text-center">
                                {perm.cashier ? <Check size={18} className="mx-auto text-green-500" /> : <X size={18} className="mx-auto text-red-400 opacity-50" />}
                            </td>
                        </tr>
                    ))}
                </tbody>
             </table>
          </div>
        </div>
      )}

      {/* ================= TAB 03: AUDIT LOGS ================= */}
      {activeTab === 'audit' && (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 animate-fadeIn">
             <div className="p-4 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center">
                <h3 className="font-bold text-slate-800 dark:text-white">Recent Activity Log</h3>
                <button className="text-sm text-blue-600 hover:underline">Export Log</button>
             </div>
             <div className="divide-y divide-gray-100 dark:divide-slate-700">
                {auditLogs.map((log) => (
                    <div key={log.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-700/30 transition-colors gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                                <Activity size={16} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-800 dark:text-white">
                                    <span className="font-bold text-blue-600 dark:text-blue-400">{log.user}</span> {log.action} <span className="font-semibold text-slate-700 dark:text-slate-300">{log.target}</span>
                                </p>
                                <p className="text-xs text-slate-400">IP: 192.168.1.1 • Session ID: #8823</p>
                            </div>
                        </div>
                        <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded whitespace-nowrap">{log.timestamp}</span>
                    </div>
                ))}
             </div>
        </div>
      )}


      {/* ================= ADD USER MODAL ================= */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New User">
        <form onSubmit={handleSaveUser} className="space-y-4">
          
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Ex: Deshan Mahesh"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Ex: deshan@nexigen.lk"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Role</label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="Super Admin">Super Admin</option>
                <option value="Manager">Manager</option>
                <option value="Cashier">Cashier</option>
                <option value="Store Keeper">Store Keeper</option>
                <option value="Viewer">Viewer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-lg shadow-blue-500/30 flex items-center gap-2 transition-transform active:scale-95"
            >
              <Save size={18} />
              Save User
            </button>
          </div>

        </form>
      </Modal>

    </div>
  );
};

// Tab Button Component
const TabButton = ({ active, onClick, icon, label }) => (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 pb-3 border-b-2 transition-all font-medium text-sm
      ${active 
          ? 'border-blue-600 text-blue-600 dark:text-blue-400' 
          : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
    >
      {icon}
      {label}
    </button>
);

export default UserManagement;