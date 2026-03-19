import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [waffleView, setWaffleView] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [showLogo, setShowLogo] = useState(true);

    // Real-time clock update
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Logo animation timeout
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowLogo(false);
        }, 4000);
        return () => clearTimeout(timer);
    }, []);

    const rooms = [
        { id: 1, number: '101', type: 'AC', status: 'available', price: 2500, floor: 'Ground' },
        { id: 2, number: '102', type: 'Non-AC', status: 'occupied', price: 1500, floor: 'Ground' },
        { id: 3, number: '103', type: 'AC', status: 'maintenance', price: 2500, floor: 'Ground' },
        { id: 4, number: '104', type: 'AC', status: 'available', price: 2800, floor: 'First' },
        { id: 5, number: '105', type: 'Non-AC', status: 'booked', price: 1600, floor: 'First' },
        { id: 6, number: '106', type: 'AC', status: 'available', price: 3000, floor: 'Second' },
        { id: 7, number: '107', type: 'Deluxe', status: 'available', price: 4000, floor: 'Second' },
        { id: 8, number: '108', type: 'Non-AC', status: 'occupied', price: 1800, floor: 'Third' },
        { id: 9, number: '201', type: 'Deluxe', status: 'booked', price: 4500, floor: 'First' },
        { id: 10, number: '202', type: 'AC', status: 'available', price: 3000, floor: 'First' },
    ];

    const recentBookings = [
        {
            srno: 1,
            date: '2024-01-15',
            bookingId: 'BKG001',
            page: 'Online',
            roomNo: '101',
            payment: 'Online',
            balance: 0,
            inTime: '14:00',
            outTime: '11:00',
            home: 'Mumbai',
            food: 'Breakfast',
            totalAmt: 2500,
            mobile: '9876543210',
            status: 'Confirmed',
            orderStatus: 'Completed'
        },
        {
            srno: 2,
            date: '2024-01-15',
            bookingId: 'BKG002',
            page: 'Offline',
            roomNo: '102',
            payment: 'Cash',
            balance: 500,
            inTime: '12:00',
            outTime: '10:00',
            home: 'Delhi',
            food: 'Dinner',
            totalAmt: 1800,
            mobile: '9876543211',
            status: 'Pending',
            orderStatus: 'Processing'
        },
        {
            srno: 3,
            date: '2024-01-14',
            bookingId: 'BKG003',
            page: 'Online',
            roomNo: '201',
            payment: 'Card',
            balance: 0,
            inTime: '15:00',
            outTime: '12:00',
            home: 'Pune',
            food: 'All Meals',
            totalAmt: 5200,
            mobile: '9876543212',
            status: 'Completed',
            orderStatus: 'Delivered'
        },
        {
            srno: 4,
            date: '2024-01-14',
            bookingId: 'BKG004',
            page: 'Online',
            roomNo: '107',
            payment: 'Online',
            balance: 0,
            inTime: '13:00',
            outTime: '11:00',
            home: 'Bangalore',
            food: 'Breakfast',
            totalAmt: 4000,
            mobile: '9876543213',
            status: 'Confirmed',
            orderStatus: 'Completed'
        },
    ];

    const stats = {
        totalRooms: 24,
        totalAvailable: 8,
        renPending: 3,
        todayBooking: 12,
        canceling: 2,
        checkIn: 8,
        checkout: 6,
        bookingIn: 15,
        bookingOut: 10,
        bookingIncome: 45000
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'available': return '#10b981';
            case 'occupied': return '#ef4444';
            case 'booked': return '#f59e0b';
            case 'maintenance': return '#6b7280';
            default: return '#3b82f6';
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

    const isFestivalSeason = () => {
        const month = new Date().getMonth();
        return month === 10 || month === 11;
    };

    return (
        <div className="dashboard-content">
            {/* Animated Logo */}
            {showLogo && (
                <div className="logo-animation-overlay">
                    <div className="logo-animation-container">
                        <div className="logo-text">
                            <span className="logo-naushad">NAUSHAD</span>
                            <span className="logo-ampersand">&</span>
                            <span className="logo-pranav">PRANAV</span>
                        </div>
                        <div className="logo-subtitle">Hotel Management System</div>
                        <div className="logo-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            )}

            {/* Festival Animation */}
            {isFestivalSeason() && (
                <div className="festival-animation">
                    <div className="diwali-lights"></div>
                    <div className="fireworks"></div>
                </div>
            )}

            {/* Premium Header */}
            <header className="premium-header">
                <div className="header-gradient"></div>
                <div className="header-content">
                    <div className="header-left">
                        <div className="brand-badge">
                            <span className="brand-naushad">Naushad</span>
                            <span className="brand-pranav">Pranav</span>
                        </div>
                        <h1 className="welcome-title">
                            Welcome back, <span className="highlight">Pranav</span>
                            {isFestivalSeason() && (
                                <span className="festival-badge">✨ Diwali Special</span>
                            )}
                        </h1>
                        <p className="welcome-subtitle">
                            {currentTime.getHours() < 12 ? '🌅 Good Morning' : 
                             currentTime.getHours() < 17 ? '☀️ Good Afternoon' : '🌙 Good Evening'}
                            , ready to manage your hotel empire?
                        </p>
                    </div>
                    <div className="header-right">
                        <div className="premium-datetime">
                            <div className="date-chip">
                                <i className="fas fa-calendar-alt"></i>
                                {currentTime.toLocaleDateString('en-IN', {
                                    weekday: 'short',
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric'
                                })}
                            </div>
                            <div className="time-chip">
                                <i className="fas fa-clock"></i>
                                {currentTime.toLocaleTimeString('en-IN')}
                            </div>
                        </div>
                        <div className="header-actions">
                            <div className="notification-badge" onClick={() => setShowCalendar(true)}>
                                <i className="fas fa-bell"></i>
                                <span className="badge">3</span>
                            </div>
                            <button className="quick-book-btn" onClick={() => navigate('/customer-booking')}>
                                <i className="fas fa-calendar-check"></i>
                                <span>Quick Book</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Stats Grid - Row 1 */}
            <div className="stats-grid premium-stats">
                <div className="stat-card premium-card" onClick={() => navigate('/rooms')}>
                    <div className="stat-icon-wrapper blue-glow">
                        <i className="fas fa-building"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">TOTAL ROOMS</span>
                        <div className="stat-value">{stats.totalRooms}</div>
                        <span className="stat-footer">
                            <i className="fas fa-door-open"></i> Full Capacity
                        </span>
                    </div>
                </div>

                <div className="stat-card premium-card" onClick={() => navigate('/available-rooms')}>
                    <div className="stat-icon-wrapper green-glow">
                        <i className="fas fa-check-circle"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">AVAILABLE</span>
                        <div className="stat-value">{stats.totalAvailable}</div>
                        <span className="stat-footer">
                            <i className="fas fa-check"></i> Ready to Book
                        </span>
                    </div>
                </div>

                <div className="stat-card premium-card" onClick={() => navigate('/ren-pending')}>
                    <div className="stat-icon-wrapper orange-glow">
                        <i className="fas fa-clock"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">REN - PENDING</span>
                        <div className="stat-value">{stats.renPending}</div>
                        <span className="stat-footer warning">
                            <i className="fas fa-exclamation-triangle"></i> Action Required
                        </span>
                    </div>
                </div>
            </div>

            {/* Stats Grid - Row 2 */}
            <div className="stats-grid premium-stats">
                <div className="stat-card premium-card" onClick={() => navigate('/today-bookings')}>
                    <div className="stat-icon-wrapper purple-glow">
                        <i className="fas fa-calendar-check"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">TODAY'S BOOKING</span>
                        <div className="stat-value">{stats.todayBooking}</div>
                        <span className="stat-footer positive">
                            <i className="fas fa-arrow-up"></i> +5 New
                        </span>
                    </div>
                </div>

                <div className="stat-card premium-card" onClick={() => navigate('/canceling')}>
                    <div className="stat-icon-wrapper red-glow">
                        <i className="fas fa-times-circle"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">CANCELLING</span>
                        <div className="stat-value">{stats.canceling}</div>
                        <span className="stat-footer critical">
                            <i className="fas fa-exclamation-triangle"></i> Urgent
                        </span>
                    </div>
                </div>

                <div className="stat-card premium-card" onClick={() => navigate('/checkin')}>
                    <div className="stat-icon-wrapper teal-glow">
                        <i className="fas fa-sign-in-alt"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">CHECK - IN</span>
                        <div className="stat-value">{stats.checkIn}</div>
                        <span className="stat-footer">
                            <i className="fas fa-clock"></i> Today
                        </span>
                    </div>
                </div>

                <div className="stat-card premium-card" onClick={() => navigate('/checkout')}>
                    <div className="stat-icon-wrapper pink-glow">
                        <i className="fas fa-sign-out-alt"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">CHECK - OUT</span>
                        <div className="stat-value">{stats.checkout}</div>
                        <span className="stat-footer">
                            <i className="fas fa-clock"></i> Today
                        </span>
                    </div>
                </div>
            </div>

            {/* Stats Grid - Row 3 */}
            <div className="stats-grid premium-stats">
                <div className="stat-card premium-card" onClick={() => navigate('/booking-in')}>
                    <div className="stat-icon-wrapper indigo-glow">
                        <i className="fas fa-arrow-right-to-bracket"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">BOOKING IN</span>
                        <div className="stat-value">{stats.bookingIn}</div>
                        <span className="stat-footer">
                            <i className="fas fa-calendar"></i> Upcoming
                        </span>
                    </div>
                </div>

                <div className="stat-card premium-card" onClick={() => navigate('/booking-out')}>
                    <div className="stat-icon-wrapper cyan-glow">
                        <i className="fas fa-arrow-right-from-bracket"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">BOOKING OUT</span>
                        <div className="stat-value">{stats.bookingOut}</div>
                        <span className="stat-footer">
                            <i className="fas fa-calendar"></i> Departing
                        </span>
                    </div>
                </div>

                <div className="stat-card premium-card" onClick={() => navigate('/income')}>
                    <div className="stat-icon-wrapper gold-glow">
                        <i className="fas fa-indian-rupee-sign"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">BOOKING INCOME</span>
                        <div className="stat-value">₹{stats.bookingIncome.toLocaleString()}</div>
                        <span className="stat-footer positive">
                            <i className="fas fa-arrow-up"></i> +12% Growth
                        </span>
                    </div>
                </div>
            </div>

            {/* Today's Summary Bar */}
            <div className="summary-bar">
                <div className="summary-item">
                    <span className="summary-label">Check-in Today</span>
                    <span className="summary-value">{stats.checkIn}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Check-out Today</span>
                    <span className="summary-value">{stats.checkout}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Pending</span>
                    <span className="summary-value warning">{stats.renPending}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Cancelling</span>
                    <span className="summary-value critical">{stats.canceling}</span>
                </div>
            </div>

            {/* Room Overview Section */}
            <div className="section-container">
                <div className="section-header">
                    <div className="section-title">
                        <i className="fas fa-building"></i>
                        <h2>Room Overview</h2>
                    </div>
                    <div className="section-actions">
                        <div className="category-filters">
                            <button 
                                className={`filter-chip ${selectedCategory === 'all' ? 'active' : ''}`}
                                onClick={() => setSelectedCategory('all')}
                            >
                                All
                            </button>
                            <button 
                                className={`filter-chip ${selectedCategory === 'AC' ? 'active' : ''}`}
                                onClick={() => setSelectedCategory('AC')}
                            >
                                AC
                            </button>
                            <button 
                                className={`filter-chip ${selectedCategory === 'Non-AC' ? 'active' : ''}`}
                                onClick={() => setSelectedCategory('Non-AC')}
                            >
                                Non-AC
                            </button>
                            <button 
                                className={`filter-chip ${selectedCategory === 'Deluxe' ? 'active' : ''}`}
                                onClick={() => setSelectedCategory('Deluxe')}
                            >
                                Deluxe
                            </button>
                        </div>
                        <button className="view-toggle" onClick={() => setWaffleView(!waffleView)}>
                            <i className={`fas fa-${waffleView ? 'list' : 'th'}`}></i>
                            {waffleView ? 'List View' : 'Grid View'}
                        </button>
                    </div>
                </div>

                {waffleView ? (
                    <div className="waffle-container">
                        {rooms.filter(room => selectedCategory === 'all' || room.type === selectedCategory).map(room => (
                            <div
                                key={room.id}
                                className="waffle-tile"
                                style={{ backgroundColor: getStatusColor(room.status) }}
                                onClick={() => navigate(`/room-details/${room.id}`)}
                            >
                                <span className="tile-number">{room.number}</span>
                                <span className="tile-type">{room.type}</span>
                                <i className={`fas ${getStatusIcon(room.status)}`}></i>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rooms-grid">
                        {rooms.filter(room => selectedCategory === 'all' || room.type === selectedCategory).map(room => (
                            <div key={room.id} className="room-card-modern" style={{ borderLeftColor: getStatusColor(room.status) }}>
                                <div className="room-card-header">
                                    <h3>Room {room.number}</h3>
                                    <span className="room-type-tag">{room.type}</span>
                                </div>
                                <div className="room-card-body">
                                    <div className="room-price">
                                        <i className="fas fa-rupee-sign"></i>
                                        <span>{room.price}/night</span>
                                    </div>
                                    <div className="room-floor">
                                        <i className="fas fa-layer-group"></i>
                                        <span>{room.floor} Floor</span>
                                    </div>
                                </div>
                                <div className="room-card-footer">
                                    <span className={`status-badge ${room.status}`}>
                                        <i className={`fas ${getStatusIcon(room.status)}`}></i>
                                        {room.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Recent Bookings Section */}
            <div className="section-container">
                <div className="section-header">
                    <div className="section-title">
                        <i className="fas fa-history"></i>
                        <h2>Recent Bookings</h2>
                    </div>
                    <button className="view-all-btn" onClick={() => navigate('/all-bookings')}>
                        View All
                        <i className="fas fa-arrow-right"></i>
                    </button>
                </div>

                {/* Mobile Booking Cards */}
                <div className="mobile-booking-cards">
                    {recentBookings.slice(0, 3).map(booking => (
                        <div key={booking.srno} className="booking-card" onClick={() => navigate(`/booking/${booking.bookingId}`)}>
                            <div className="booking-card-header">
                                <div className="booking-room">Room {booking.roomNo}</div>
                                <div className={`booking-status ${booking.status.toLowerCase()}`}>
                                    {booking.status}
                                </div>
                            </div>
                            <div className="booking-card-body">
                                <div className="booking-info">
                                    <i className="fas fa-user"></i>
                                    <span>{booking.mobile}</span>
                                </div>
                                <div className="booking-info">
                                    <i className="fas fa-clock"></i>
                                    <span>{booking.inTime}</span>
                                </div>
                                <div className="booking-info">
                                    <i className="fas fa-indian-rupee-sign"></i>
                                    <span>₹{booking.totalAmt}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Desktop Table */}
                <div className="table-wrapper">
                    <table className="premium-table">
                        <thead>
                            <tr>
                                <th>SR No</th>
                                <th>Date</th>
                                <th>Booking ID</th>
                                <th>Page</th>
                                <th>Room</th>
                                <th>Payment</th>
                                <th>Balance</th>
                                <th>In Time</th>
                                <th>Out Time</th>
                                <th>Home</th>
                                <th>Food</th>
                                <th>Amount</th>
                                <th>Mobile</th>
                                <th>Status</th>
                                <th>Order</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentBookings.map(booking => (
                                <tr key={booking.srno}>
                                    <td>{booking.srno}</td>
                                    <td>{booking.date}</td>
                                    <td className="booking-id">{booking.bookingId}</td>
                                    <td>{booking.page}</td>
                                    <td><span className="room-badge">{booking.roomNo}</span></td>
                                    <td>
                                        <span className={`payment-chip ${booking.payment.toLowerCase()}`}>
                                            {booking.payment}
                                        </span>
                                    </td>
                                    <td>₹{booking.balance}</td>
                                    <td>{booking.inTime}</td>
                                    <td>{booking.outTime}</td>
                                    <td>{booking.home}</td>
                                    <td>{booking.food}</td>
                                    <td className="amount">₹{booking.totalAmt}</td>
                                    <td>{booking.mobile}</td>
                                    <td>
                                        <span className={`status-chip ${booking.status.toLowerCase()}`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`order-chip ${booking.orderStatus.toLowerCase()}`}>
                                            {booking.orderStatus}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            <button className="action-icon" onClick={() => navigate(`/edit-booking/${booking.bookingId}`)}>
                                                <i className="fas fa-edit"></i>
                                            </button>
                                            <button className="action-icon" onClick={() => navigate(`/view-booking/${booking.bookingId}`)}>
                                                <i className="fas fa-eye"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Calendar Modal */}
            {showCalendar && (
                <div className="modal-overlay" onClick={() => setShowCalendar(false)}>
                    <div className="calendar-modal-premium" onClick={e => e.stopPropagation()}>
                        <div className="modal-header-premium">
                            <h3>
                                <i className="fas fa-calendar-alt"></i>
                                Analytics Calendar
                            </h3>
                            <button className="close-btn-premium" onClick={() => setShowCalendar(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="calendar-actions">
                                <button className="action-btn-premium" onClick={() => navigate('/customer-booking')}>
                                    <i className="fas fa-plus-circle"></i>
                                    Create Booking
                                </button>
                                <button className="action-btn-premium" onClick={() => navigate('/find-booking')}>
                                    <i className="fas fa-search"></i>
                                    Find by Date
                                </button>
                            </div>
                            <div className="filter-chips">
                                <span className="chip">Sort by Complete</span>
                                <span className="chip">Stay Future</span>
                                <span className="chip">Today's Menu</span>
                            </div>
                            <div className="mini-calendar-premium">
                                <div className="calendar-days">
                                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                                        <div key={day} className="day-header">{day}</div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;