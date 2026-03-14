import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [showBookingForm, setShowBookingForm] = useState(false);

    const handleLogout = () => {
        console.log('Logout clicked');
        navigate('/login');
    };

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    // Navigation functions
    const goToDashboard = () => {
        setActiveTab('dashboard');
        navigate('/dashboard');
    };

    const goToCustomerBooking = () => {
        setActiveTab('customer');
        navigate('/customer-booking');
    };

    const goToIncome = () => {
        setActiveTab('income');
        navigate('/income');
    };

    const goToGuestList = () => {
        setActiveTab('guest');
        navigate('/GuestList');
    };

    const goToGroupBooking = () => {
        setActiveTab('group');
        navigate('/group-booking');
    };

    const goToRoomModification = () => {
        setActiveTab('room');
        navigate('/room-modification');
    };

    const goToFoodModification = () => {
    setActiveTab('food');
    navigate('/food-modification');
};

    const rooms = [
        { id: 1, number: '101', type: 'AC', status: 'available', price: 2500, floor: 'Ground' },
        { id: 2, number: '102', type: 'Non-AC', status: 'occupied', price: 1500, floor: 'Ground' },
        { id: 3, number: '103', type: 'AC', status: 'maintenance', price: 2500, floor: 'Ground' },
        { id: 4, number: '104', type: 'AC', status: 'available', price: 2800, floor: 'First' },
        { id: 5, number: '105', type: 'Non-AC', status: 'booked', price: 1600, floor: 'First' },
        { id: 6, number: '106', type: 'AC', status: 'available', price: 3000, floor: 'Second' },
        { id: 7, number: '107', type: 'Deluxe AC', status: 'available', price: 4000, floor: 'Second' },
        { id: 8, number: '108', type: 'Non-AC', status: 'occupied', price: 1800, floor: 'Third' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'available': return '#2ecc71';
            case 'occupied': return '#e74c3c';
            case 'booked': return '#f39c12';
            case 'maintenance': return '#95a5a6';
            default: return '#3498db';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'available': return 'fa-check-circle';
            case 'occupied': return 'fa-bed';
            case 'booked': return 'fa-clock';
            case 'maintenance': return 'fa-tools';
            default: return 'fa-question-circle';
        }
    };

    return (
        <div className="dashboard-container">
            {/* Sidebar with toggle */}
            <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <div className="logo-area">
                        <i className="fas fa-hotel"></i>
                        <h2 className="sarg-logo">Pranaus</h2>
                    </div>
                    <button className="toggle-btn" onClick={toggleSidebar}>
                        <i className={`fas fa-chevron-${sidebarOpen ? 'left' : 'right'}`}></i>
                    </button>
                </div>

                <nav className="nav-menu">
                    {/* Dashboard Menu - Clickable */}
                    <div
                        className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                        onClick={goToDashboard}
                    >
                        <i className="fas fa-chart-pie nav-icon"></i>
                        <span>DASHBOARD</span>
                    </div>

                    {/* Customer Booking Menu - Clickable - Page Open Hoga */}
                    <div
                        className={`nav-item ${activeTab === 'customer' ? 'active' : ''}`}
                        onClick={goToCustomerBooking}
                    >
                        <i className="fas fa-users nav-icon"></i>
                        <span>CUSTOMER BOOKING</span>
                    </div>

                    {/* Income Menu - Coming Soon */}
                    <div
                        className={`nav-item ${activeTab === 'income' ? 'active' : ''}`}
                        onClick={goToIncome}
                    >
                        <i className="fas fa-rupee-sign nav-icon"></i>
                        <span>INCOME</span>
                    </div>

                    {/* Guest List Menu - Coming Soon */}
                    <div
                        className={`nav-item ${activeTab === 'guest' ? 'active' : ''}`}
                        onClick={goToGuestList}
                    >
                        <i className="fas fa-address-book nav-icon"></i>
                        <span>GUEST LIST</span>
                    </div>

                    {/* Group Booking Menu - Coming Soon */}
                    <div
                        className={`nav-item ${activeTab === 'group' ? 'active' : ''}`}
                        onClick={goToGroupBooking}
                    >
                        <i className="fas fa-user-friends nav-icon"></i>
                        <span>GROUP BOOKING</span>
                    </div>

                    {/* Room Modification Menu - Coming Soon */}
                    <div
                        className={`nav-item ${activeTab === 'room' ? 'active' : ''}`}
                        onClick={goToRoomModification}
                    >
                        <i className="fas fa-bed nav-icon"></i>
                        <span>ROOM MODIFICATION</span>
                    </div>

                    {/* Food Modification Menu - Coming Soon */}
                    <div
                        className={`nav-item ${activeTab === 'food' ? 'active' : ''}`}
                        onClick={goToFoodModification}
                    >
                        <i className="fas fa-utensils nav-icon"></i>
                        <span>FOOD MODIFICATION</span>
                    </div>
                </nav>

                <div className="logout-area">
                    <button className="logout-btn" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt nav-icon"></i>
                        <span>LOG OUT</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className={`main-content ${sidebarOpen ? 'expanded' : 'collapsed'}`}>
                <header className="content-header">
                    <div className="header-left">
                        <h1 className="animate__animated animate__fadeIn">
                            Welcome back, Pranaus!
                            <i className="fas fa-hand-peace hand-icon"></i>
                        </h1>
                        <p>Manage your hotel efficiently with real-time updates</p>
                    </div>
                    <div className="header-right">
                        <div className="notification-badge">
                            <i className="fas fa-bell"></i>
                            <span className="badge">3</span>
                        </div>
                        <div className="date-display">
                            <i className="fas fa-calendar-alt"></i>
                            {new Date().toLocaleDateString('en-IN', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </div>
                    </div>
                </header>

                {/* Stats Cards with Animation */}
                <div className="stats-grid">
                    <div className="stat-card glass-effect">
                        <div className="stat-icon">
                            <i className="fas fa-sign-in-alt"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Today's Check-ins</h3>
                            <p className="stat-number">12</p>
                            <span className="stat-trend positive">
                                <i className="fas fa-arrow-up"></i> +15%
                            </span>
                        </div>
                    </div>

                    <div className="stat-card glass-effect">
                        <div className="stat-icon">
                            <i className="fas fa-door-open"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Available Rooms</h3>
                            <p className="stat-number">8/24</p>
                            <span className="stat-trend">
                                <i className="fas fa-bed"></i> 16 occupied
                            </span>
                        </div>
                    </div>

                    <div className="stat-card glass-effect">
                        <div className="stat-icon">
                            <i className="fas fa-rupee-sign"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Today's Income</h3>
                            <p className="stat-number">₹45,000</p>
                            <span className="stat-trend positive">
                                <i className="fas fa-arrow-up"></i> +8%
                            </span>
                        </div>
                    </div>

                    <div className="stat-card glass-effect">
                        <div className="stat-icon">
                            <i className="fas fa-clock"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Pending Bookings</h3>
                            <p className="stat-number">5</p>
                            <span className="stat-trend warning">
                                <i className="fas fa-exclamation-triangle"></i> 2 urgent
                            </span>
                        </div>
                    </div>
                </div>

                {/* Booking Type Cards */}
                <div className="booking-types">
                    <div className="booking-card online" onClick={() => setShowBookingForm(true)}>
                        <i className="fas fa-globe"></i>
                        <h4>Online Booking</h4>
                        <p>12 new requests</p>
                    </div>
                    <div className="booking-card offline" onClick={() => setShowBookingForm(true)}>
                        <i className="fas fa-user"></i>
                        <h4>Offline Booking</h4>
                        <p>5 walk-in guests</p>
                    </div>
                    <div className="booking-card cash">
                        <i className="fas fa-money-bill-wave"></i>
                        <h4>Cash Payment</h4>
                        <p>₹28,500 today</p>
                    </div>
                    <div className="booking-card online-pay">
                        <i className="fas fa-credit-card"></i>
                        <h4>Online Payment</h4>
                        <p>₹16,500 today</p>
                    </div>
                </div>

                {/* Room Status Grid */}
                <div className="room-status-section">
                    <div className="section-header">
                        <h2>
                            <i className="fas fa-building"></i>
                            Room Status Overview
                        </h2>
                        <div className="room-filters">
                            <button className="filter-btn active">All</button>
                            <button className="filter-btn">AC</button>
                            <button className="filter-btn">Non-AC</button>
                            <button className="filter-btn">Deluxe</button>
                        </div>
                    </div>

                    <div className="room-grid">
                        {rooms.map(room => (
                            <div key={room.id} className="room-card" style={{ borderLeftColor: getStatusColor(room.status) }}>
                                <div className="room-header">
                                    <span className="room-number">Room {room.number}</span>
                                    <span className="room-type">{room.type}</span>
                                </div>
                                <div className="room-body">
                                    <div className="room-price">
                                        <i className="fas fa-rupee-sign"></i>
                                        {room.price}/night
                                    </div>
                                    <div className="room-floor">
                                        <i className="fas fa-layer-group"></i>
                                        {room.floor}
                                    </div>
                                </div>
                                <div className="room-footer">
                                    <span className="room-status" style={{ backgroundColor: getStatusColor(room.status) }}>
                                        <i className={`fas ${getStatusIcon(room.status)}`}></i>
                                        {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Booking Form Modal */}
                {showBookingForm && (
                    <div className="modal-overlay" onClick={() => setShowBookingForm(false)}>
                        <div className="booking-form-modal" onClick={e => e.stopPropagation()}>
                            <div className="modal-header">
                                <h3>
                                    <i className="fas fa-calendar-plus"></i>
                                    New Booking
                                </h3>
                                <button className="close-btn" onClick={() => setShowBookingForm(false)}>
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>
                            <form className="booking-form">
                                <div className="form-group">
                                    <label>Guest Name</label>
                                    <input type="text" placeholder="Enter guest name" />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Check-in</label>
                                        <input type="date" />
                                    </div>
                                    <div className="form-group">
                                        <label>Check-out</label>
                                        <input type="date" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Room Type</label>
                                        <select>
                                            <option>AC Room</option>
                                            <option>Non-AC Room</option>
                                            <option>Deluxe AC Room</option>
                                            <option>Suite</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Guests</label>
                                        <input type="number" min="1" max="6" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Payment Method</label>
                                    <div className="payment-options">
                                        <label className="payment-option">
                                            <input type="radio" name="payment" /> Cash
                                        </label>
                                        <label className="payment-option">
                                            <input type="radio" name="payment" /> Online
                                        </label>
                                        <label className="payment-option">
                                            <input type="radio" name="payment" /> Card
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Special Requests</label>
                                    <textarea rows="3" placeholder="Any special requests..."></textarea>
                                </div>
                                <button type="submit" className="submit-btn">
                                    <i className="fas fa-check"></i>
                                    Confirm Booking
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* Recent Bookings Table */}
                <div className="recent-activity glass-effect">
                    <div className="section-header">
                        <h2>
                            <i className="fas fa-history"></i>
                            Recent Bookings
                        </h2>
                        <button className="view-all-btn">View All</button>
                    </div>
                    <table className="activity-table">
                        <thead>
                            <tr>
                                <th>Guest Name</th>
                                <th>Room</th>
                                <th>Check-in</th>
                                <th>Payment</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <div className="guest-info">
                                        <img src="https://i.pravatar.cc/32?img=1" alt="guest" />
                                        Rahul Sharma
                                    </div>
                                </td>
                                <td>204 (AC)</td>
                                <td>Today, 2 PM</td>
                                <td><span className="payment-badge online">Online</span></td>
                                <td><span className="status confirmed">Confirmed</span></td>
                                <td>
                                    <button className="action-btn">
                                        <i className="fas fa-edit"></i>
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <div className="guest-info">
                                        <img src="https://i.pravatar.cc/32?img=2" alt="guest" />
                                        Priya Patel
                                    </div>
                                </td>
                                <td>105 (Non-AC)</td>
                                <td>Tomorrow, 11 AM</td>
                                <td><span className="payment-badge cash">Cash</span></td>
                                <td><span className="status pending">Pending</span></td>
                                <td>
                                    <button className="action-btn">
                                        <i className="fas fa-edit"></i>
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <div className="guest-info">
                                        <img src="https://i.pravatar.cc/32?img=3" alt="guest" />
                                        Amit Kumar
                                    </div>
                                </td>
                                <td>301 (Deluxe)</td>
                                <td>Today, 4 PM</td>
                                <td><span className="payment-badge card">Card</span></td>
                                <td><span className="status confirmed">Confirmed</span></td>
                                <td>
                                    <button className="action-btn">
                                        <i className="fas fa-edit"></i>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;