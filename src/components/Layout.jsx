import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, ShoppingCart, Users, BarChart3, Settings, 
  Menu, X, Moon, Sun, Globe, LogOut, Tag, Printer, HeartHandshake, Truck, RotateCcw // <--- RotateCcw Icon එක එකතු කළා Returns වලට
} from 'lucide-react';

const Layout = ({ children, userRole, onLogout, activePage, onNavigate }) => {
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');

  // Theme Logic
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Menu Items (Full List)
  const allMenuItems = [
    { 
      id: 1, 
      key: 'dashboard',
      title: language === 'en' ? 'Dashboard' : 'පාලක පුවරුව', 
      icon: <LayoutDashboard size={20} />,
      allowedRoles: ['Super Admin', 'Manager', 'Cashier', 'Store Keeper']
    },
    { 
      id: 2, 
      key: 'products',
      title: language === 'en' ? 'Product Master' : 'භාණ්ඩ ලැයිස්තුව', 
      icon: <Tag size={20} />,
      allowedRoles: ['Super Admin', 'Manager']
    },
    { 
      id: 3, 
      key: 'inventory',
      title: language === 'en' ? 'Inventory / Stock' : 'තොග පාලනය', 
      icon: <ShoppingCart size={20} />,
      allowedRoles: ['Super Admin', 'Manager', 'Store Keeper']
    },
    { 
      id: 4, 
      key: 'purchases', 
      title: language === 'en' ? 'Procurement' : 'මිලදී ගැනීම්', 
      icon: <Truck size={20} />, 
      allowedRoles: ['Super Admin', 'Manager'] 
    },
    { 
      id: 5, 
      key: 'returns', // <--- අලුත් Returns Module එක
      title: language === 'en' ? 'Returns & Refunds' : 'ආපසු ලැබීම්', 
      icon: <RotateCcw size={20} />, 
      allowedRoles: ['Super Admin', 'Manager', 'Cashier'] 
    },
    { 
      id: 6, 
      key: 'pos', 
      title: language === 'en' ? 'POS Terminal' : 'විකුණුම් පර්යන්තය', 
      icon: <Printer size={20} />, 
      allowedRoles: ['Super Admin', 'Manager', 'Cashier'] 
    },
    { 
      id: 7, 
      key: 'customers', 
      title: language === 'en' ? 'CRM & Loyalty' : 'පාරිභෝගික සේවා', 
      icon: <HeartHandshake size={20} />, 
      allowedRoles: ['Super Admin', 'Manager', 'Cashier'] 
    },
    { 
      id: 8, 
      key: 'users', 
      title: language === 'en' ? 'Users & Roles' : 'සේවකයින්', 
      icon: <Users size={20} />,
      allowedRoles: ['Super Admin', 'Manager'] 
    },
    { 
      id: 9, 
      key: 'finance', 
      title: language === 'en' ? 'Finance' : 'මූල්‍ය අංශය', 
      icon: <BarChart3 size={20} />,
      allowedRoles: ['Super Admin', 'Manager'] 
    },
    { 
      id: 10, 
      key: 'settings',
      title: language === 'en' ? 'Settings' : 'සකසුම්', 
      icon: <Settings size={20} />,
      allowedRoles: ['Super Admin']
    }
  ];

  const filteredMenu = allMenuItems.filter(item => item.allowedRoles.includes(userRole));
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300 font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-800 shadow-xl border-r border-gray-200 dark:border-slate-700 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 flex flex-col`}>
        
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">N</div>
            <span className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">Nexigen</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-gray-500 hover:text-blue-600"><X size={24} /></button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {filteredMenu.map((item) => (
            <button 
              key={item.key}
              onClick={() => {
                onNavigate(item.key);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium
              ${activePage === item.key 
                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-700/50 hover:text-blue-600 dark:hover:text-blue-400'}`}
            >
              <span className={`transition-transform duration-200 ${activePage === item.key ? 'scale-110' : 'group-hover:scale-110'}`}>{item.icon}</span>
              <span>{item.title}</span>
            </button>
          ))}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-slate-700">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-slate-700/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 border-2 border-white dark:border-slate-600"></div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{userRole || 'User'}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Online</p>
                </div>
                <button onClick={onLogout} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-all"><LogOut size={18} /></button>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 dark:text-slate-200"><Menu size={24} /></button>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white hidden sm:block">Nexigen ERP Demo</h2>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setLanguage(prev => prev === 'en' ? 'si' : 'en')} className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <Globe size={16} className="text-blue-500" /> {language === 'en' ? 'සිංහල' : 'Eng'}
            </button>
            <button onClick={toggleTheme} className="p-2 rounded-full border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-yellow-400">{isDarkMode ? <Sun size={20} /> : <Moon size={20} />}</button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6 bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;