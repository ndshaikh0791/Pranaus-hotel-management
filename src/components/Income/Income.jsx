import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Income.css';

const Income = () => {
    const navigate = useNavigate();
    const [timeframe, setTimeframe] = useState('today');
    const [selectedChart, setSelectedChart] = useState('bar');
    const [paymentFilter, setPaymentFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    // Sample income data
    const incomeData = {
        today: {
            total: 45200,
            cash: 18500,
            online: 19700,
            card: 7000,
            pendingRefund: 2800,
            transactions: 24
        },
        week: {
            total: 285000,
            cash: 112000,
            online: 128000,
            card: 45000,
            pendingRefund: 5600,
            transactions: 156
        },
        month: {
            total: 1250000,
            cash: 520000,
            online: 580000,
            card: 150000,
            pendingRefund: 12500,
            transactions: 680
        },
        year: {
            total: 15000000,
            cash: 6200000,
            online: 6800000,
            card: 2000000,
            pendingRefund: 45000,
            transactions: 8200
        }
    };

    // Recent transactions
    const recentTransactions = [
        { id: 1, guest: 'Rahul Sharma', room: '204', amount: 7500, method: 'online', status: 'completed', time: '10:30 AM', date: '2024-03-15' },
        { id: 2, guest: 'Priya Patel', room: '105', amount: 2500, method: 'cash', status: 'completed', time: '11:45 AM', date: '2024-03-15' },
        { id: 3, guest: 'Amit Kumar', room: '301', amount: 12500, method: 'card', status: 'completed', time: '09:15 AM', date: '2024-03-15' },
        { id: 4, guest: 'Sneha Reddy', room: '405', amount: 5600, method: 'online', status: 'pending', time: '02:20 PM', date: '2024-03-15' },
        { id: 5, guest: 'Vikram Singh', room: '502', amount: 4200, method: 'cash', status: 'completed', time: '04:30 PM', date: '2024-03-14' },
        { id: 6, guest: 'Neha Gupta', room: '203', amount: 3800, method: 'online', status: 'completed', time: '12:10 PM', date: '2024-03-14' },
        { id: 7, guest: 'Rajesh Kumar', room: '107', amount: 9200, method: 'card', status: 'refunded', time: '03:45 PM', date: '2024-03-14' },
        { id: 8, guest: 'Pooja Singh', room: '308', amount: 6300, method: 'online', status: 'completed', time: '05:20 PM', date: '2024-03-13' },
    ];

    // Pending refunds
    const pendingRefunds = [
        { id: 101, guest: 'Sneha Reddy', room: '405', amount: 2800, method: 'online', reason: 'Cancelled booking', date: '2024-03-15' },
        { id: 102, guest: 'Amit Kumar', room: '301', amount: 1250, method: 'card', reason: 'Overpayment', date: '2024-03-14' },
        { id: 103, guest: 'Priya Patel', room: '105', amount: 500, method: 'cash', reason: 'Damage deposit', date: '2024-03-13' },
    ];

    // Daily income for chart
    const dailyIncome = [
        { day: 'Mon', amount: 42000 },
        { day: 'Tue', amount: 38500 },
        { day: 'Wed', amount: 45200 },
        { day: 'Thu', amount: 47800 },
        { day: 'Fri', amount: 52300 },
        { day: 'Sat', amount: 61200 },
        { day: 'Sun', amount: 58900 },
    ];

    // Revenue by payment method
    const revenueByPayment = {
        cash: incomeData[timeframe].cash,
        online: incomeData[timeframe].online,
        card: incomeData[timeframe].card
    };

    const getMethodIcon = (method) => {
        switch(method) {
            case 'online': return 'fa-globe';
            case 'cash': return 'fa-money-bill-wave';
            case 'card': return 'fa-credit-card';
            default: return 'fa-circle';
        }
    };

    const getStatusBadge = (status) => {
        switch(status) {
            case 'completed':
                return <span className="status-badge completed"><i className="fas fa-check-circle"></i> Completed</span>;
            case 'pending':
                return <span className="status-badge pending"><i className="fas fa-clock"></i> Pending</span>;
            case 'refunded':
                return <span className="status-badge refunded"><i className="fas fa-undo-alt"></i> Refunded</span>;
            default:
                return <span className="status-badge">{status}</span>;
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    // Filter transactions
    const filteredTransactions = recentTransactions.filter(transaction => {
        if (paymentFilter !== 'all' && transaction.method !== paymentFilter) return false;
        if (statusFilter !== 'all' && transaction.status !== statusFilter) return false;
        return true;
    });

    return (
        <div className="income-container">
            {/* Premium Header */}
            <div className="premium-header">
                <div className="header-gradient"></div>
                <div className="header-content">
                    <div className="header-left">
                        <div className="brand-badge">
                            <span className="brand-naushad">Income</span>
                            <span className="brand-pranav">Revenue</span>
                        </div>
                        <h1 className="welcome-title">
                            <i className="fas fa-chart-line"></i>
                            Income & Revenue
                        </h1>
                        <p className="welcome-subtitle">
                            <i className="fas fa-rupee-sign"></i>
                            Track your hotel earnings and transactions
                        </p>
                    </div>
                    <div className="header-right">
                        <button className="export-btn">
                            <i className="fas fa-download"></i>
                            Export
                        </button>
                        <div className="date-selector">
                            <i className="fas fa-calendar-alt"></i>
                            <span>Mar 15, 2024</span>
                            <i className="fas fa-chevron-down"></i>
                        </div>
                    </div>
                </div>
            </div>

            {/* Timeframe Tabs */}
            <div className="timeframe-tabs">
                <button 
                    className={`tab-btn ${timeframe === 'today' ? 'active' : ''}`}
                    onClick={() => setTimeframe('today')}
                >
                    Today
                </button>
                <button 
                    className={`tab-btn ${timeframe === 'week' ? 'active' : ''}`}
                    onClick={() => setTimeframe('week')}
                >
                    This Week
                </button>
                <button 
                    className={`tab-btn ${timeframe === 'month' ? 'active' : ''}`}
                    onClick={() => setTimeframe('month')}
                >
                    This Month
                </button>
                <button 
                    className={`tab-btn ${timeframe === 'year' ? 'active' : ''}`}
                    onClick={() => setTimeframe('year')}
                >
                    This Year
                </button>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card total">
                    <div className="stat-icon blue-glow">
                        <i className="fas fa-rupee-sign"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">TOTAL REVENUE</span>
                        <div className="stat-value">{formatCurrency(incomeData[timeframe].total)}</div>
                        <span className="stat-footer positive">
                            <i className="fas fa-arrow-up"></i> +12.5% vs last period
                        </span>
                    </div>
                </div>

                <div className="stat-card cash">
                    <div className="stat-icon green-glow">
                        <i className="fas fa-money-bill-wave"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">CASH</span>
                        <div className="stat-value">{formatCurrency(incomeData[timeframe].cash)}</div>
                        <span className="stat-footer">
                            {((incomeData[timeframe].cash / incomeData[timeframe].total) * 100).toFixed(1)}% of total
                        </span>
                    </div>
                </div>

                <div className="stat-card online">
                    <div className="stat-icon purple-glow">
                        <i className="fas fa-globe"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">ONLINE</span>
                        <div className="stat-value">{formatCurrency(incomeData[timeframe].online)}</div>
                        <span className="stat-footer">
                            {((incomeData[timeframe].online / incomeData[timeframe].total) * 100).toFixed(1)}% of total
                        </span>
                    </div>
                </div>

                <div className="stat-card pending">
                    <div className="stat-icon orange-glow">
                        <i className="fas fa-clock"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">PENDING REFUND</span>
                        <div className="stat-value">{formatCurrency(incomeData[timeframe].pendingRefund)}</div>
                        <span className="stat-footer warning">
                            <i className="fas fa-exclamation-triangle"></i> {pendingRefunds.length} requests
                        </span>
                    </div>
                </div>
            </div>

            {/* Summary Bar */}
            <div className="summary-bar">
                <div className="summary-item">
                    <span className="summary-label">Transactions</span>
                    <span className="summary-value">{incomeData[timeframe].transactions}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Avg. Transaction</span>
                    <span className="summary-value">{formatCurrency(incomeData[timeframe].total / incomeData[timeframe].transactions)}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Digital Payments</span>
                    <span className="summary-value positive">{(((incomeData[timeframe].online + incomeData[timeframe].card) / incomeData[timeframe].total) * 100).toFixed(1)}%</span>
                </div>
            </div>

            {/* Chart Section */}
            <div className="chart-section">
                <div className="section-header">
                    <div className="section-title">
                        <i className="fas fa-chart-bar"></i>
                        <h2>Revenue Overview</h2>
                    </div>
                    <div className="section-actions">
                        <button 
                            className={`chart-control ${selectedChart === 'bar' ? 'active' : ''}`}
                            onClick={() => setSelectedChart('bar')}
                        >
                            <i className="fas fa-chart-bar"></i>
                        </button>
                        <button 
                            className={`chart-control ${selectedChart === 'line' ? 'active' : ''}`}
                            onClick={() => setSelectedChart('line')}
                        >
                            <i className="fas fa-chart-line"></i>
                        </button>
                        <button 
                            className={`chart-control ${selectedChart === 'pie' ? 'active' : ''}`}
                            onClick={() => setSelectedChart('pie')}
                        >
                            <i className="fas fa-chart-pie"></i>
                        </button>
                    </div>
                </div>

                <div className="chart-container">
                    {selectedChart === 'bar' && (
                        <div className="bar-chart">
                            {dailyIncome.map((item, index) => (
                                <div key={index} className="bar-wrapper">
                                    <div 
                                        className="bar" 
                                        style={{ height: `${(item.amount / 65000) * 180}px` }}
                                    >
                                        <span className="bar-value">{formatCurrency(item.amount)}</span>
                                    </div>
                                    <span className="bar-label">{item.day}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {selectedChart === 'line' && (
                        <div className="line-chart">
                            <svg viewBox="0 0 400 150" className="line-svg">
                                <polyline
                                    points="30,120 80,100 130,80 180,60 230,40 280,20 330,40 370,60"
                                    fill="none"
                                    stroke="#2563eb"
                                    strokeWidth="2"
                                />
                                {[30,80,130,180,230,280,330,370].map((x, i) => (
                                    <circle key={i} cx={x} cy={[120,100,80,60,40,20,40,60][i]} r="3" fill="#2563eb" />
                                ))}
                            </svg>
                            <div className="line-labels">
                                {dailyIncome.map((item, index) => (
                                    <span key={index} className="line-label">{item.day}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {selectedChart === 'pie' && (
                        <div className="pie-container">
                            <div className="pie-chart" style={{
                                background: `conic-gradient(
                                    #10b981 0% ${(revenueByPayment.cash / incomeData[timeframe].total) * 100}%,
                                    #8b5cf6 ${(revenueByPayment.cash / incomeData[timeframe].total) * 100}% ${((revenueByPayment.cash + revenueByPayment.online) / incomeData[timeframe].total) * 100}%,
                                    #f59e0b ${((revenueByPayment.cash + revenueByPayment.online) / incomeData[timeframe].total) * 100}% 100%
                                )`}}
                            ></div>
                            <div className="pie-legend">
                                <div className="legend-item">
                                    <span className="legend-color cash"></span>
                                    <span className="legend-label">Cash</span>
                                    <span className="legend-value">{((revenueByPayment.cash / incomeData[timeframe].total) * 100).toFixed(1)}%</span>
                                </div>
                                <div className="legend-item">
                                    <span className="legend-color online"></span>
                                    <span className="legend-label">Online</span>
                                    <span className="legend-value">{((revenueByPayment.online / incomeData[timeframe].total) * 100).toFixed(1)}%</span>
                                </div>
                                <div className="legend-item">
                                    <span className="legend-color card"></span>
                                    <span className="legend-label">Card</span>
                                    <span className="legend-value">{((revenueByPayment.card / incomeData[timeframe].total) * 100).toFixed(1)}%</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Transactions Section */}
            <div className="transactions-section">
                <div className="section-header">
                    <div className="section-title">
                        <i className="fas fa-history"></i>
                        <h2>Recent Transactions</h2>
                    </div>
                    <div className="filter-group">
                        <select 
                            className="filter-select"
                            value={paymentFilter}
                            onChange={(e) => setPaymentFilter(e.target.value)}
                        >
                            <option value="all">All Payments</option>
                            <option value="cash">Cash</option>
                            <option value="online">Online</option>
                            <option value="card">Card</option>
                        </select>
                        <select 
                            className="filter-select"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="completed">Completed</option>
                            <option value="pending">Pending</option>
                            <option value="refunded">Refunded</option>
                        </select>
                    </div>
                </div>

                <div className="table-container">
                    <table className="transactions-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Guest</th>
                                <th>Room</th>
                                <th>Date/Time</th>
                                <th>Amount</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map(transaction => (
                                <tr key={transaction.id}>
                                    <td>
                                        <span className="transaction-id">#TR{transaction.id.toString().padStart(6, '0')}</span>
                                    </td>
                                    <td>
                                        <div className="guest-cell">
                                            <img src={`https://i.pravatar.cc/28?img=${transaction.id}`} alt={transaction.guest} />
                                            {transaction.guest}
                                        </div>
                                    </td>
                                    <td>
                                        <span className="room-badge">{transaction.room}</span>
                                    </td>
                                    <td>
                                        <div className="datetime">
                                            <span className="date">{transaction.date}</span>
                                            <span className="time">{transaction.time}</span>
                                        </div>
                                    </td>
                                    <td className="amount-cell">{formatCurrency(transaction.amount)}</td>
                                    <td>
                                        <span className={`method-badge ${transaction.method}`}>
                                            <i className={`fas ${getMethodIcon(transaction.method)}`}></i>
                                            {transaction.method}
                                        </span>
                                    </td>
                                    <td>{getStatusBadge(transaction.status)}</td>
                                    <td>
                                        <div className="action-group">
                                            <button className="action-icon" title="View Receipt">
                                                <i className="fas fa-receipt"></i>
                                            </button>
                                            <button className="action-icon" title="Download">
                                                <i className="fas fa-download"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Analytics Section */}
            <div className="analytics-section">
                <div className="section-header">
                    <div className="section-title">
                        <i className="fas fa-chart-pie"></i>
                        <h2>Revenue Analytics</h2>
                    </div>
                </div>

                <div className="analytics-grid">
                    {/* Payment Breakdown */}
                    <div className="analytics-card">
                        <h4>Payment Breakdown</h4>
                        <div className="analytics-bars">
                            <div className="analytics-bar">
                                <span className="bar-label">Cash</span>
                                <div className="bar-track">
                                    <div 
                                        className="bar-fill cash" 
                                        style={{width: `${(revenueByPayment.cash / incomeData[timeframe].total) * 100}%`}}
                                    ></div>
                                </div>
                                <span className="bar-value">{formatCurrency(revenueByPayment.cash)}</span>
                            </div>
                            <div className="analytics-bar">
                                <span className="bar-label">Online</span>
                                <div className="bar-track">
                                    <div 
                                        className="bar-fill online" 
                                        style={{width: `${(revenueByPayment.online / incomeData[timeframe].total) * 100}%`}}
                                    ></div>
                                </div>
                                <span className="bar-value">{formatCurrency(revenueByPayment.online)}</span>
                            </div>
                            <div className="analytics-bar">
                                <span className="bar-label">Card</span>
                                <div className="bar-track">
                                    <div 
                                        className="bar-fill card" 
                                        style={{width: `${(revenueByPayment.card / incomeData[timeframe].total) * 100}%`}}
                                    ></div>
                                </div>
                                <span className="bar-value">{formatCurrency(revenueByPayment.card)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Pending Refunds */}
                    <div className="analytics-card">
                        <h4>Pending Refunds</h4>
                        {pendingRefunds.length > 0 ? (
                            <div className="refund-list">
                                {pendingRefunds.map(refund => (
                                    <div key={refund.id} className="refund-item">
                                        <div className="refund-info">
                                            <span className="refund-guest">{refund.guest}</span>
                                            <span className="refund-room">Room {refund.room}</span>
                                        </div>
                                        <div className="refund-amount">
                                            {formatCurrency(refund.amount)}
                                            <span className="refund-reason">{refund.reason}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="no-data">No pending refunds</p>
                        )}
                    </div>

                    {/* Key Metrics */}
                    <div className="analytics-card">
                        <h4>Key Metrics</h4>
                        <div className="metrics-list">
                            <div className="metric-item">
                                <span className="metric-label">Avg. Daily Revenue</span>
                                <span className="metric-value">{formatCurrency(dailyIncome.reduce((sum, d) => sum + d.amount, 0) / 7)}</span>
                            </div>
                            <div className="metric-item">
                                <span className="metric-label">Peak Day</span>
                                <span className="metric-value">Sat ({formatCurrency(61200)})</span>
                            </div>
                            <div className="metric-item">
                                <span className="metric-label">Digital Adoption</span>
                                <span className="metric-value positive">{(((incomeData[timeframe].online + incomeData[timeframe].card) / incomeData[timeframe].total) * 100).toFixed(1)}%</span>
                            </div>
                            <div className="metric-item">
                                <span className="metric-label">Refund Rate</span>
                                <span className="metric-value warning">{((incomeData[timeframe].pendingRefund / incomeData[timeframe].total) * 100).toFixed(2)}%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Income;