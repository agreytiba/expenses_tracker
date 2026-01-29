export interface Expense {
  id: string;
  title: string;
  amount: number;
  date: string; // ISO string
  category: string;
  description?: string;
}

export interface ExpensesState {
  expenses: Expense[];
  loading: boolean;
  error: string | null;
}
