import React, { useState, useEffect } from 'react';
import { Category, PaymentMethod } from '../../types';
import { EditExpenseData } from '../../hooks/useExpenseList';
import { getTodayForInput } from '../../utils/expenseUtils';
import './Modal.css';

interface EditExpenseModalProps {
  editingExpense: EditExpenseData | null;
  categories: Category[];
  paymentMethods: PaymentMethod[];
  isLoading: boolean;
  onSave: (editData: EditExpenseData) => Promise<void>;
  onCancel: () => void;
}

const EditExpenseModal: React.FC<EditExpenseModalProps> = ({
  editingExpense,
  categories,
  paymentMethods,
  isLoading,
  onSave,
  onCancel
}) => {
  const [localEditData, setLocalEditData] = useState<EditExpenseData | null>(null);

  // Sync local state with prop changes
  useEffect(() => {
    setLocalEditData(editingExpense);
  }, [editingExpense]);

  if (!editingExpense || !localEditData) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (localEditData) {
      await onSave(localEditData);
    }
  };

  const updateLocalData = (field: keyof EditExpenseData, value: string) => {
    setLocalEditData(prev => prev ? { ...prev, [field]: value } : null);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Edit Expense</h3>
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
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="edit-amount">Amount *</label>
              <input
                type="number"
                id="edit-amount"
                className="form-control"
                value={localEditData.amount}
                onChange={(e) => updateLocalData('amount', e.target.value)}
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-description">Description *</label>
              <textarea
                id="edit-description"
                className="form-control"
                value={localEditData.description}
                onChange={(e) => updateLocalData('description', e.target.value)}
                rows={3}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-category">Category *</label>
              <select
                id="edit-category"
                className="form-control"
                value={localEditData.categoryId}
                onChange={(e) => updateLocalData('categoryId', e.target.value)}
                required
              >
                <option value="">Select a category</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="edit-payment-method">Payment Method *</label>
              <select
                id="edit-payment-method"
                className="form-control"
                value={localEditData.paymentMethodId}
                onChange={(e) => updateLocalData('paymentMethodId', e.target.value)}
                required
              >
                <option value="">Select payment method</option>
                {paymentMethods.map(method => (
                  <option key={method.id} value={method.id}>
                    {method.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="edit-date">Date *</label>
              <input
                type="date"
                id="edit-date"
                className="form-control"
                value={localEditData.expenseDate}
                onChange={(e) => updateLocalData('expenseDate', e.target.value)}
                max={getTodayForInput()}
                required
              />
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
                type="submit"
                className="btn btn-primary"
                disabled={isLoading}
              >
                {isLoading ? 'Updating...' : 'Update Expense'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditExpenseModal;