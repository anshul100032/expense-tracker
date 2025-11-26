/**
 * Utility functions for expense-related operations
 */

/**
 * Format amount as currency (USD)
 */
export const formatAmount = (amount: number): string => {
  const numAmount = isNaN(amount) ? 0 : amount;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(numAmount);
};

/**
 * Format date for display
 */
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Get sort indicator icon based on current sort state
 */
export const getSortIcon = (column: string, sortBy: string, sortOrder: 'ASC' | 'DESC'): string => {
  if (sortBy !== column) return '↕️';
  return sortOrder === 'ASC' ? '↑' : '↓';
};

/**
 * Get amount color class based on amount value
 */
export const getAmountColorClass = (amount: number): string => {
  if (amount < 50) return 'low-amount';
  if (amount < 200) return 'medium-amount';
  return 'high-amount';
};

/**
 * Parse and validate amount from string input
 */
export const parseAmount = (amountString: string): number => {
  const amount = parseFloat(amountString);
  return isNaN(amount) ? 0 : amount;
};

/**
 * Calculate total amount from expenses array
 */
export const calculateTotalAmount = (expenses: any[]): number => {
  return expenses.reduce((sum: number, expense: any) => {
    return sum + parseAmount(expense.amount.toString());
  }, 0);
};

/**
 * Format expense date for form input (YYYY-MM-DD)
 */
export const formatDateForInput = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toISOString().split('T')[0];
};

/**
 * Get today's date in YYYY-MM-DD format for max date validation
 */
export const getTodayForInput = (): string => {
  return new Date().toISOString().split('T')[0];
};