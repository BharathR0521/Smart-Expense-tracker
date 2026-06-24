import { useState } from 'react';
import { Receipt, Wallet } from 'lucide-react';
import { useExpenses } from './hooks/useExpenses';
import ExpenseForm from './components/ExpenseForm';
import Dashboard from './components/Dashboard';
import ChartSection from './components/ChartSection';
import FilterBar from './components/FilterBar';
import ExpenseList from './components/ExpenseList';
import CategoryBreakdown from './components/CategoryBreakdown';
import type { FilterState } from './types';

export default function App() {
  const { expenses, addExpense, deleteExpense } = useExpenses();
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    dateFrom: '',
    dateTo: '',
    minAmount: '',
    maxAmount: '',
    sort: 'recent',
    search: '',
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 tracking-tight">Smart Expense Tracker</h1>
              <p className="text-xs text-gray-500">Track, analyze, and visualize your spending</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Receipt className="w-4 h-4" />
            <span className="hidden sm:inline">{expenses.length} entries</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <Dashboard expenses={expenses} />
        <ExpenseForm onAdd={addExpense} />
        <FilterBar filters={filters} onChange={setFilters} />
        <ChartSection expenses={expenses} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ExpenseList expenses={expenses} filters={filters} onDelete={deleteExpense} />
          </div>
          <div>
            <CategoryBreakdown expenses={expenses} />
          </div>
        </div>
      </main>
    </div>
  );
}
