const { pool } = require('../config/database');

class Category {
  static async getAll() {
    try {
      const [rows] = await pool.execute(
        'SELECT id, name, description FROM categories ORDER BY name'
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.execute(
        'SELECT id, name, description FROM categories WHERE id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  }
}

class PaymentMethod {
  static async getAll() {
    try {
      const [rows] = await pool.execute(
        'SELECT id, name, description FROM payment_methods ORDER BY name'
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.execute(
        'SELECT id, name, description FROM payment_methods WHERE id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = { Category, PaymentMethod };