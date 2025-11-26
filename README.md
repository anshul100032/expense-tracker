# Expense Tracker Application

A full-stack expense tracking application built with React TypeScript frontend and Node.js Express backend with MySQL database.

## 🌟 Features

### ✅ Implemented Features
- **User Authentication** - Login/Register with session management
- **Add Expense** - Amount, category, date, description, payment method
- **View Expenses** - Paginated table with recent expenses
- **Categories** - Food, Transport, Shopping, Bills, Entertainment, Health, Other
- **Delete Expense** - Remove expenses with confirmation dialog
- **Payment Methods** - Cash, Credit Card, Debit Card, UPI
- **Search Functionality** - Search expenses by description text
- **Form Validation** - Comprehensive validation on both frontend and backend
- **Monthly Summary** - Category-wise expense breakdown and totals
- **Advanced Filtering** - Filter by category, payment method, date range
- **Sorting Options** - Sort by date, amount, category
- **Responsive Design** - Mobile-friendly interface

## Technology Stack

### Backend
- Node.js 24
- Express.js
- MySQL with mysql2
- bcrypt (password hashing)
- express-session (session management)
- cors (Cross-Origin Resource Sharing)

### Frontend
- React 18
- TypeScript
- React Router (navigation)
- Axios (HTTP client)
- CSS Modules (styling)

## Project Structure

```
expense-tracker/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── utils/
│   ├── package.json
│   └── public/
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 24+ ([Download](https://nodejs.org/))
- MySQL 8.0+ ([Download](https://dev.mysql.com/downloads/mysql/))
- Git ([Download](https://git-scm.com/downloads))

### Option 1: Automated Setup (Recommended)
```bash
# Clone the repository
git clone <repository-url>
cd expense-tracker

# Run setup script (macOS/Linux)
chmod +x setup.sh
./setup.sh

# For Windows, run commands manually (see Option 2)
```

### Option 2: Manual Setup

#### 1. Database Setup
```sql
# Connect to MySQL
mysql -u root -p

# Create database
CREATE DATABASE expense_tracker;
USE expense_tracker;

# Exit MySQL
exit
```

#### 2. Backend Setup
```bash
cd backend
npm install

# Copy environment file
cp .env.example .env

# Edit .env file with your database credentials
# DB_HOST=localhost
# DB_USER=root  
# DB_PASSWORD=your_mysql_password
# DB_NAME=expense_tracker
# SESSION_SECRET=your_secret_key

# Initialize database tables
mysql -u root -p expense_tracker < database/schema.sql

# Start backend server
npm run dev
```

#### 3. Frontend Setup
```bash
# In a new terminal
cd frontend
npm install

# Start frontend development server
npm start
```

### 🌐 Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Expense Endpoints
- `GET /api/expenses` - Get expenses (with pagination, search, filters)
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense
- `GET /api/expenses/summary/:year/:month` - Get monthly summary

### Categories & Payment Methods
- `GET /api/categories` - Get all categories
- `GET /api/payment-methods` - Get all payment methods

## 💼 Interview Discussion Points

### 🔧 Features That Can Be Simplified/Removed

#### 1. **Advanced Filtering & Sorting** ⭐⭐⭐
```javascript
// Current: Complex multi-field filtering
GET /api/expenses?category=1&paymentMethod=2&startDate=2024-01-01&endDate=2024-01-31&sortBy=amount&sortOrder=DESC

// Simplified: Basic date filtering only
GET /api/expenses?month=2024-01&sortBy=date
```
**Impact**: Reduces frontend complexity, simpler UI, fewer query parameters

#### 2. **Monthly Summary Dashboard** ⭐⭐⭐
```javascript
// Current: Detailed category breakdowns with percentages
{
  categories: [
    { name: "Food", amount: 5000, count: 15, percentage: 45.5 },
    { name: "Transport", amount: 3000, count: 8, percentage: 27.3 }
  ]
}

// Simplified: Just total monthly expense
{ totalExpenses: 8000, expenseCount: 23 }
```
**Impact**: Removes data aggregation logic, simpler reporting

#### 3. **Payment Method Categories** ⭐⭐
```javascript
// Current: Multiple specific options
["Cash", "Credit Card", "Debit Card", "UPI"]

// Simplified: Two categories
["Cash", "Digital"]
```
**Impact**: Reduces database normalization, fewer form options

#### 4. **Pagination System** ⭐⭐
```javascript
// Current: Server-side pagination with metadata
{ expenses: [...], pagination: { page: 1, total: 150, pages: 15 } }

// Simplified: Client-side pagination or simple "load more"
{ expenses: [...] }
```
**Impact**: Simpler API design, less state management

#### 5. **Search Functionality** ⭐
```sql
-- Current: Text search with LIKE queries
SELECT * FROM expenses WHERE description LIKE '%grocery%'

-- Simplified: Remove search entirely
-- Focus on chronological listing only
```
**Impact**: No text indexing needed, simpler UI

#### 6. **Form Validation Complexity** ⭐
```javascript
// Current: Comprehensive validation
- Email format validation
- Password strength requirements  
- Amount range validation
- Date range validation

