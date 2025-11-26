-- Create database
CREATE DATABASE IF NOT EXISTS sql12808495;
USE sql12808495;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payment methods table
CREATE TABLE IF NOT EXISTS payment_methods (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Expenses table
CREATE TABLE IF NOT EXISTS expenses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    description TEXT,
    category_id INT NOT NULL,
    payment_method_id INT NOT NULL,
    expense_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    FOREIGN KEY (payment_method_id) REFERENCES payment_methods(id),
    INDEX idx_user_date (user_id, expense_date),
    INDEX idx_category (category_id),
    INDEX idx_payment_method (payment_method_id)
);

-- Insert default categories
INSERT INTO categories (name, description) VALUES
('Food', 'Restaurant meals, groceries, and food delivery'),
('Transport', 'Public transport, fuel, parking, and vehicle maintenance'),
('Shopping', 'Clothes, electronics, and general shopping'),
('Bills', 'Utilities, rent, phone bills, and subscriptions'),
('Entertainment', 'Movies, games, concerts, and leisure activities'),
('Health', 'Medical expenses, pharmacy, and health insurance'),
('Other', 'Miscellaneous expenses that don\'t fit other categories');

-- Insert default payment methods
INSERT INTO payment_methods (name, description) VALUES
('Cash', 'Physical cash payments'),
('Credit Card', 'Credit card transactions'),
('Debit Card', 'Debit card transactions'),
('UPI', 'Unified Payments Interface transactions');