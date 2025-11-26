export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface PaymentMethod {
  id: number;
  name: string;
  description: string;
}

export interface Expense {
  id: number;
  amount: number;
  description: string;
  category_id: number;
  payment_method_id: number;
  expense_date: string;
  created_at: string;
  updated_at: string;
  category_name: string;
  payment_method_name: string;
}

export interface ExpenseFormData {
  amount: string;
  description: string;
  categoryId: string;
  paymentMethodId: string;
  expenseDate: string;
}

export interface ExpensesResponse {
  success: boolean;
  expenses: Expense[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface MonthlySummary {
  year: number;
  month: number;
  summary: {
    total_expenses: number;
    total_amount: number;
    categories: {
      category_name: string;
      expense_count: number;
      total_amount: number;
    }[];
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: any[];
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}