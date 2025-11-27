import React from 'react';
import { Expense } from '../../types';
import { formatAmount, formatDate, getAmountColorClass } from '../../utils/expenseUtils';
import './ExpenseTable.css';

interface ExpenseTableRowProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: number) => void;
}

const ExpenseTableRow: React.FC<ExpenseTableRowProps> = ({ expense, onEdit, onDelete }) => {
  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onEdit(expense);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(expense.id);
  };

  return (
    <tr className="expense-row">
      <td className="description-cell">
        <div className="description-content">
          {expense.description}
        </div>
      </td>
      <td>
        <span className="category-badge">
          {expense.category_name}
        </span>
      </td>
      <td>{expense.payment_method_name}</td>
      <td>{formatDate(expense.expense_date)}</td>
      <td className={`amount-cell ${getAmountColorClass(parseFloat(expense.amount.toString()))}`}>
        {formatAmount(parseFloat(expense.amount.toString()))}
      </td>
      <td className="actions-cell">
        <div className="action-buttons">
          <button
            className="action-btn edit-btn"
            onClick={handleEdit}
            title="Edit expense"
          >
            Edit
          </button>
          <button
            className="action-btn delete-btn"
            onClick={handleDelete}
            title="Delete expense"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

interface ExpenseTableProps {
  expenses: Expense[];
  loading: boolean;
  onEdit: (expense: Expense) => void;
  onDelete: (id: number) => void;
}

const ExpenseTable: React.FC<ExpenseTableProps> = ({
  expenses,
  loading,
  onEdit,
  onDelete
}) => {
  if (loading) {
    return (
      <div className="expense-table-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading expenses...</p>
        </div>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="expense-table-container">
        <div className="empty-state">
          <div className="empty-content">
            <h3>No expenses found</h3>
            <p>You haven't added any expenses yet or they don't match your current filters.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="expense-table-container">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Description</th>
            <th>Category</th>
            <th>Payment Method</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map(expense => (
            <ExpenseTableRow
              key={expense.id}
              expense={expense}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;