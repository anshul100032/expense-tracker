import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatAmount } from '../../utils/expenseUtils';
import './ExpenseListHeader.css';

interface ExpenseListHeaderProps {
  totalExpenses: number;
  totalAmount: number;
}

const ExpenseListHeader: React.FC<ExpenseListHeaderProps> = ({
  totalExpenses,
  totalAmount
}) => {
  const navigate = useNavigate();

  const handleAddExpense = () => {
    navigate('/add-expense');
  };

  return (
    <div className="expense-header">
      <div className="header-left">
        <h1>Your Expenses</h1>
        <p className="expense-summary">
          {totalExpenses} expenses • {formatAmount(totalAmount)} total
        </p>
      </div>
      <div className="header-right">
        <button
          className="btn btn-primary"
          onClick={handleAddExpense}
        >
          Add Expense
        </button>
      </div>
    </div>
  );
};

export default ExpenseListHeader;