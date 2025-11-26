import React, { useState, useEffect } from 'react';
import { apiService } from '../utils/api';
import { Expense } from '../types';
import './MonthlySummary.css';

interface CategorySummary {
  category_name: string;
  expense_count: number;
  total_amount: number;
  percentage: number;
}

interface MonthlySummaryData {
  year: number;
  month: number;
  summary: {
    total_expenses: number;
    total_amount: number;
    categories: CategorySummary[];
  };
  expenses: Expense[];
}

interface MonthlyTrends {
  currentMonth: number;
  previousMonth: number;
  growth: number;
  growthPercentage: number;
}

const MonthlySummary: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [summaryData, setSummaryData] = useState<MonthlySummaryData | null>(null);
  const [trends, setTrends] = useState<MonthlyTrends | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' }
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  useEffect(() => {
    fetchMonthlySummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMonth, selectedYear]);

  const fetchMonthlySummary = async () => {
    setLoading(true);
    setError('');

    try {
      // Fetch monthly summary
      const summaryResponse = await apiService.getMonthlySummary(selectedYear, selectedMonth);
      
      if (summaryResponse.data.success) {
        // Calculate percentages for categories
        const categories = summaryResponse.data.summary.categories.map((cat: any) => ({
          ...cat,
          percentage: summaryResponse.data.summary.total_amount > 0 
            ? (cat.total_amount / summaryResponse.data.summary.total_amount) * 100 
            : 0
        }));

        setSummaryData({
          ...summaryResponse.data,
          summary: {
            ...summaryResponse.data.summary,
            categories
          }
        });

        // Fetch previous month for comparison
        const prevMonth = selectedMonth === 1 ? 12 : selectedMonth - 1;
        const prevYear = selectedMonth === 1 ? selectedYear - 1 : selectedYear;
        
        try {
          const prevSummaryResponse = await apiService.getMonthlySummary(prevYear, prevMonth);
          if (prevSummaryResponse.data.success) {
            const currentTotal = summaryResponse.data.summary.total_amount;
            const previousTotal = prevSummaryResponse.data.summary.total_amount;
            const growth = currentTotal - previousTotal;
            const growthPercentage = previousTotal > 0 ? (growth / previousTotal) * 100 : 0;

            setTrends({
              currentMonth: currentTotal,
              previousMonth: previousTotal,
              growth,
              growthPercentage
            });
          }
        } catch (prevError) {
          console.log('Could not fetch previous month data');
        }
      } else {
        setError(summaryResponse.data.message || 'Failed to fetch monthly summary');
      }
    } catch (error: any) {
      console.error('Fetch monthly summary error:', error);
      setError(error.response?.data?.message || 'Failed to load monthly summary');
    } finally {
      setLoading(false);
    }
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getMonthName = (month: number) => {
    return months.find(m => m.value === month)?.label || 'Unknown';
  };

  const getCategoryIcon = (categoryName: string) => {
    const icons: { [key: string]: string } = {
      'Food': '🍔',
      'Transport': '🚗',
      'Shopping': '🛍️',
      'Bills': '📄',
      'Entertainment': '🎬',
      'Health': '🏥',
      'Other': '📦'
    };
    return icons[categoryName] || '📦';
  };

  const getCategoryColor = (index: number) => {
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
      '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'
    ];
    return colors[index % colors.length];
  };

  if (loading) {
    return (
      <div className="monthly-summary-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading monthly summary...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="monthly-summary-container">
      {/* Header Section */}
      <div className="summary-header">
        <div className="header-left">
          <h1>Monthly Summary</h1>
          <p className="summary-subtitle">
            Detailed breakdown of your expenses
          </p>
        </div>
        
        <div className="header-controls">
          <div className="month-selector">
            <label>Month:</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="form-control"
            >
              {months.map(month => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
          </div>

          <div className="year-selector">
            <label>Year:</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="form-control"
            >
              {years.map(year => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {summaryData ? (
        <>
          {/* Summary Cards */}
          <div className="summary-cards">
            <div className="summary-card total-card">
              <div className="card-icon">💰</div>
              <div className="card-content">
                <h3>{formatAmount(summaryData.summary.total_amount)}</h3>
                <p>Total Spent</p>
              </div>
            </div>

            <div className="summary-card expenses-card">
              <div className="card-icon">📊</div>
              <div className="card-content">
                <h3>{summaryData.summary.total_expenses}</h3>
                <p>Total Expenses</p>
              </div>
            </div>

            <div className="summary-card average-card">
              <div className="card-icon">📈</div>
              <div className="card-content">
                <h3>
                  {summaryData.summary.total_expenses > 0 
                    ? formatAmount(summaryData.summary.total_amount / summaryData.summary.total_expenses)
                    : '$0.00'
                  }
                </h3>
                <p>Average per Expense</p>
              </div>
            </div>

            {trends && (
              <div className="summary-card trend-card">
                <div className="card-icon">
                  {trends.growth >= 0 ? '📈' : '📉'}
                </div>
                <div className="card-content">
                  <h3 className={trends.growth >= 0 ? 'trend-up' : 'trend-down'}>
                    {trends.growth >= 0 ? '+' : ''}{formatAmount(trends.growth)}
                  </h3>
                  <p>vs Last Month ({trends.growthPercentage.toFixed(1)}%)</p>
                </div>
              </div>
            )}
          </div>

          {/* Category Breakdown */}
          {summaryData.summary.categories.length > 0 ? (
            <div className="category-breakdown">
              <h2>Category Breakdown</h2>
              <div className="category-grid">
                {summaryData.summary.categories.map((category, index) => (
                  <div key={category.category_name} className="category-card">
                    <div className="category-header">
                      <div className="category-info">
                        <span className="category-icon">
                          {getCategoryIcon(category.category_name)}
                        </span>
                        <span className="category-name">{category.category_name}</span>
                      </div>
                      <div className="category-amount">
                        {formatAmount(category.total_amount)}
                      </div>
                    </div>
                    
                    <div className="category-details">
                      <div className="expense-count">
                        {category.expense_count} expense{category.expense_count !== 1 ? 's' : ''}
                      </div>
                      <div className="category-percentage">
                        {category.percentage.toFixed(1)}% of total
                      </div>
                    </div>

                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${category.percentage}%`,
                          backgroundColor: getCategoryColor(index)
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <h3>📊 No expenses for {getMonthName(selectedMonth)} {selectedYear}</h3>
              <p>Start adding expenses to see your monthly breakdown!</p>
            </div>
          )}

          {/* Additional Insights */}
          {summaryData.summary.categories.length > 0 && (
            <div className="insights-section">
              <h2>Monthly Insights</h2>
              <div className="insights-grid">
                <div className="insight-card">
                  <h4>🏆 Top Category</h4>
                  <p>
                    <strong>{summaryData.summary.categories[0]?.category_name}</strong> 
                    {' '}({formatAmount(summaryData.summary.categories[0]?.total_amount)})
                  </p>
                </div>

                <div className="insight-card">
                  <h4>💡 Daily Average</h4>
                  <p>
                    <strong>
                      {formatAmount(summaryData.summary.total_amount / new Date(selectedYear, selectedMonth, 0).getDate())}
                    </strong> per day
                  </p>
                </div>

                <div className="insight-card">
                  <h4>🎯 Most Active</h4>
                  <p>
                    <strong>
                      {summaryData.summary.categories.reduce((prev, current) => 
                        prev.expense_count > current.expense_count ? prev : current
                      )?.category_name}
                    </strong> 
                    {' '}({summaryData.summary.categories.reduce((prev, current) => 
                      prev.expense_count > current.expense_count ? prev : current
                    )?.expense_count} expenses)
                  </p>
                </div>

                {trends && (
                  <div className="insight-card">
                    <h4>📊 Trend</h4>
                    <p>
                      {Math.abs(trends.growthPercentage) < 5 ? (
                        <span className="trend-stable">Stable spending</span>
                      ) : trends.growth > 0 ? (
                        <span className="trend-up">Spending increased</span>
                      ) : (
                        <span className="trend-down">Spending decreased</span>
                      )}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">
          <h3>📊 No data available</h3>
          <p>Unable to load summary for {getMonthName(selectedMonth)} {selectedYear}</p>
        </div>
      )}
    </div>
  );
};

export default MonthlySummary;