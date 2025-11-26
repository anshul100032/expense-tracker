#!/bin/bash

# Setup script for Expense Tracker Application

echo "🚀 Setting up Expense Tracker Application..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 24+ and try again."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 24 ]; then
    echo "❌ Node.js version 24+ is required. Current version: $(node -v)"
    exit 1
fi

# Check if MySQL is running
if ! command -v mysql &> /dev/null; then
    echo "⚠️  MySQL is not installed or not in PATH. Please install MySQL 8.0+ and ensure it's running."
fi

echo "✅ Node.js version: $(node -v)"

# Setup Backend
echo "📦 Setting up backend dependencies..."
cd backend
npm install

# Copy environment file
if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚙️  Created .env file. Please update database credentials in backend/.env"
fi

cd ..

# Setup Frontend
echo "📦 Setting up frontend dependencies..."
cd frontend
npm install

cd ..

echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update database credentials in backend/.env"
echo "2. Create MySQL database: CREATE DATABASE expense_tracker;"
echo "3. Run database schema: mysql -u username -p expense_tracker < backend/database/schema.sql"
echo "4. Start backend: cd backend && npm run dev"
echo "5. Start frontend: cd frontend && npm start"
echo ""
echo "🌐 Frontend will run on: http://localhost:3000"
echo "🔧 Backend will run on: http://localhost:5000"