import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Income.css';

const Income = () => {
    const navigate = useNavigate();
    const [timeframe, setTimeframe] = useState('today');
    const [selectedChart, setSelectedChart] = useState('bar');

    // Sample income data
    const incomeData = {
        today: {
            total: 45200,
            cash: 18500,
            online: 19700,
            card: 7000,
            transactions: 24
        },
        week: {
            total: 285000,
            cash: 112000,
            online: 128000,
            card: 45000,
            transactions: 156
        },
        month: {
            total: 1250000,
            cash: 520000,
            online: 580000,
            card: 150000,
            transactions: 680
        },
        year: {
            total: 15000000,
            cash: 6200000,
            online: 6800000,
            card: 2000000,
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

    return (
        <div className="income-container">
            {/* Header */}
            <div className="income-header">
                <div className="header-left">
                    <h1>
                        <i className="fas fa-chart-line"></i>
                        Income & Revenue
                    </h1>
                    <p>Track your hotel's financial performance</p>
                </div>
                <div className="header-right">
                    <button className="export-btn">
                        <i className="fas fa-download"></i>
                        Export Report
                    </button>
                    <button className="date-range-btn">
                        <i className="fas fa-calendar-alt"></i>
                        {timeframe === 'today' && 'Today'}
                        {timeframe === 'week' && 'This Week'}
                        {timeframe === 'month' && 'This Month'}
                        {timeframe === 'year' && 'This Year'}
                        <i className="fas fa-chevron-down"></i>
                    </button>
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

            {/* Summary Cards */}
            <div className="summary-cards">
                <div className="summary-card total">
                    <div className="card-icon">
                        <i className="fas fa-rupee-sign"></i>
                    </div>
                    <div className="card-info">
                        <h3>Total Revenue</h3>
                        <p className="amount">{formatCurrency(incomeData[timeframe].total)}</p>
                        <span className="trend positive">
                            <i className="fas fa-arrow-up"></i> +12.5%
                        </span>
                    </div>
                </div>

                <div className="summary-card cash">
                    <div className="card-icon">
                        <i className="fas fa-money-bill-wave"></i>
                    </div>
                    <div className="card-info">
                        <h3>Cash</h3>
                        <p className="amount">{formatCurrency(incomeData[timeframe].cash)}</p>
                        <span className="trend">41% of total</span>
                    </div>
                </div>

                <div className="summary-card online">
                    <div className="card-icon">
                        <i className="fas fa-globe"></i>
                    </div>
                    <div className="card-info">
                        <h3>Online</h3>
                        <p className="amount">{formatCurrency(incomeData[timeframe].online)}</p>
                        <span className="trend">43% of total</span>
                    </div>
                </div>

                <div className="summary-card card">
                    <div className="card-icon">
                        <i className="fas fa-credit-card"></i>
                    </div>
                    <div className="card-info">
                        <h3>Card</h3>
                        <p className="amount">{formatCurrency(incomeData[timeframe].card)}</p>
                        <span className="trend">16% of total</span>
                    </div>
                </div>

                <div className="summary-card transactions">
                    <div className="card-icon">
                        <i className="fas fa-exchange-alt"></i>
                    </div>
                    <div className="card-info">
                        <h3>Transactions</h3>
                        <p className="amount">{incomeData[timeframe].transactions}</p>
                        <span className="trend">Avg. ₹{(incomeData[timeframe].total / incomeData[timeframe].transactions).toFixed(0)}</span>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="charts-section">
                <div className="chart-header">
                    <h3>
                        <i className="fas fa-chart-bar"></i>
                        Revenue Overview
                    </h3>
                    <div className="chart-controls">
                        <button 
                            className={`control-btn ${selectedChart === 'bar' ? 'active' : ''}`}
                            onClick={() => setSelectedChart('bar')}
                        >
                            <i className="fas fa-chart-bar"></i>
                        </button>
                        <button 
                            className={`control-btn ${selectedChart === 'line' ? 'active' : ''}`}
                            onClick={() => setSelectedChart('line')}
                        >
                            <i className="fas fa-chart-line"></i>
                        </button>
                        <button 
                            className={`control-btn ${selectedChart === 'pie' ? 'active' : ''}`}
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
                                <div key={index} className="chart-bar-wrapper">
                                    <div className="chart-bar" style={{ height: `${(item.amount / 65000) * 200}px` }}>
                                        <span className="bar-value">₹{item.amount/1000}k</span>
                                    </div>
                                    <span className="bar-label">{item.day}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {selectedChart === 'line' && (
                        <div className="line-chart">
                            <svg viewBox="0 0 400 200" className="line-svg">
                                <polyline
                                    points="20,180 70,150 120,120 170,90 220,60 270,30 320,50 370,80"
                                    fill="none"
                                    stroke="#667eea"
                                    strokeWidth="3"
                                />
                                {[20,70,120,170,220,270,320,370].map((x, i) => (
                                    <circle key={i} cx={x} cy={[180,150,120,90,60,30,50,80][i]} r="4" fill="#667eea" />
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
                        <div className="pie-chart">
                            <div className="pie-segment cash" style={{ '--percentage': 41 }}>
                                <span>Cash 41%</span>
                            </div>
                            <div className="pie-segment online" style={{ '--percentage': 43 }}>
                                <span>Online 43%</span>
                            </div>
                            <div className="pie-segment card" style={{ '--percentage': 16 }}>
                                <span>Card 16%</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="transactions-section">
                <div className="section-header">
                    <h3>
                        <i className="fas fa-history"></i>
                        Recent Transactions
                    </h3>
                    <div className="transaction-filters">
                        <button className="filter-btn active">All</button>
                        <button className="filter-btn">Completed</button>
                        <button className="filter-btn">Pending</button>
                        <button className="filter-btn">Refunded</button>
                    </div>
                </div>

                <div className="transactions-table-wrapper">
                    <table className="transactions-table">
                        <thead>
                            <tr>
                                <th>Transaction ID</th>
                                <th>Guest Name</th>
                                <th>Room</th>
                                <th>Date & Time</th>
                                <th>Amount</th>
                                <th>Payment Method</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentTransactions.map(transaction => (
                                <tr key={transaction.id}>
                                    <td>
                                        <span className="transaction-id">#TR{transaction.id.toString().padStart(6, '0')}</span>
                                    </td>
                                    <td>
                                        <div className="guest-info">
                                            <img src={`https://i.pravatar.cc/32?img=${transaction.id}`} alt={transaction.guest} />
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
                                    <td>
                                        <span className="amount">{formatCurrency(transaction.amount)}</span>
                                    </td>
                                    <td>
                                        <span className={`method-badge ${transaction.method}`}>
                                            <i className={`fas ${getMethodIcon(transaction.method)}`}></i>
                                            {transaction.method.charAt(0).toUpperCase() + transaction.method.slice(1)}
                                        </span>
                                    </td>
                                    <td>
                                        {getStatusBadge(transaction.status)}
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            <button className="action-btn" title="View Receipt">
                                                <i className="fas fa-receipt"></i>
                                            </button>
                                            <button className="action-btn" title="Download">
                                                <i className="fas fa-download"></i>
                                            </button>
                                            <button className="action-btn" title="More">
                                                <i className="fas fa-ellipsis-v"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="pagination">
                    <button className="page-btn">
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    <button className="page-btn active">1</button>
                    <button className="page-btn">2</button>
                    <button className="page-btn">3</button>
                    <button className="page-btn">4</button>
                    <button className="page-btn">5</button>
                    <button className="page-btn">
                        <i className="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Income;