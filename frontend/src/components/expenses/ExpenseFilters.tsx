import React from 'react';
import { Category, PaymentMethod } from '../../types';
import { FilterState } from '../../hooks/useExpenseList';
import './ExpenseFilters.css';

interface ExpenseFiltersProps {
  filters: FilterState;
  categories: Category[];
  paymentMethods: PaymentMethod[];
  onFilterChange: (key: string, value: string) => void;
}

const ExpenseFilters: React.FC<ExpenseFiltersProps> = ({
  filters,
  categories,
  paymentMethods,
  onFilterChange
}) => {
  return (
    <div className="expense-filters">
      <div className="filter-row">
        <div className="filter-group">
          <input
            type="text"
            placeholder="🔍 Search expenses..."
            className="form-control search-input"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <select
            className="form-control"
            value={filters.categoryId}
            onChange={(e) => onFilterChange('categoryId', e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <select
            className="form-control"
            value={filters.paymentMethodId}
            onChange={(e) => onFilterChange('paymentMethodId', e.target.value)}
          >
            <option value="">All Payment Methods</option>
            {paymentMethods.map(method => (
              <option key={method.id} value={method.id}>
                {method.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filter-row">
        <div className="filter-group">
          <label>From Date:</label>
          <input
            type="date"
            className="form-control"
            value={filters.startDate}
            onChange={(e) => onFilterChange('startDate', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>To Date:</label>
          <input
            type="date"
            className="form-control"
            value={filters.endDate}
            onChange={(e) => onFilterChange('endDate', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <button
            type="button"
            className="clear-filters-btn"
            onClick={() => {
              onFilterChange('search', '');
              onFilterChange('categoryId', '');
              onFilterChange('paymentMethodId', '');
              onFilterChange('startDate', '');
              onFilterChange('endDate', '');
            }}
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseFilters;