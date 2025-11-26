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

  static async findByUserId(userId, { page = 1, limit = 10, search = '', categoryId = null, paymentMethodId = null, startDate = null, endDate = null, sortBy = 'expense_date', sortOrder = 'DESC' }) {
    try {
      const offset = (page - 1) * limit;
      
      let query = `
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
      `;
      
      const params = [userId];
      
      // Add search filter
      if (search) {
        query += ' AND e.description LIKE ?';
        params.push(`%${search}%`);
      }
      
      // Add category filter
      if (categoryId) {
        query += ' AND e.category_id = ?';
        params.push(categoryId);
      }
      
      // Add payment method filter
      if (paymentMethodId) {
        query += ' AND e.payment_method_id = ?';
        params.push(paymentMethodId);
      }
      
      // Add date range filter
      if (startDate) {
        query += ' AND e.expense_date >= ?';
        params.push(startDate);
      }
      
      if (endDate) {
        query += ' AND e.expense_date <= ?';
        params.push(endDate);
      }
      
      // Add sorting with proper column mapping
      let orderByColumn;
      switch (sortBy) {
        case 'category_name':
          orderByColumn = 'c.name';
          break;
        case 'payment_method_name':
          orderByColumn = 'pm.name';
          break;
        default:
          orderByColumn = `e.${sortBy}`;
      }
      query += ` ORDER BY ${orderByColumn} ${sortOrder}`;
      
      // Add pagination
      query += ' LIMIT ? OFFSET ?';
      params.push(limit, offset);
      
      const [rows] = await pool.execute(query, params);
      
      // Get total count for pagination
      let countQuery = 'SELECT COUNT(*) as total FROM expenses e WHERE user_id = ?';
      const countParams = [userId];
      
      if (search) {
        countQuery += ' AND description LIKE ?';
        countParams.push(`%${search}%`);
      }
      
      if (categoryId) {
        countQuery += ' AND category_id = ?';
        countParams.push(categoryId);
      }
      
      if (paymentMethodId) {
        countQuery += ' AND payment_method_id = ?';
        countParams.push(paymentMethodId);
      }
      
      if (startDate) {
        countQuery += ' AND expense_date >= ?';
        countParams.push(startDate);
      }
      
      if (endDate) {
        countQuery += ' AND expense_date <= ?';
        countParams.push(endDate);
      }
      
      const [countResult] = await pool.execute(countQuery, countParams);
      const total = countResult[0].total;
      
      return {
        expenses: rows,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      throw error;
    }
  }

  static async findById(id, userId) {
    try {
      const [rows] = await pool.execute(
        `SELECT 
          e.id, e.amount, e.description, 
          DATE_FORMAT(e.expense_date, '%Y-%m-%d') as expense_date, e.created_at, e.updated_at,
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