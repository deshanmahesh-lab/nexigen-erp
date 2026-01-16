import React, { useState } from 'react';
import Layout from './components/Layout';
import UserManagement from './pages/UserManagement';
import ProductManagement from './pages/ProductManagement';
import InventoryManagement from './pages/InventoryManagement';
import PurchaseManagement from './pages/PurchaseManagement'; 
import ReturnManagement from './pages/ReturnManagement'; 
import POS from './pages/POS';
import CustomerManagement from './pages/CustomerManagement';
import FinanceManagement from './pages/FinanceManagement';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings'; // <--- 1. Settings පිටුව Import කළා
import Login from './pages/Login';

function App() {
  const [currentUserRole, setCurrentUserRole] = useState(() => localStorage.getItem('userRole') || null);
  
  // 1. Default Page එක 'dashboard' ලෙස තියන්න
  const [activePage, setActivePage] = useState('dashboard');

  const handleLogin = (role) => {
    setCurrentUserRole(role);
    localStorage.setItem('userRole', role);
    setActivePage('dashboard'); // ලොග් වුන ගමන් Dashboard එකට යන්න
  };

  const handleLogout = () => {
    setCurrentUserRole(null);
    localStorage.removeItem('userRole');
  };

  // 2. Page Switch Logic
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': 
        return <Dashboard />;
      case 'users':
        return <UserManagement />;
      case 'products':
        return <ProductManagement />;
      case 'inventory':
        return <InventoryManagement />;
      case 'purchases': 
        return <PurchaseManagement />;
      case 'returns':
        return <ReturnManagement />;
      case 'pos':
        return <POS />;
      case 'customers': 
        return <CustomerManagement />;
      case 'finance': 
        return <FinanceManagement />;
      case 'settings': // <--- 2. Settings Component එක මෙතනට දැම්මා
        return <Settings />;
      default:
        return <div className="p-10 text-center text-red-500">Page Not Found</div>;
    }
  };

  if (!currentUserRole) return <Login onLogin={handleLogin} />;

  return (
    <Layout 
      userRole={currentUserRole} 
      onLogout={handleLogout} 
      activePage={activePage} 
      onNavigate={setActivePage} 
    >
      {renderPage()}
    </Layout>
  );
}

export default App;