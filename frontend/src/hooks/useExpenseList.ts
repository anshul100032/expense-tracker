import { useState, useEffect } from 'react';
import { apiService } from '../utils/api';
import { Expense, Category, PaymentMethod } from '../types';
import { calculateTotalAmount } from '../utils/expenseUtils';

export interface FilterState {
  search: string;
  categoryId: string;
  paymentMethodId: string;
  startDate: string;
  endDate: string;
  sortBy: string;
  sortOrder: 'ASC' | 'DESC';
}

export interface EditExpenseData {
  id: number;
  amount: string;
  description: string;
  categoryId: string;
  paymentMethodId: string;
  expenseDate: string;
}

export interface UseExpenseListReturn {
  // Data state
  expenses: Expense[];
  categories: Category[];
  paymentMethods: PaymentMethod[];
  
  // Loading and error states
  loading: boolean;
  error: string;
  editLoading: boolean;
  
  // Pagination state
  currentPage: number;
  totalPages: number;
  totalExpenses: number;
  totalAmount: number;
  
  // Filter state
  filters: FilterState;
  
  // Modal state
  editingExpense: EditExpenseData | null;
  deleteConfirm: number | null;
  
  // Actions
  handleFilterChange: (key: string, value: string) => void;
  handleSort: (column: string) => void;
  handlePageChange: (page: number) => void;
  handleEdit: (expense: Expense) => void;
  handleSaveEdit: (editData: EditExpenseData) => Promise<void>;
  handleCancelEdit: () => void;
  handleDelete: (id: number) => void;
  handleConfirmDelete: () => Promise<void>;
  handleCancelDelete: () => void;
  clearError: () => void;
  refreshData: () => void;
}

export const useExpenseList = (): UseExpenseListReturn => {
  // State management
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalAmount, setTotalAmount] = useState(0);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  
  // Edit modal state
  const [editingExpense, setEditingExpense] = useState<EditExpenseData | null>(null);
  const [editLoading, setEditLoading] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalExpenses, setTotalExpenses] = useState(0);
  const limit = 10;
  
  // Filter state
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    categoryId: '',
    paymentMethodId: '',
    startDate: '',
    endDate: '',
    sortBy: 'expense_date',
    sortOrder: 'DESC'
  });

  // Fetch initial data (categories and payment methods)
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [categoriesRes, paymentMethodsRes] = await Promise.all([
          apiService.getCategories(),
          apiService.getPaymentMethods()
        ]);

        if (categoriesRes.data.success) {
          setCategories(categoriesRes.data.categories);
        }

        if (paymentMethodsRes.data.success) {
          setPaymentMethods(paymentMethodsRes.data.paymentMethods);
        }
      } catch (error) {
        console.error('Failed to fetch initial data:', error);
        setError('Failed to load categories and payment methods');
      }
    };

    fetchInitialData();
  }, []);

  // Fetch expenses when filters or pagination changes
  useEffect(() => {
    fetchExpenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, filters]);

  const fetchExpenses = async () => {
    setLoading(true);
    setError('');

    try {
      const params: any = {
        page: currentPage,
        limit,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder
      };

      if (filters.search) params.search = filters.search;
      if (filters.categoryId) params.categoryId = filters.categoryId;
      if (filters.paymentMethodId) params.paymentMethodId = filters.paymentMethodId;
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;

      const response = await apiService.getExpenses(params);
      
      if (response.data.success) {
        setExpenses(response.data.expenses);
        setTotalPages(response.data.pagination.pages);
        setTotalExpenses(response.data.pagination.total);
        
        // Calculate total amount for current filtered results
        const total = calculateTotalAmount(response.data.expenses);
        setTotalAmount(total);
      } else {
        setError(response.data.message || 'Failed to fetch expenses');
      }
    } catch (error: any) {
      console.error('Fetch expenses error:', error);
      setError(error.response?.data?.message || 'Failed to load expenses');
    } finally {
      setLoading(false);
    }
  };

  // Filter change handler
  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
    setCurrentPage(1); // Reset to first page when filters change
  };

  // Sort handler
  const handleSort = (column: string) => {
    setFilters(prev => ({
      ...prev,
      sortBy: column,
      sortOrder: prev.sortBy === column && prev.sortOrder === 'DESC' ? 'ASC' : 'DESC'
    }));
  };

  // Pagination handler
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Edit handlers
  const handleEdit = (expense: Expense) => {
    setEditingExpense({
      id: expense.id,
      amount: expense.amount.toString(),
      description: expense.description,
      categoryId: expense.category_id.toString(),
      paymentMethodId: expense.payment_method_id.toString(),
      expenseDate: expense.expense_date
    });
  };

  const handleSaveEdit = async (editData: EditExpenseData) => {
    setEditLoading(true);
    setError('');

    try {
      const updateData = {
        amount: parseFloat(editData.amount),
        description: editData.description,
        categoryId: parseInt(editData.categoryId),
        paymentMethodId: parseInt(editData.paymentMethodId),
        expenseDate: editData.expenseDate
      };

      const response = await apiService.updateExpense(editData.id, updateData);
      
      if (response.data.success) {
        setEditingExpense(null);
        await fetchExpenses(); // Refresh the list
      } else {
        setError(response.data.message || 'Failed to update expense');
      }
    } catch (error: any) {
      console.error('Update expense error:', error);
      setError(error.response?.data?.message || 'Failed to update expense');
    } finally {
      setEditLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  // Delete handlers
  const handleDelete = (id: number) => {
    setDeleteConfirm(id);
  };

  const handleConfirmDelete = async () => {
    if (!deleteConfirm) return;

    try {
      const response = await apiService.deleteExpense(deleteConfirm);
      
      if (response.data.success) {
        setDeleteConfirm(null);
        await fetchExpenses(); // Refresh the list
      } else {
        setError(response.data.message || 'Failed to delete expense');
      }
    } catch (error: any) {
      console.error('Delete expense error:', error);
      setError(error.response?.data?.message || 'Failed to delete expense');
    }
  };

  const handleCancelDelete = () => {
    setDeleteConfirm(null);
  };

  // Utility functions
  const clearError = () => {
    setError('');
  };

  const refreshData = () => {
    fetchExpenses();
  };

  return {
    // Data state
    expenses,
    categories,
    paymentMethods,
    
    // Loading and error states
    loading,
    error,
    editLoading,
    
    // Pagination state
    currentPage,
    totalPages,
    totalExpenses,
    totalAmount,
    
    // Filter state
    filters,
    
    // Modal state
    editingExpense,
    deleteConfirm,
    
    // Actions
    handleFilterChange,
    handleSort,
    handlePageChange,
    handleEdit,
    handleSaveEdit,
    handleCancelEdit,
    handleDelete,
    handleConfirmDelete,
    handleCancelDelete,
    clearError,
    refreshData
  };
};