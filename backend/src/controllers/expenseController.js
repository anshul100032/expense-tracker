const { validationResult } = require('express-validator');
const Expense = require('../models/Expense');

const expenseController = {
  async createExpense(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { amount, description, categoryId, paymentMethodId, expenseDate } = req.body;
      const userId = req.session.userId;

      const expenseId = await Expense.create({
        userId,
        amount,
        description,
        categoryId,
        paymentMethodId,
        expenseDate
      });

      // Get the created expense with category and payment method names
      const expense = await Expense.findById(expenseId, userId);

      res.status(201).json({
        success: true,
        message: 'Expense created successfully',
        expense
      });

    } catch (error) {
      console.error('Create expense error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  async getExpenses(req, res) {
    try {
      const userId = req.session.userId;
      const {
        page = 1,
        limit = 10,
        search = '',
        categoryId = null,
        paymentMethodId = null,
        startDate = null,
        endDate = null,
        sortBy = 'expense_date',
        sortOrder = 'DESC'
      } = req.query;

      const result = await Expense.findByUserId(userId, {
        page: parseInt(page),
        limit: parseInt(limit),
        search,
        categoryId: categoryId ? parseInt(categoryId) : null,
        paymentMethodId: paymentMethodId ? parseInt(paymentMethodId) : null,
        startDate,
        endDate,
        sortBy,
        sortOrder: sortOrder.toUpperCase()
      });

      res.json({
        success: true,
        ...result
      });

    } catch (error) {
      console.error('Get expenses error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  async getExpense(req, res) {
    try {
      const { id } = req.params;
      const userId = req.session.userId;

      const expense = await Expense.findById(id, userId);
      if (!expense) {
        return res.status(404).json({
          success: false,
          message: 'Expense not found'
        });
      }

      res.json({
        success: true,
        expense
      });

    } catch (error) {
      console.error('Get expense error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  async updateExpense(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { id } = req.params;
      const { amount, description, categoryId, paymentMethodId, expenseDate } = req.body;
      const userId = req.session.userId;

      // Check if expense exists and belongs to user
      const existingExpense = await Expense.findById(id, userId);
      if (!existingExpense) {
        return res.status(404).json({
          success: false,
          message: 'Expense not found'
        });
      }

      const updated = await Expense.update(id, userId, {
        amount,
        description,
        categoryId,
        paymentMethodId,
        expenseDate
      });

      if (!updated) {
        return res.status(400).json({
          success: false,
          message: 'Failed to update expense'
        });
      }

      // Get updated expense
      const expense = await Expense.findById(id, userId);

      res.json({
        success: true,
        message: 'Expense updated successfully',
        expense
      });

    } catch (error) {
      console.error('Update expense error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  async deleteExpense(req, res) {
    try {
      const { id } = req.params;
      const userId = req.session.userId;

      // Check if expense exists and belongs to user
      const existingExpense = await Expense.findById(id, userId);
      if (!existingExpense) {
        return res.status(404).json({
          success: false,
          message: 'Expense not found'
        });
      }

      const deleted = await Expense.delete(id, userId);
      if (!deleted) {
        return res.status(400).json({
          success: false,
          message: 'Failed to delete expense'
        });
      }

      res.json({
        success: true,
        message: 'Expense deleted successfully'
      });

    } catch (error) {
      console.error('Delete expense error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  async getMonthlySummary(req, res) {
    try {
      const { year, month } = req.params;
      const userId = req.session.userId;

      // Validate year and month
      const yearNum = parseInt(year);
      const monthNum = parseInt(month);

      if (!yearNum || yearNum < 1900 || yearNum > 2100) {
        return res.status(400).json({
          success: false,
          message: 'Invalid year'
        });
      }

      if (!monthNum || monthNum < 1 || monthNum > 12) {
        return res.status(400).json({
          success: false,
          message: 'Invalid month'
        });
      }

      const summary = await Expense.getMonthlySummary(userId, yearNum, monthNum);

      res.json({
        success: true,
        ...summary
      });

    } catch (error) {
      console.error('Get monthly summary error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
};

module.exports = expenseController;