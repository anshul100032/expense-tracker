import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../utils/api';
import { Category, PaymentMethod, ExpenseFormData } from '../types';
import './AddExpense.css';

const AddExpense: React.FC = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState<ExpenseFormData>({
    amount: '',
    description: '',
    categoryId: '',
    paymentMethodId: '',
    expenseDate: new Date().toISOString().split('T')[0], // Today's date
  });

  // Fetch categories and payment methods on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesResponse, paymentMethodsResponse] = await Promise.all([
          apiService.getCategories(),
          apiService.getPaymentMethods()
        ]);

        if (categoriesResponse.data.success) {
          setCategories(categoriesResponse.data.categories);
        }

        if (paymentMethodsResponse.data.success) {
          setPaymentMethods(paymentMethodsResponse.data.paymentMethods);
        }
      } catch (error) {
        console.error('Failed to fetch form data:', error);
        setError('Failed to load form data. Please refresh the page.');
      }
    };

    fetchData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = (): string | null => {
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      return 'Please enter a valid amount greater than 0';
    }
    if (!formData.description.trim()) {
      return 'Please enter a description';
    }
    if (!formData.categoryId) {
      return 'Please select a category';
    }
    if (!formData.paymentMethodId) {
      return 'Please select a payment method';
    }
    if (!formData.expenseDate) {
      return 'Please select a date';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate form
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const expenseData = {
        amount: parseFloat(formData.amount),
        description: formData.description.trim(),
        categoryId: parseInt(formData.categoryId),
        paymentMethodId: parseInt(formData.paymentMethodId),
        expenseDate: formData.expenseDate
      };

      const response = await apiService.createExpense(expenseData);

      if (response.data.success) {
        setSuccess('Expense added successfully!');
        // Reset form
        setFormData({
          amount: '',
          description: '',
          categoryId: '',
          paymentMethodId: '',
          expenseDate: new Date().toISOString().split('T')[0]
        });
        
        // Redirect to expenses list after a brief delay
        setTimeout(() => {
          navigate('/expenses');
        }, 1500);
      } else {
        setError(response.data.message || 'Failed to add expense');
      }
    } catch (error: any) {
      console.error('Add expense error:', error);
      setError(
        error.response?.data?.message || 
        error.message || 
        'Failed to add expense. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Add New Expense</h1>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="amount">Amount *</label>
          <input
            type="number"
            id="amount"
            name="amount"
            className="form-control"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            className="form-control"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter expense description..."
            rows={3}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="categoryId">Category *</label>
          <select
            id="categoryId"
            name="categoryId"
            className="form-control"
            value={formData.categoryId}
            onChange={handleChange}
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
          <label htmlFor="paymentMethodId">Payment Method *</label>
          <select
            id="paymentMethodId"
            name="paymentMethodId"
            className="form-control"
            value={formData.paymentMethodId}
            onChange={handleChange}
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
          <label htmlFor="expenseDate">Date *</label>
          <input
            type="date"
            id="expenseDate"
            name="expenseDate"
            className="form-control"
            value={formData.expenseDate}
            onChange={handleChange}
            max={new Date().toISOString().split('T')[0]} // Can't select future dates
            required
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', marginBottom: '1rem' }}
          >
            {loading ? 'Adding Expense...' : 'Add Expense'}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/expenses')}
            style={{ width: '100%' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddExpense;