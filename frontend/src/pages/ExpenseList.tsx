import React from 'react';
import { useExpenseList } from '../hooks/useExpenseList';
import ExpenseListHeader from '../components/expenses/ExpenseListHeader';
import ExpenseTable from '../components/expenses/ExpenseTable';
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
    totalExpenses,
    totalAmount,
    editingExpense,
    deleteConfirm,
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

      <ExpenseTable
        expenses={expenses}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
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
