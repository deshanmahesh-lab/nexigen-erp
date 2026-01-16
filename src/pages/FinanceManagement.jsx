import React, { useState, useMemo } from 'react';
import { chartOfAccounts, journalEntries as initialEntries } from '../data/financeData';
import Modal from '../components/Modal';
import { 
  Landmark, TrendingUp, TrendingDown, FileText, Plus, 
  DollarSign, PieChart, ArrowUpRight, ArrowDownRight, Trash2, BookOpen
} from 'lucide-react';

const FinanceManagement = () => {
  const [entries, setEntries] = useState(initialEntries);
  const [activeTab, setActiveTab] = useState('overview'); // overview, journal, coa
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- REAL-TIME CALCULATIONS ---
  const stats = useMemo(() => {
    let totalIncome = 0;
    let totalExpense = 0;
    let cashOnHand = 0;
    let bankBalance = 0;

    entries.forEach(entry => {
      entry.lines.forEach(line => {
        const account = chartOfAccounts.find(a => a.id === line.accountId);
        if(!account) return;

        // P&L Logic
        if (account.type === 'Income') totalIncome += line.credit - line.debit;
        if (account.type === 'Expense') totalExpense += line.debit - line.credit;
        
        // Balance Sheet Logic
        if (account.code === '1001') cashOnHand += line.debit - line.credit;
        if (account.code === '1002') bankBalance += line.debit - line.credit;
      });
    });

    return { 
      income: totalIncome, 
      expense: totalExpense, 
      netProfit: totalIncome - totalExpense,
      cash: cashOnHand,
      bank: bankBalance
    };
  }, [entries]);

  return (
    <div className="space-y-8 animate-fadeIn pb-10">
      
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Finance & Accounting</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Financial health, general ledger, and reporting.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
        >
          <Plus size={20} />
          <span>New Journal Entry</span>
        </button>
      </div>

      {/* 2. KPI Cards (Financial Position) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          title="Net Profit" 
          value={`LKR ${stats.netProfit.toLocaleString()}`} 
          icon={<TrendingUp className="text-white" />} 
          bg={stats.netProfit >= 0 ? "bg-gradient-to-br from-emerald-500 to-teal-600" : "bg-gradient-to-br from-red-500 to-rose-600"}
          sub="Income - Expenses"
        />
        <StatCard 
          title="Total Revenue" 
          value={`LKR ${stats.income.toLocaleString()}`} 
          icon={<DollarSign className="text-white" />} 
          bg="bg-gradient-to-br from-blue-500 to-indigo-600"
        />
        <StatCard 
          title="Total Expenses" 
          value={`LKR ${stats.expense.toLocaleString()}`} 
          icon={<TrendingDown className="text-white" />} 
          bg="bg-gradient-to-br from-orange-500 to-amber-600"
        />
        <StatCard 
          title="Cash + Bank" 
          value={`LKR ${(stats.cash + stats.bank).toLocaleString()}`} 
          icon={<Landmark className="text-white" />} 
          bg="bg-gradient-to-br from-slate-600 to-slate-700"
          sub={`Cash: ${stats.cash.toLocaleString()} | Bank: ${stats.bank.toLocaleString()}`}
        />
      </div>

      {/* 3. Navigation Tabs */}
      <div className="flex gap-4 border-b border-gray-200 dark:border-slate-700">
         <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} label="Financial Overview" icon={<PieChart size={18} />} />
         <TabButton active={activeTab === 'journal'} onClick={() => setActiveTab('journal')} label="Journal Entries" icon={<FileText size={18} />} />
         <TabButton active={activeTab === 'coa'} onClick={() => setActiveTab('coa')} label="Chart of Accounts" icon={<BookOpen size={18} />} />
      </div>

      {/* 4. CONTENT AREA */}
      
      {/* --- TAB: OVERVIEW (P&L REPORT) --- */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
            {/* Income Statement Summary */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
                <h3 className="font-bold text-slate-800 dark:text-white mb-6 text-lg">Profit & Loss Summary</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-100 dark:border-green-800">
                        <span className="font-medium text-slate-700 dark:text-slate-300">Total Income</span>
                        <span className="font-bold text-green-600">LKR {stats.income.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-100 dark:border-orange-800">
                        <span className="font-medium text-slate-700 dark:text-slate-300">Total Expenses</span>
                        <span className="font-bold text-orange-600">LKR ({stats.expense.toLocaleString()})</span>
                    </div>
                    <div className="border-t border-slate-200 dark:border-slate-600 my-2"></div>
                    <div className="flex justify-between items-center p-4 bg-slate-100 dark:bg-slate-700 rounded-xl">
                        <span className="font-bold text-lg text-slate-800 dark:text-white">Net Profit</span>
                        <span className={`font-bold text-xl ${stats.netProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                            LKR {stats.netProfit.toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>

            {/* Quick Cash Flow */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
                <h3 className="font-bold text-slate-800 dark:text-white mb-6 text-lg">Cash Position</h3>
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                            <DollarSign size={24} />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-slate-500">Physical Cash (Drawer)</p>
                            <h4 className="text-xl font-bold text-slate-800 dark:text-white">LKR {stats.cash.toLocaleString()}</h4>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600">
                            <Landmark size={24} />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-slate-500">Bank Accounts</p>
                            <h4 className="text-xl font-bold text-slate-800 dark:text-white">LKR {stats.bank.toLocaleString()}</h4>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* --- TAB: JOURNAL ENTRIES --- */}
      {activeTab === 'journal' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
           <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-5">Date / Ref</th>
                  <th className="p-5">Description</th>
                  <th className="p-5">Account Details (Ledger)</th>
                  <th className="p-5 text-right">Debit</th>
                  <th className="p-5 text-right">Credit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {entries.sort((a,b) => b.id.localeCompare(a.id)).map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors align-top">
                    <td className="p-5">
                      <p className="font-bold text-slate-700 dark:text-slate-300">{entry.date}</p>
                      <p className="text-xs text-blue-500 font-mono">{entry.id}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{entry.ref}</p>
                    </td>
                    <td className="p-5 font-medium text-slate-700 dark:text-slate-300">
                        {entry.description}
                    </td>
                    <td className="p-5">
                        <div className="space-y-1">
                            {entry.lines.map((line, idx) => (
                                <div key={idx} className="text-sm flex justify-between gap-4">
                                    <span className={`text-slate-600 dark:text-slate-400 ${line.credit > 0 ? 'pl-4' : ''}`}>
                                        {line.accountName}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </td>
                    <td className="p-5 text-right font-mono text-slate-600 dark:text-slate-400">
                        {entry.lines.map((line, idx) => (
                            <div key={idx}>{line.debit > 0 ? line.debit.toLocaleString() : '-'}</div>
                        ))}
                    </td>
                    <td className="p-5 text-right font-mono text-slate-600 dark:text-slate-400">
                        {entry.lines.map((line, idx) => (
                             <div key={idx}>{line.credit > 0 ? line.credit.toLocaleString() : '-'}</div>
                        ))}
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      )}

      {/* --- TAB: CHART OF ACCOUNTS --- */}
      {activeTab === 'coa' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
             <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <tr>
                        <th className="p-5">Code</th>
                        <th className="p-5">Account Name</th>
                        <th className="p-5">Type</th>
                        <th className="p-5">Category</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                    {chartOfAccounts.map(acc => (
                        <tr key={acc.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                            <td className="p-5 font-mono text-blue-600">{acc.code}</td>
                            <td className="p-5 font-bold text-slate-700 dark:text-slate-200">{acc.name}</td>
                            <td className="p-5"><span className="px-2 py-1 rounded bg-gray-100 dark:bg-slate-700 text-xs font-semibold">{acc.type}</span></td>
                            <td className="p-5 text-sm text-slate-500">{acc.category}</td>
                        </tr>
                    ))}
                </tbody>
             </table>
        </div>
      )}

      {/* 5. JOURNAL ENTRY MODAL (Double Entry Control) */}
      <JournalEntryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={(newEntry) => setEntries([newEntry, ...entries])} />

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
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mt-1">{value}</h3>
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

// --- COMPLEX JOURNAL ENTRY MODAL ---
const JournalEntryModal = ({ isOpen, onClose, onSave }) => {
    const [lines, setLines] = useState([
        { accountId: '', debit: '', credit: '' },
        { accountId: '', debit: '', credit: '' }
    ]);
    const [desc, setDesc] = useState('');

    const totalDebit = lines.reduce((acc, l) => acc + (parseFloat(l.debit) || 0), 0);
    const totalCredit = lines.reduce((acc, l) => acc + (parseFloat(l.credit) || 0), 0);
    const difference = totalDebit - totalCredit;
    const isBalanced = difference === 0 && totalDebit > 0;

    const handleSave = () => {
        if (!isBalanced || !desc) return alert("Entry not balanced or description missing!");
        
        const newEntry = {
            id: `JRN-${Date.now().toString().slice(-4)}`,
            date: new Date().toISOString().split('T')[0],
            description: desc,
            ref: 'MANUAL',
            lines: lines.map(l => ({
                accountId: parseInt(l.accountId),
                accountName: chartOfAccounts.find(c => c.id === parseInt(l.accountId))?.name || 'Unknown',
                debit: parseFloat(l.debit) || 0,
                credit: parseFloat(l.credit) || 0
            }))
        };
        onSave(newEntry);
        onClose();
        setLines([{ accountId: '', debit: '', credit: '' }, { accountId: '', debit: '', credit: '' }]);
        setDesc('');
    };

    const updateLine = (idx, field, value) => {
        const newLines = [...lines];
        newLines[idx][field] = value;
        setLines(newLines);
    };

    const addLine = () => setLines([...lines, { accountId: '', debit: '', credit: '' }]);
    const removeLine = (idx) => setLines(lines.filter((_, i) => i !== idx));

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="New Journal Entry" size="lg">
            <div className="space-y-6">
                
                {/* Header */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="form-label">Description / Narration</label>
                        <input 
                            type="text" className="form-input" 
                            placeholder="e.g. Paid Electricity Bill for January" 
                            value={desc}
                            onChange={e => setDesc(e.target.value)}
                            autoFocus 
                        />
                    </div>
                </div>

                {/* Journal Lines */}
                <div className="border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden">
                    <div className="bg-gray-50 dark:bg-slate-700/50 p-3 grid grid-cols-12 gap-2 text-xs font-bold text-slate-500 uppercase">
                        <div className="col-span-5">Account</div>
                        <div className="col-span-3 text-right">Debit</div>
                        <div className="col-span-3 text-right">Credit</div>
                        <div className="col-span-1"></div>
                    </div>
                    <div className="p-3 space-y-2">
                        {lines.map((line, idx) => (
                            <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                                <div className="col-span-5">
                                    <select 
                                        className="form-input py-2 text-sm"
                                        value={line.accountId}
                                        onChange={e => updateLine(idx, 'accountId', e.target.value)}
                                    >
                                        <option value="">Select Account...</option>
                                        {chartOfAccounts.map(acc => (
                                            <option key={acc.id} value={acc.id}>{acc.code} - {acc.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-span-3">
                                    <input 
                                        type="number" className="form-input py-2 text-sm text-right" placeholder="0.00"
                                        value={line.debit}
                                        onChange={e => updateLine(idx, 'debit', e.target.value)}
                                        disabled={line.credit > 0} // Debit තියෙනවා නම් Credit බෑ
                                    />
                                </div>
                                <div className="col-span-3">
                                    <input 
                                        type="number" className="form-input py-2 text-sm text-right" placeholder="0.00"
                                        value={line.credit}
                                        onChange={e => updateLine(idx, 'credit', e.target.value)}
                                        disabled={line.debit > 0} // Credit තියෙනවා නම් Debit බෑ
                                    />
                                </div>
                                <div className="col-span-1 text-center">
                                    {lines.length > 2 && (
                                        <button onClick={() => removeLine(idx)} className="text-red-400 hover:text-red-600">
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-slate-700/30 flex justify-between items-center border-t border-gray-100 dark:border-slate-700">
                        <button onClick={addLine} className="text-sm font-bold text-blue-600 hover:underline flex items-center gap-1">
                            <Plus size={16} /> Add Line
                        </button>
                        <div className="flex gap-6 text-sm">
                            <div className="text-right">
                                <span className="block text-xs text-slate-500">Total Debit</span>
                                <span className="font-bold text-slate-800 dark:text-white">{totalDebit.toLocaleString()}</span>
                            </div>
                            <div className="text-right">
                                <span className="block text-xs text-slate-500">Total Credit</span>
                                <span className="font-bold text-slate-800 dark:text-white">{totalCredit.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Validation Status */}
                <div className={`p-4 rounded-xl flex justify-between items-center ${isBalanced ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    <span className="font-bold text-sm">
                        {isBalanced ? "Entry is Balanced. Ready to Post." : `Out of Balance by: ${Math.abs(difference).toLocaleString()}`}
                    </span>
                    <button 
                        onClick={handleSave}
                        disabled={!isBalanced}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Post Entry
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default FinanceManagement;