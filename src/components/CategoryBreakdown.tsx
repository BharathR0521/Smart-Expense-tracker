import { useMemo } from 'react';
import { CATEGORIES, type Expense } from '../types';

interface CategoryBreakdownProps {
  expenses: Expense[];
}

export default function CategoryBreakdown({ expenses }: CategoryBreakdownProps) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const breakdown = useMemo(() => {
    return CATEGORIES.map((c) => {
      const catTotal = expenses
        .filter((e) => e.category === c.name)
        .reduce((sum, e) => sum + e.amount, 0);
      return {
        name: c.name,
        amount: catTotal,
        color: c.color,
        percent: total > 0 ? Math.round((catTotal / total) * 100) : 0,
      };
    }).filter((d) => d.amount > 0);
  }, [expenses, total]);

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-gray-400">
        No expenses to break down.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">Category Breakdown</h3>
      <div className="space-y-4">
        {breakdown.map((item) => (
          <div key={item.name}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm font-medium text-gray-700">{item.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-900">
                  ₹{item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-xs text-gray-500 w-8 text-right">{item.percent}%</span>
              </div>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${item.percent}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
        {breakdown.length === 0 && (
          <p className="text-sm text-gray-400 text-center">No expenses to display.</p>
        )}
      </div>
    </div>
  );
}
