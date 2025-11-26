const express = require('express');
const { body } = require('express-validator');
const expenseController = require('../controllers/expenseController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const expenseValidation = [
  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be a positive number'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage('Description must not exceed 255 characters'),
  body('categoryId')
    .isInt({ min: 1 })
    .withMessage('Valid category is required'),
  body('paymentMethodId')
    .isInt({ min: 1 })
    .withMessage('Valid payment method is required'),
  body('expenseDate')
    .isDate()
    .withMessage('Valid date is required')
];

// All routes require authentication
router.use(requireAuth);

// Routes
router.get('/', expenseController.getExpenses);
router.post('/', expenseValidation, expenseController.createExpense);
router.get('/summary/:year/:month', expenseController.getMonthlySummary);
router.get('/:id', expenseController.getExpense);
router.put('/:id', expenseValidation, expenseController.updateExpense);
router.delete('/:id', expenseController.deleteExpense);

module.exports = router;