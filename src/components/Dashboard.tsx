import { Wallet, TrendingUp, Receipt, ArrowUpRight } from 'lucide-react';
import { CATEGORIES, type Expense } from '../types';

interface DashboardProps {
  expenses: Expense[];
}

export default function Dashboard({ expenses }: DashboardProps) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const count = expenses.length;

  const highestCategory = expenses.length > 0
    ? CATEGORIES.map((c) => ({
        name: c.name,
        amount: expenses
          .filter((e) => e.category === c.name)
          .reduce((s, e) => s + e.amount, 0),
      })).sort((a, b) => b.amount - a.amount)[0]
    : null;

  const today = new Date().toISOString().split('T')[0];
  const todayTotal = expenses
    .filter((e) => e.date === today)
    .reduce((s, e) => s + e.amount, 0);

  const cards = [
    {
      label: 'Total Spent',
      value: `₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: Wallet,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Today\'s Spending',
      value: `₹${todayTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: ArrowUpRight,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Total Entries',
      value: count.toString(),
      icon: Receipt,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Top Category',
      value: highestCategory?.amount ? highestCategory.name : '—',
      icon: TrendingUp,
      color: 'bg-rose-50 text-rose-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-start gap-4"
          >
            <div className={`p-2.5 rounded-xl ${card.color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">{card.label}</p>
              <p className="text-xl font-bold text-gray-900 mt-0.5">{card.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
