import React, { useState, useMemo } from 'react';

// --- Helper Components ---

// Icon component for better UI
const Icon = ({ path, className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const ChartBar = ({ label, value, maxValue, color }) => {
  const barHeight = maxValue > 0 ? (value / maxValue) * 100 : 0;
  return (
    <div className="flex flex-col items-center flex-grow h-full">
      <div className="w-full h-full flex items-end bg-gray-200 rounded-lg overflow-hidden">
        <div
          className="w-full transition-all duration-500 ease-out"
          style={{ height: `${barHeight}%`, backgroundColor: color }}
          title={`${label}: $${value.toFixed(2)}`}
        ></div>
      </div>
      <p className="mt-2 text-xs text-gray-500 truncate">{label}</p>
    </div>
  );
};

// --- Main Application Components ---

const ExpenseForm = ({ onAddExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [error, setError] = useState('');

  const categories = ["Food", "Transport", "Shopping", "Utilities", "Entertainment", "Health"];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || !amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid description and a positive amount.');
      return;
    }
    setError('');
    onAddExpense({
      id: crypto.randomUUID(),
      description,
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString(),
    });
    setDescription('');
    setAmount('');
    setCategory('Food');
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Expense</h2>
      {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="description" className="text-sm font-medium text-gray-600 block mb-1">Description</label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., Coffee with friends"
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="amount" className="text-sm font-medium text-gray-600 block mb-1">Amount ($)</label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="category" className="text-sm font-medium text-gray-600 block mb-1">Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition appearance-none"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-transform transform hover:scale-105 flex items-center justify-center gap-2"
        >
          <Icon path="M12 4.5v15m7.5-7.5h-15" className="w-5 h-5"/>
          Add Expense
        </button>
      </form>
    </div>
  );
};

const ExpenseItem = ({ expense, onDelete }) => {
  const categoryStyles = {
    Food: { icon: "M21.75 12.75a9.75 9.75 0 11-19.5 0 9.75 9.75 0 0119.5 0zM10.5 4.875c.621 0 1.125.504 1.125 1.125s-.504 1.125-1.125 1.125S9.375 6.621 9.375 6 10.5 4.875zm0 6c.621 0 1.125.504 1.125 1.125s-.504 1.125-1.125 1.125S9.375 11.621 9.375 11s.504-1.125 1.125-1.125zm0 6c.621 0 1.125.504 1.125 1.125s-.504 1.125-1.125 1.125S9.375 17.621 9.375 17s.504-1.125 1.125-1.125z", color: "bg-red-100 text-red-600" },
    Transport: { icon: "M12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 4.5a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 21a.75.75 0 11-1.5 0 .75.75 0 011.5 0z", color: "bg-blue-100 text-blue-600" },
    Shopping: { icon: "M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c.51 0 .962-.343 1.087-.835l.383-1.437M7.5 14.25L5.106 5.106A2.25 2.25 0 003 3H2.25", color: "bg-green-100 text-green-600" },
    Utilities: { icon: "M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.311a12.06 12.06 0 00-4.5 0", color: "bg-yellow-100 text-yellow-600" },
    Entertainment: { icon: "M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z", color: "bg-purple-100 text-purple-600" },
    Health: { icon: "M11.48 3.497a.75.75 0 011.04 0l2.125 5.117a.75.75 0 01-.97 1.026L12.03 8.356a.75.75 0 00-.97 1.026l5.117 2.125a.75.75 0 010 1.04l-5.117 2.125a.75.75 0 00-.97 1.026l1.543-.642a.75.75 0 011.04 0l2.125 5.117a.75.75 0 01-.97 1.026l-1.543-.642a.75.75 0 00-1.04 0l-2.125 5.117a.75.75 0 01-1.026-.97l.642-1.543a.75.75 0 00-1.026-.97l-2.125 5.117a.75.75 0 01-1.04 0l-2.125-5.117a.75.75 0 01.97-1.026l1.543.642a.75.75 0 00.97-1.026l-5.117-2.125a.75.75 0 010-1.04l5.117-2.125a.75.75 0 00.97-1.026l-1.543.642a.75.75 0 01-1.04 0l-2.125-5.117a.75.75 0 01.97-1.026l1.543.642a.75.75 0 001.04 0l2.125-5.117a.75.75 0 011.026.97l-.642 1.543a.75.75 0 001.026.97l2.125-5.117z", color: "bg-pink-100 text-pink-600" }
  };
  const { icon, color } = categoryStyles[expense.category] || { icon: "", color: "bg-gray-100 text-gray-600" };

  return (
    <li className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-full ${color}`}>
            <Icon path={icon} className="w-6 h-6"/>
        </div>
        <div>
          <p className="font-semibold text-gray-800">{expense.description}</p>
          <p className="text-sm text-gray-500">{expense.category} · {new Date(expense.date).toLocaleDateString()}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <p className="font-bold text-lg text-gray-800">${expense.amount.toFixed(2)}</p>
        <button onClick={() => onDelete(expense.id)} className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50">
           <Icon path="M18.364 18.364a9 9 0 11-12.728-12.728 9 9 0 0112.728 12.728zM12 10.586l-2.121-2.122a1.5 1.5 0 00-2.121 2.122L9.879 12.707l-2.122 2.121a1.5 1.5 0 002.122 2.121L12 14.828l2.121 2.121a1.5 1.5 0 002.121-2.121L14.121 12.707l2.122-2.121a1.5 1.5 0 00-2.121-2.122L12 10.586z" className="w-6 h-6" />
        </button>
      </div>
    </li>
  );
};


const ReportsView = ({ expenses }) => {
  const categoryColors = {
    Food: "#ef4444",
    Transport: "#3b82f6",
    Shopping: "#22c55e",
    Utilities: "#eab308",
    Entertainment: "#a855f7",
    Health: "#ec4899",
  };

  const data = useMemo(() => {
    if (!expenses || expenses.length === 0) return { labels: [], datasets: [] };
    
    const aggregated = expenses.reduce((acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
        return acc;
    }, {});

    const sortedCategories = Object.keys(aggregated).sort((a, b) => aggregated[b] - aggregated[a]);
    
    return {
      labels: sortedCategories,
      datasets: sortedCategories.map(cat => ({
        label: cat,
        value: aggregated[cat],
        color: categoryColors[cat] || "#6b7280"
      }))
    };
  }, [expenses]);
  
  const totalExpenses = useMemo(() => expenses.reduce((sum, exp) => sum + exp.amount, 0), [expenses]);
  const maxValue = useMemo(() => Math.max(...data.datasets.map(d => d.value), 0), [data]);

  if (expenses.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 text-center">
        <Icon path="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 1.087m0 0L9.25 15.22a.75.75 0 00-1.06 0L6.75 16.5m0 0l-1-1.087m0 0L4.25 15.22a.75.75 0 00-1.06 0L1.75 16.5m0 0h.001" className="mx-auto w-12 h-12 text-gray-300 mb-4" />
        <h3 className="text-lg font-semibold text-gray-700">No Data for Reports</h3>
        <p className="text-gray-500 mt-1">Add some expenses to see your financial breakdown.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Expense Report</h2>
        <div>
          <p className="text-sm text-gray-500">Total Spent</p>
          <p className="text-2xl font-bold text-blue-600">${totalExpenses.toFixed(2)}</p>
        </div>
      </div>
      
      <div className="mt-6 h-64 md:h-80 flex items-end gap-2 md:gap-4 px-2">
        {data.datasets.map(d => (
          <ChartBar 
            key={d.label}
            label={d.label}
            value={d.value}
            maxValue={maxValue}
            color={d.color}
          />
        ))}
      </div>
    </div>
  );
};


// --- App Component ---

export default function App() {
  const [expenses, setExpenses] = useState([
    // Initial mock data
    { id: 1, description: 'Groceries', amount: 75.50, category: 'Food', date: '2025-10-14T10:00:00Z' },
    { id: 2, description: 'Train ticket', amount: 22.00, category: 'Transport', date: '2025-10-14T12:30:00Z' },
    { id: 3, description: 'New headphones', amount: 120.00, category: 'Shopping', date: '2025-10-13T15:45:00Z' },
    { id: 4, description: 'Electricity Bill', amount: 55.25, category: 'Utilities', date: '2025-10-12T09:00:00Z' },
    { id: 5, description: 'Movie night', amount: 40.00, category: 'Entertainment', date: '2025-10-11T20:00:00Z' },
  ]);
  const [view, setView] = useState('tracker'); // 'tracker' or 'reports'

  const addExpense = (expense) => {
    setExpenses(prev => [expense, ...prev]);
  };
  
  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };
  
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <main className="max-w-4xl mx-auto p-4 sm:p-6 md:p-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">FinTrack</h1>
          <p className="text-gray-500 mt-1">Your Personal Expense Companion</p>
        </header>

        <div className="mb-6 bg-white p-4 rounded-2xl shadow-md border border-gray-100 flex justify-between items-center">
             <div className="flex items-center gap-4">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
                    <Icon path="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.75A.75.75 0 013 4.5h.75m0 0h.75A.75.75 0 015.25 6v.75m0 0v-.75A.75.75 0 015.25 4.5h-.75m0 0h1.5A.75.75 0 017.5 6v.75m0 0v-.75A.75.75 0 017.5 4.5h-.75m13.5 0h.75a.75.75 0 01.75.75v.75m0 0v-.75a.75.75 0 01-.75-.75h-.75m0 0h-.75a.75.75 0 01-.75.75v.75m0 0v-.75a.75.75 0 01.75-.75h.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75v10.5A2.25 2.25 0 004.5 19.5z" />
                </div>
                <div>
                    <h2 className="font-semibold text-lg">Total Expenses</h2>
                    <p className="text-3xl font-bold text-blue-600">${totalExpenses.toFixed(2)}</p>
                </div>
            </div>
          <div className="flex items-center bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setView('tracker')}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${view === 'tracker' ? 'bg-white text-blue-600 shadow' : 'text-gray-500 hover:bg-gray-200'}`}
            >
              Tracker
            </button>
            <button
              onClick={() => setView('reports')}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${view === 'reports' ? 'bg-white text-blue-600 shadow' : 'text-gray-500 hover:bg-gray-200'}`}
            >
              Reports
            </button>
          </div>
        </div>

        {view === 'tracker' ? (
          <>
            <ExpenseForm onAddExpense={addExpense} />
            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Expenses</h2>
              {expenses.length > 0 ? (
                <ul className="space-y-3">
                  {expenses.map(exp => (
                    <ExpenseItem key={exp.id} expense={exp} onDelete={deleteExpense} />
                  ))}
                </ul>
              ) : (
                <div className="text-center py-10 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <Icon path="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" className="mx-auto w-12 h-12 text-gray-300 mb-4" />
                    <p className="text-gray-500">You're all caught up! No expenses logged.</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <ReportsView expenses={expenses} />
        )}

      </main>
      <footer className="text-center py-6 text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} FinTrack. All rights reserved.</p>
      </footer>
    </div>
  );
}
