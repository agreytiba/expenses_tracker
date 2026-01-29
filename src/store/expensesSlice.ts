import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Expense, ExpensesState } from '../types';

const initialState: ExpensesState = {
  expenses: [],
  loading: false,
  error: null,
};

// Async thunk to load expenses from storage
export const loadExpenses = createAsyncThunk(
  'expenses/loadExpenses',
  async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('@expenses');
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
      console.error('Failed to load expenses', e);
      return [];
    }
  }
);

// Async thunk to save expenses to storage
const saveExpensesToStorage = async (expenses: Expense[]) => {
  try {
    const jsonValue = JSON.stringify(expenses);
    await AsyncStorage.setItem('@expenses', jsonValue);
  } catch (e) {
    console.error('Failed to save expenses', e);
  }
};

const expensesSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    addExpense: (state, action: PayloadAction<Expense>) => {
      state.expenses.push(action.payload);
      saveExpensesToStorage(state.expenses);
    },
    deleteExpense: (state, action: PayloadAction<string>) => {
      state.expenses = state.expenses.filter(expense => expense.id !== action.payload);
      saveExpensesToStorage(state.expenses);
    },
    setExpenses: (state, action: PayloadAction<Expense[]>) => {
      state.expenses = action.payload;
      saveExpensesToStorage(state.expenses);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadExpenses.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadExpenses.fulfilled, (state, action) => {
        state.loading = false;
        state.expenses = action.payload;
      })
      .addCase(loadExpenses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load expenses';
      });
  },
});

export const { addExpense, deleteExpense, setExpenses } = expensesSlice.actions;
export default expensesSlice.reducer;