// Simplified: Basic required field validation only
- Check if fields are not empty
```
**Impact**: Less validation logic, faster development

### 🚀 Advanced Features for Discussion

#### **Scalability Enhancements** 
- **Database Indexing**: Add indexes on frequently queried fields (user_id, expense_date)
- **API Rate Limiting**: Prevent abuse with request throttling
- **Caching Layer**: Redis for session storage and frequent queries
- **Data Export**: CSV/PDF export functionality
- **Bulk Operations**: Import expenses from CSV files

#### **User Experience Features**
- **Receipt Upload**: Image upload with cloud storage integration
- **Mobile App**: React Native version for iOS/Android  
- **Real-time Updates**: WebSocket integration for live data
- **Expense Analytics**: Charts and graphs using Chart.js/D3.js
- **Budget Planning**: Set monthly budgets with alerts

#### **Enterprise Features**
- **Multi-currency Support**: Exchange rate integration
- **Team Expenses**: Shared expense tracking for organizations
- **Approval Workflow**: Manager approval for expense claims
- **Recurring Expenses**: Automatic monthly expense entries
- **Custom Categories**: User-defined expense categories
- **Receipt OCR**: Automatic data extraction from receipt images

### 🔐 Security Considerations

#### **Current Security Implementation**
```javascript
// Password hashing with bcrypt
const hashedPassword = await bcrypt.hash(password, 10);

// Session-based authentication
app.use(session({
  secret: process.env.SESSION_SECRET,
  httpOnly: true,
  secure: false // Set to true in production with HTTPS
}));

// Input validation with express-validator
body('amount').isFloat({ min: 0.01 }).withMessage('Amount must be positive');
```

#### **Production Security Enhancements**
- **HTTPS Enforcement**: SSL certificates for encrypted communication
- **JWT Tokens**: Stateless authentication for better scalability
- **CSRF Protection**: Cross-site request forgery prevention
- **SQL Injection Prevention**: Parameterized queries (already implemented)
- **XSS Protection**: Content Security Policy headers
- **Rate Limiting**: Prevent brute force attacks
- **Account Lockout**: Temporary account suspension after failed attempts
- **Password Policy**: Strength requirements and expiration
- **Audit Logging**: Track all expense modifications
- **Data Encryption**: Encrypt sensitive data at rest

## 🛠️ Development Information

### Architecture Overview
```
┌─────────────────┐    HTTP/REST    ┌─────────────────┐    MySQL    ┌─────────────────┐
│   React Frontend│◄──────────────► │  Express Backend│◄──────────► │   MySQL Database│
│   (Port 3000)   │                 │   (Port 5000)   │             │                 │
└─────────────────┘                 └─────────────────┘             └─────────────────┘
```

### Key Design Decisions

#### **Backend Architecture**
- **MVC Pattern**: Controllers, Models, and Routes separation
- **Session-based Auth**: Simpler than JWT for this use case
- **Connection Pooling**: MySQL2 pool for better performance
- **Middleware Design**: Modular authentication and validation

#### **Frontend Architecture**
- **Context API**: Centralized authentication state management
- **Custom Hooks**: Reusable logic for API calls
- **Component Composition**: Reusable UI components
- **Protected Routes**: Route-level authentication guards

#### **Database Design**
```sql
-- Normalized schema with foreign key relationships
expenses(id) ──► users(id)
expenses(category_id) ──► categories(id)  
expenses(payment_method_id) ──► payment_methods(id)

-- Indexes for optimal query performance
INDEX idx_user_date ON expenses(user_id, expense_date)
INDEX idx_category ON expenses(category_id)
```

### 📝 Code Quality Features
- **TypeScript**: Strong typing throughout the frontend
- **Input Validation**: Server-side validation with express-validator  
- **Error Handling**: Comprehensive error responses and logging
- **SQL Injection Prevention**: Parameterized queries only
- **CORS Configuration**: Secure cross-origin resource sharing
- **Environment Variables**: Secure configuration management

### 🧪 Testing Recommendations
```bash
# Backend testing with Jest/Supertest
npm install --save-dev jest supertest
npm run test

# Frontend testing with React Testing Library  
npm install --save-dev @testing-library/react @testing-library/jest-dom
npm test

# E2E testing with Cypress
npm install --save-dev cypress
npx cypress run
```

### 📊 Performance Considerations
- **Database Indexing**: Optimized queries for expense retrieval
- **Pagination**: Limits data transfer and improves load times
- **Connection Pooling**: Efficient database connection management
- **Static Assets**: CSS bundling and minification in production
- **API Response Caching**: Potential for Redis integration

This application serves as a solid foundation for enterprise expense management systems and demonstrates full-stack development best practices.

## 🚦 Getting Started for Development

### 1. First Time Setup
```bash
# Clone and setup (use the automated script)
./setup.sh

# Or manually setup both frontend and backend as described above
```

### 2. Daily Development Workflow
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend  
cd frontend && npm start

# Terminal 3: Database operations (if needed)
mysql -u root -p expense_tracker
```

### 3. Common Development Tasks
```bash
# Add new API endpoint
# 1. Create route in src/routes/
# 2. Add controller method in src/controllers/
# 3. Update model if needed in src/models/

# Add new frontend page
# 1. Create component in src/pages/
# 2. Add route in App.tsx
# 3. Add navigation link in Layout.tsx
```

### 4. Environment Variables Reference
```bash
# Backend (.env)
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=expense_tracker
SESSION_SECRET=your_secret_key
NODE_ENV=development
```

## 📚 Learning Resources

- **Node.js**: [Official Documentation](https://nodejs.org/docs/)
- **React**: [React Documentation](https://react.dev/)
- **TypeScript**: [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- **Express**: [Express Guide](https://expressjs.com/en/guide/routing.html)
- **MySQL**: [MySQL Documentation](https://dev.mysql.com/doc/)

## 📄 License
This project is created for educational and interview purposes. Feel free to use and modify as needed.

---
**Created with ❤️ for demonstrating full-stack development skills**