const { pool } = require('../config/database');

class Expense {
  static async create({ userId, amount, description, categoryId, paymentMethodId, expenseDate }) {
    try {
      const [result] = await pool.execute(
        'INSERT INTO expenses (user_id, amount, description, category_id, payment_method_id, expense_date) VALUES (?, ?, ?, ?, ?, ?)',
        [userId, amount, description, categoryId, paymentMethodId, expenseDate]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async findByUserId(userId) {
    try {
      const query = `
        SELECT 
          e.id, e.amount, e.description, 
          DATE_FORMAT(e.expense_date, '%Y-%m-%d') as expense_date, e.created_at,
          e.category_id, e.payment_method_id,
          c.name as category_name,
          pm.name as payment_method_name
        FROM expenses e
        JOIN categories c ON e.category_id = c.id
        JOIN payment_methods pm ON e.payment_method_id = pm.id
        WHERE e.user_id = ?
        ORDER BY e.expense_date DESC
      `;
      
      const params = [userId];
      
      const [rows] = await pool.execute(query, params);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async findById(id, userId) {
    try {
      const [rows] = await pool.execute(
        `SELECT 
          e.id, e.amount, e.description, 
          DATE_FORMAT(e.expense_date, '%Y-%m-%d') as expense_date, e.created_at,
          e.category_id, e.payment_method_id,
          c.name as category_name,
          pm.name as payment_method_name
        FROM expenses e
        JOIN categories c ON e.category_id = c.id
        JOIN payment_methods pm ON e.payment_method_id = pm.id
        WHERE e.id = ? AND e.user_id = ?`,
        [id, userId]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async update(id, userId, { amount, description, categoryId, paymentMethodId, expenseDate }) {
    try {
      const [result] = await pool.execute(
        'UPDATE expenses SET amount = ?, description = ?, category_id = ?, payment_method_id = ?, expense_date = ? WHERE id = ? AND user_id = ?',
        [amount, description, categoryId, paymentMethodId, expenseDate, id, userId]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id, userId) {
    try {
      const [result] = await pool.execute(
        'DELETE FROM expenses WHERE id = ? AND user_id = ?',
        [id, userId]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getMonthlySummary(userId, year, month) {
    try {
      const [summaryRows] = await pool.execute(
        `SELECT 
          c.name as category_name,
          COUNT(e.id) as expense_count,
          SUM(e.amount) as total_amount
        FROM expenses e
        JOIN categories c ON e.category_id = c.id
        WHERE e.user_id = ? 
          AND YEAR(e.expense_date) = ? 
          AND MONTH(e.expense_date) = ?
        GROUP BY c.id, c.name
        ORDER BY total_amount DESC`,
        [userId, year, month]
      );

      const [totalRow] = await pool.execute(
        `SELECT 
          COUNT(e.id) as total_expenses,
          SUM(e.amount) as total_amount
        FROM expenses e
        WHERE e.user_id = ? 
          AND YEAR(e.expense_date) = ? 
          AND MONTH(e.expense_date) = ?`,
        [userId, year, month]
      );

      return {
        year,
        month,
        summary: {
          total_expenses: totalRow[0].total_expenses || 0,
          total_amount: totalRow[0].total_amount || 0,
          categories: summaryRows
        }
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Expense;