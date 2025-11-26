import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <Link to="/expenses" className="navbar-brand">
            Expense Tracker
          </Link>
          <div className="navbar-actions">
            <ul className="navbar-nav">
              <li>
                <Link 
                  to="/expenses" 
                  className={`nav-link ${isActive('/expenses') ? 'active' : ''}`}
                >
                  Expenses
                </Link>
              </li>
              <li>
                <Link 
                  to="/add-expense" 
                  className={`nav-link ${isActive('/add-expense') ? 'active' : ''}`}
                >
                  Add Expense
                </Link>
              </li>
              <li>
                <Link 
                  to="/monthly-summary" 
                  className={`nav-link ${isActive('/monthly-summary') ? 'active' : ''}`}
                >
                  Monthly Summary
                </Link>
              </li>
            </ul>
            <div className="user-welcome">
              Welcome, {user?.first_name || user?.username}
            </div>
            <button onClick={handleLogout} className="btn btn-secondary">
              Logout
            </button>
          </div>
        </div>
      </nav>
      <div className="container">
        {children}
      </div>
    </div>
  );
};

export default Layout;