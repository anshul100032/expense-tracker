import React from 'react';
import { Expense } from '../../types';
import { formatAmount, formatDate } from '../../utils/expenseUtils';
import './Modal.css';

interface DeleteConfirmModalProps {
  expense: Expense | null;
  isOpen: boolean;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  expense,
  isOpen,
  onConfirm,
  onCancel
}) => {
  if (!isOpen || !expense) {
    return null;
  }

  const handleConfirm = async () => {
    await onConfirm();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Confirm Delete</h3>
          <button
            type="button"
            className="modal-close"
            onClick={onCancel}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          <p className="confirmation-text">
            Are you sure you want to delete this expense? This action cannot be undone.
          </p>
          
          <div className="expense-details">
            <p><strong>Amount:</strong> {formatAmount(parseFloat(expense.amount.toString()))}</p>
            <p><strong>Description:</strong> {expense.description}</p>
            <p><strong>Category:</strong> {expense.category_name}</p>
            <p><strong>Payment Method:</strong> {expense.payment_method_name}</p>
            <p><strong>Date:</strong> {formatDate(expense.expense_date)}</p>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleConfirm}
            >
              Delete Expense
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;