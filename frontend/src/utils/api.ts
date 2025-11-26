import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API functions
export const apiService = {
  // Categories
  getCategories: () => api.get('/categories'),
  
  // Payment Methods
  getPaymentMethods: () => api.get('/payment-methods'),
  
  // Expenses
  createExpense: (expenseData: {
    amount: number;
    description: string;
    categoryId: number;
    paymentMethodId: number;
    expenseDate: string;
  }) => api.post('/expenses', expenseData),
  
  getExpenses: (params?: {
    page?: number;
    limit?: number;
    search?: string;
    categoryId?: number;
    paymentMethodId?: number;
    startDate?: string;
    endDate?: string;
    sortBy?: string;
    sortOrder?: string;
  }) => api.get('/expenses', { params }),
  
  updateExpense: (id: number, expenseData: {
    amount: number;
    description: string;
    categoryId: number;
    paymentMethodId: number;
    expenseDate: string;
  }) => api.put(`/expenses/${id}`, expenseData),
  
  deleteExpense: (id: number) => api.delete(`/expenses/${id}`),
  
  getMonthlySummary: (year: number, month: number) => 
    api.get(`/expenses/summary/${year}/${month}`),
};

export default api;