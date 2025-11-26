import React from 'react';
import { useExpenseList } from '../hooks/useExpenseList';
import ExpenseListHeader from '../components/expenses/ExpenseListHeader';
import ExpenseFilters from '../components/expenses/ExpenseFilters';
import ExpenseTable from '../components/expenses/ExpenseTable';
import ExpensePagination from '../components/expenses/ExpensePagination';
import EditExpenseModal from '../components/expenses/EditExpenseModal';
import DeleteConfirmModal from '../components/expenses/DeleteConfirmModal';
import './ExpenseList.css';

const ExpenseList: React.FC = () => {
  const {
    expenses,
    categories,
    paymentMethods,
    loading,
    error,
    editLoading,
    currentPage,
    totalPages,
    totalExpenses,
    totalAmount,
    filters,
    editingExpense,
    deleteConfirm,
    handleFilterChange,
    handleSort,
    handlePageChange,
    handleEdit,
    handleSaveEdit,
    handleCancelEdit,
    handleDelete,
    handleConfirmDelete,
    handleCancelDelete,
    clearError
  } = useExpenseList();

  const expenseToDelete = deleteConfirm ? expenses.find(exp => exp.id === deleteConfirm) || null : null;

  return (
    <div className="expense-list-container">
      {error && (
        <div className="alert alert-danger">
          <span>{error}</span>
          <button onClick={clearError}>×</button>
        </div>
      )}

      <ExpenseListHeader 
        totalExpenses={totalExpenses} 
        totalAmount={totalAmount} 
      />

      <ExpenseFilters
        filters={filters}
        categories={categories}
        paymentMethods={paymentMethods}
        onFilterChange={handleFilterChange}
      />

      <ExpenseTable
        expenses={expenses}
        loading={loading}
        filters={filters}
        onSort={handleSort}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <ExpensePagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalExpenses}
        itemsPerPage={10}
        onPageChange={handlePageChange}
      />

      <EditExpenseModal
        editingExpense={editingExpense}
        categories={categories}
        paymentMethods={paymentMethods}
        isLoading={editLoading}
        onSave={handleSaveEdit}
        onCancel={handleCancelEdit}
      />

      <DeleteConfirmModal
        expense={expenseToDelete}
        isOpen={deleteConfirm !== null}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
};

export default ExpenseList;
