const { Category, PaymentMethod } = require('../models/Category');

const categoryController = {
  async getCategories(req, res) {
    try {
      const categories = await Category.getAll();
      res.json({
        success: true,
        categories
      });
    } catch (error) {
      console.error('Get categories error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  },

  async getPaymentMethods(req, res) {
    try {
      const paymentMethods = await PaymentMethod.getAll();
      res.json({
        success: true,
        paymentMethods
      });
    } catch (error) {
      console.error('Get payment methods error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
};

module.exports = categoryController;