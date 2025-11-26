const express = require('express');
const categoryController = require('../controllers/categoryController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(requireAuth);

// Routes
router.get('/categories', categoryController.getCategories);
router.get('/payment-methods', categoryController.getPaymentMethods);

module.exports = router;