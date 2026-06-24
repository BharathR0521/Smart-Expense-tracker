export interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string;
  note: string;
  createdAt: number;
}

export type SortOption = 'recent' | 'amount-high' | 'amount-low';

export interface FilterState {
  category: string;
  dateFrom: string;
  dateTo: string;
  minAmount: string;
  maxAmount: string;
  sort: SortOption;
  search: string;
}

export const CATEGORIES = [
  { name: 'Food', color: '#10b981' },
  { name: 'Travel', color: '#3b82f6' },
  { name: 'Bills', color: '#f59e0b' },
  { name: 'Shopping', color: '#8b5cf6' },
  { name: 'Entertainment', color: '#ec4899' },
  { name: 'Health', color: '#ef4444' },
  { name: 'Education', color: '#06b6d4' },
  { name: 'Others', color: '#64748b' },
] as const;

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);
