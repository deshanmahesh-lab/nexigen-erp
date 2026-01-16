import React, { useState } from 'react';
import { salesTrend, topProducts, systemAlerts, quickStats } from '../data/dashboardData';
import { 
  TrendingUp, Users, ShoppingCart, DollarSign, AlertTriangle, 
  ArrowUpRight, ArrowDownRight, Calendar, Bell, Package, Activity 
} from 'lucide-react';

const Dashboard = () => {
  const [userRole] = useState(localStorage.getItem('userRole') || 'Viewer');
  const [dateRange, setDateRange] = useState('This Week');

  // Role Based Visibility Logic
  const showFinancials = ['Super Admin', 'Manager'].includes(userRole);

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      
      {/* 1. Cockpit Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">
            Overview
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Welcome back, {userRole}! Here's what's happening today.
          </p>
        </div>
        
        {/* Date & Notification Controls */}
        <div className="flex gap-3">
            <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-4 py-2 rounded-xl text-sm font-medium shadow-sm transition-colors">
                <Calendar size={16} className="text-slate-500" />
                <select 
                    value={dateRange} 
                    onChange={(e) => setDateRange(e.target.value)}
                    className="bg-transparent outline-none text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                    <option>Today</option>
                    <option>This Week</option>
                    <option>This Month</option>
                    <option>This Year</option>
                </select>
            </div>
            <button className="p-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-500 hover:text-blue-600 relative transition-colors shadow-sm">
                <Bell size={20} />
                {systemAlerts.length > 0 && (
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-800 animate-pulse"></span>
                )}
            </button>
        </div>
      </div>

      {/* 2. KPI Cards (Role Based) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
            title="Total Revenue" 
            value={`LKR ${(quickStats.totalSales / 1000).toFixed(0)}k`} 
            trend={quickStats.salesGrowth} 
            icon={<DollarSign className="text-white" />} 
            bg="bg-gradient-to-br from-blue-500 to-indigo-600"
        />
        
        {showFinancials && (
            <KPICard 
                title="Net Profit" 
                value={`LKR ${(quickStats.totalProfit / 1000).toFixed(0)}k`} 
                trend={quickStats.profitGrowth} 
                icon={<TrendingUp className="text-white" />} 
                bg="bg-gradient-to-br from-emerald-500 to-teal-600"
            />
        )}
        
        <KPICard 
            title="New Customers" 
            value={quickStats.newCustomers} 
            trend={+5.4} 
            icon={<Users className="text-white" />} 
            bg="bg-gradient-to-br from-purple-500 to-fuchsia-600"
        />
        
        <KPICard 
            title="Pending Orders" 
            value={quickStats.pendingOrders} 
            trend={-2.1} 
            icon={<ShoppingCart className="text-white" />} 
            bg="bg-gradient-to-br from-orange-500 to-amber-600"
        />
      </div>

      {/* 3. Analytics Section (Charts & Lists) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* SALES TREND CHART (Custom CSS Chart) */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
              <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="font-bold text-lg text-slate-800 dark:text-white flex items-center gap-2">
                        <Activity size={20} className="text-blue-500" /> Sales Trend
                    </h3>
                    <p className="text-xs text-slate-500">Revenue performance over the last 7 days</p>
                  </div>
                  <button className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors">
                      View Report
                  </button>
              </div>
              
              {/* Bar Chart Visualization */}
              <div className="h-64 flex items-end justify-between gap-3 sm:gap-6">
                  {salesTrend.map((item, idx) => {
                      const height = (item.sales / 100000) * 100; // Normalize height (Max 100k)
                      return (
                          <div key={idx} className="flex flex-col items-center gap-3 flex-1 group cursor-pointer">
                              <div className="relative w-full bg-slate-100 dark:bg-slate-700/50 rounded-t-xl overflow-hidden h-full flex items-end">
                                  <div 
                                    className="w-full bg-blue-500 group-hover:bg-blue-600 transition-all duration-500 rounded-t-xl relative"
                                    style={{ height: `${height}%` }}
                                  >
                                      {/* Tooltip on Hover */}
                                      <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-10 pointer-events-none">
                                          LKR {item.sales.toLocaleString()}
                                      </div>
                                  </div>
                              </div>
                              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.day}</span>
                          </div>
                      )
                  })}
              </div>
          </div>

          {/* TOP PRODUCTS LIST */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 flex flex-col">
              <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-6">Top Performing Items</h3>
              <div className="space-y-5 flex-1">
                  {topProducts.map((prod) => (
                      <div key={prod.id} className="flex items-center gap-4 group cursor-pointer">
                          <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 dark:group-hover:bg-blue-900/20 dark:group-hover:text-blue-400 transition-colors">
                              <Package size={20} />
                          </div>
                          <div className="flex-1">
                              <h4 className="font-bold text-sm text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">{prod.name}</h4>
                              <p className="text-xs text-slate-500">{prod.sold} units sold</p>
                          </div>
                          <div className="text-right">
                              <p className="font-bold text-sm text-slate-800 dark:text-white">{(prod.revenue/1000).toFixed(1)}k</p>
                              <span className={`text-[10px] font-bold ${prod.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                                  {prod.trend}
                              </span>
                          </div>
                      </div>
                  ))}
              </div>
              <button className="mt-6 w-full py-2 text-sm font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                  View Inventory
              </button>
          </div>
      </div>

      {/* 4. ACTIONABLE ALERTS & NOTIFICATIONS */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
              <h3 className="font-bold text-lg text-slate-800 dark:text-white flex items-center gap-2">
                  <AlertTriangle size={20} className="text-orange-500" /> Action Required
              </h3>
              <span className="text-xs font-bold bg-orange-100 text-orange-700 px-2 py-1 rounded-lg">
                  {systemAlerts.length} Pending
              </span>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-slate-700">
              {systemAlerts.map((alert) => (
                  <div key={alert.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer group">
                      <div className={`w-2 h-2 rounded-full mt-1.5 sm:mt-0 flex-shrink-0 ${
                          alert.type === 'CRITICAL' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' : 
                          alert.type === 'WARNING' ? 'bg-orange-500' : 'bg-blue-500'
                      }`}></div>
                      <div className="flex-1">
                          <p className="text-sm font-semibold text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">{alert.msg}</p>
                          <p className="text-xs text-slate-500 uppercase tracking-wider mt-0.5 font-bold">{alert.module} • {alert.type}</p>
                      </div>
                      <button className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                          Fix Now
                      </button>
                  </div>
              ))}
          </div>
      </div>

    </div>
  );
};

// --- KPI CARD COMPONENT ---
const KPICard = ({ title, value, trend, icon, bg }) => {
    const isPositive = trend >= 0;
    return (
        <div className="relative overflow-hidden bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 group hover:-translate-y-1 transition-transform duration-300">
            {/* Background Icon Watermark */}
            <div className={`absolute -top-2 -right-2 p-6 rounded-bl-[40px] ${bg} opacity-10 group-hover:opacity-20 transition-opacity`}>
                {React.cloneElement(icon, { size: 32 })}
            </div>
            
            <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center shadow-lg shadow-blue-500/20`}>
                    {icon}
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full border ${
                    isPositive 
                    ? 'bg-green-50 text-green-600 border-green-100 dark:bg-green-900/20 dark:border-green-900' 
                    : 'bg-red-50 text-red-600 border-red-100 dark:bg-red-900/20 dark:border-red-900'
                }`}>
                    {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {Math.abs(trend)}%
                </div>
            </div>

            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{value}</h3>
            </div>
        </div>
    );
};

export default Dashboard;