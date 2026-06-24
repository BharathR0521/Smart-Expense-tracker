import { useMemo } from 'react';
import { Trash2, Calendar, Tag, DollarSign } from 'lucide-react';
import { CATEGORIES, type Expense, type FilterState } from '../types';

interface ExpenseListProps {
  expenses: Expense[];
  filters: FilterState;
  onDelete: (id: string) => void;
}

function getCategoryColor(name: string) {
  return CATEGORIES.find((c) => c.name === name)?.color ?? '#64748b';
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function ExpenseList({ expenses, filters, onDelete }: ExpenseListProps) {
  const filtered = useMemo(() => {
    let data = [...expenses];

    if (filters.category) {
      data = data.filter((e) => e.category === filters.category);
    }
    if (filters.dateFrom) {
      data = data.filter((e) => e.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      data = data.filter((e) => e.date <= filters.dateTo);
    }
    if (filters.minAmount) {
      data = data.filter((e) => e.amount >= parseFloat(filters.minAmount));
    }
    if (filters.maxAmount) {
      data = data.filter((e) => e.amount <= parseFloat(filters.maxAmount));
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      data = data.filter(
        (e) =>
          e.note.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.amount.toString().includes(q)
      );
    }

    if (filters.sort === 'recent') {
      data.sort((a, b) => b.createdAt - a.createdAt);
    } else if (filters.sort === 'amount-high') {
      data.sort((a, b) => b.amount - a.amount);
    } else if (filters.sort === 'amount-low') {
      data.sort((a, b) => a.amount - b.amount);
    }

    return data;
  }, [expenses, filters]);

  const totals = useMemo(() => {
    const total = filtered.reduce((s, e) => s + e.amount, 0);
    return total;
  }, [filtered]);

  if (filtered.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-gray-400">
        No expenses match your filters.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">Expenses</h3>
        <span className="text-xs font-medium text-gray-500">
          {filtered.length} items · Total ₹{totals.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </div>
      <div className="divide-y divide-gray-100">
        {filtered.map((expense) => (
          <div
            key={expense.id}
            className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                style={{ backgroundColor: getCategoryColor(expense.category) }}
              >
                {expense.category[0]}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-900">
                    ₹{expense.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: getCategoryColor(expense.category) + '18',
                      color: getCategoryColor(expense.category),
                    }}
                  >
                    <Tag className="w-3 h-3" />
                    {expense.category}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    {formatDate(expense.date)}
                  </span>
                  {expense.note && (
                    <span className="text-xs text-gray-400 truncate max-w-[200px]">{expense.note}</span>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={() => onDelete(expense.id)}
              className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
