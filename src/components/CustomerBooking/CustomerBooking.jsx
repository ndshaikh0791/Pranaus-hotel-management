import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './CustomerBooking.css';

const CustomerBooking = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('new-booking');
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [hoveredRoom, setHoveredRoom] = useState(null);

    // Sample customer data
    const [customers, setCustomers] = useState([
        { 
            id: 1, 
            name: 'Rahul Sharma', 
            email: 'rahul@email.com', 
            phone: '+91 98765 43210',
            room: '204',
            checkIn: '2024-03-15',
            checkOut: '2024-03-18',
            status: 'checked-in',
            payment: 'online',
            amount: 7500,
            avatar: 'https://i.pravatar.cc/100?img=1'
        },
        { 
            id: 2, 
            name: 'Priya Patel', 
            email: 'priya@email.com', 
            phone: '+91 98765 43211',
            room: '105',
            checkIn: '2024-03-16',
            checkOut: '2024-03-17',
            status: 'pending',
            payment: 'cash',
            amount: 2500,
            avatar: 'https://i.pravatar.cc/100?img=2'
        },
        { 
            id: 3, 
            name: 'Amit Kumar', 
            email: 'amit@email.com', 
            phone: '+91 98765 43212',
            room: '301',
            checkIn: '2024-03-15',
            checkOut: '2024-03-20',
            status: 'checked-in',
            payment: 'card',
            amount: 12500,
            avatar: 'https://i.pravatar.cc/100?img=3'
        },
        { 
            id: 4, 
            name: 'Sneha Reddy', 
            email: 'sneha@email.com', 
            phone: '+91 98765 43213',
            room: '405',
            checkIn: '2024-03-17',
            checkOut: '2024-03-19',
            status: 'confirmed',
            payment: 'online',
            amount: 5600,
            avatar: 'https://i.pravatar.cc/100?img=4'
        },
        { 
            id: 5, 
            name: 'Vikram Singh', 
            email: 'vikram@email.com', 
            phone: '+91 98765 43214',
            room: '502',
            checkIn: '2024-03-14',
            checkOut: '2024-03-16',
            status: 'checked-out',
            payment: 'cash',
            amount: 4200,
            avatar: 'https://i.pravatar.cc/100?img=5'
        },
    ]);

    // Available rooms data with more details
    const [availableRooms, setAvailableRooms] = useState([
        { id: 1, number: '101', type: 'AC', price: 2500, capacity: 2, amenities: ['WiFi', 'TV', 'Breakfast'], floor: 'Ground', view: 'Garden', discount: 0 },
        { id: 2, number: '102', type: 'Non-AC', price: 1500, capacity: 2, amenities: ['WiFi', 'TV'], floor: 'Ground', view: 'City', discount: 10 },
        { id: 3, number: '103', type: 'AC', price: 2800, capacity: 3, amenities: ['WiFi', 'TV', 'Breakfast', 'Mini Bar'], floor: 'First', view: 'Pool', discount: 0 },
        { id: 4, number: '104', type: 'Deluxe AC', price: 4000, capacity: 4, amenities: ['WiFi', 'TV', 'Breakfast', 'Mini Bar', 'Jacuzzi'], floor: 'Second', view: 'Ocean', discount: 15 },
        { id: 5, number: '201', type: 'AC', price: 2600, capacity: 2, amenities: ['WiFi', 'TV', 'Breakfast'], floor: 'First', view: 'Garden', discount: 5 },
        { id: 6, number: '202', type: 'Non-AC', price: 1600, capacity: 2, amenities: ['WiFi', 'TV'], floor: 'First', view: 'City', discount: 0 },
    ]);

    // New booking form state
    const [newBooking, setNewBooking] = useState({
        name: '',
        email: '',
        phone: '',
        roomType: '',
        roomNumber: '',
        checkIn: '',
        checkOut: '',
        guests: 1,
        paymentMethod: 'online',
        specialRequests: ''
    });

    const getStatusBadge = (status) => {
        switch(status) {
            case 'checked-in':
                return <span className="status-badge checked-in"><i className="fas fa-check-circle"></i> Checked In</span>;
            case 'checked-out':
                return <span className="status-badge checked-out"><i className="fas fa-check-circle"></i> Checked Out</span>;
            case 'confirmed':
                return <span className="status-badge confirmed"><i className="fas fa-check-circle"></i> Confirmed</span>;
            case 'pending':
                return <span className="status-badge pending"><i className="fas fa-clock"></i> Pending</span>;
            default:
                return <span className="status-badge">{status}</span>;
        }
    };

    const getPaymentBadge = (payment) => {
        switch(payment) {
            case 'online':
                return <span className="payment-badge online"><i className="fas fa-globe"></i> Online</span>;
            case 'cash':
                return <span className="payment-badge cash"><i className="fas fa-money-bill-wave"></i> Cash</span>;
            case 'card':
                return <span className="payment-badge card"><i className="fas fa-credit-card"></i> Card</span>;
            default:
                return <span className="payment-badge">{payment}</span>;
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewBooking({ ...newBooking, [name]: value });
    };

    const handleBookingSubmit = (e) => {
        e.preventDefault();
        console.log('New Booking:', newBooking);
        setShowBookingForm(false);
        setNewBooking({
            name: '', email: '', phone: '', roomType: '', roomNumber: '',
            checkIn: '', checkOut: '', guests: 1, paymentMethod: 'online', specialRequests: ''
        });
    };

    const filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone.includes(searchTerm) ||
        customer.room.includes(searchTerm)
    );

    const stats = {
        total: 156,
        checkedIn: 45,
        pending: 12,
        revenue: 45200
    };

    // Get today's date for min attribute
    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="customer-booking-container">
            {/* Premium Glass Header */}
            <div className="premium-header glass-effect">
                <div className="header-gradient"></div>
                <div className="header-content">
                    <div className="header-left">
                        <div className="brand-badge">
                            <span className="brand-naushad">Customer</span>
                            <span className="brand-pranav">Booking</span>
                        </div>
                        <h1 className="welcome-title">
                            <i className="fas fa-users"></i>
                            Customer Booking
                        </h1>
                        <p className="welcome-subtitle">
                            <i className="fas fa-calendar-alt"></i>
                            Manage customer bookings & reservations
                        </p>
                    </div>
                    <div className="header-right">
                        <button className="add-btn" onClick={() => setShowBookingForm(true)}>
                            <i className="fas fa-plus-circle"></i>
                            New Booking
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Cards with 3D Effect */}
            <div className="stats-grid">
                <div className="stat-card total" style={{ '--glow-color': '#2563eb' }}>
                    <div className="stat-icon blue-glow">
                        <i className="fas fa-users"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">TOTAL BOOKINGS</span>
                        <div className="stat-value">{stats.total}</div>
                        <span className="stat-footer positive">
                            <i className="fas fa-arrow-up"></i> +12 this week
                        </span>
                    </div>
                </div>

                <div className="stat-card checked-in" style={{ '--glow-color': '#10b981' }}>
                    <div className="stat-icon green-glow">
                        <i className="fas fa-sign-in-alt"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">CHECKED IN</span>
                        <div className="stat-value">{stats.checkedIn}</div>
                        <span className="stat-footer">
                            <i className="fas fa-clock"></i> Currently in hotel
                        </span>
                    </div>
                </div>

                <div className="stat-card pending" style={{ '--glow-color': '#f59e0b' }}>
                    <div className="stat-icon orange-glow">
                        <i className="fas fa-clock"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">PENDING</span>
                        <div className="stat-value">{stats.pending}</div>
                        <span className="stat-footer warning">
                            <i className="fas fa-exclamation-triangle"></i> Awaiting
                        </span>
                    </div>
                </div>

                <div className="stat-card revenue" style={{ '--glow-color': '#8b5cf6' }}>
                    <div className="stat-icon purple-glow">
                        <i className="fas fa-rupee-sign"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">TODAY'S REVENUE</span>
                        <div className="stat-value">₹{stats.revenue.toLocaleString()}</div>
                        <span className="stat-footer">
                            <i className="fas fa-chart-line"></i> From bookings
                        </span>
                    </div>
                </div>
            </div>

            {/* Glass Tabs */}
            <div className="quick-tabs glass-effect">
                <button 
                    className={`tab-btn ${activeTab === 'new-booking' ? 'active' : ''}`}
                    onClick={() => setActiveTab('new-booking')}
                >
                    <i className="fas fa-calendar-plus"></i>
                    New Booking
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'available-rooms' ? 'active' : ''}`}
                    onClick={() => setActiveTab('available-rooms')}
                >
                    <i className="fas fa-bed"></i>
                    Available Rooms
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'customer-list' ? 'active' : ''}`}
                    onClick={() => setActiveTab('customer-list')}
                >
                    <i className="fas fa-list"></i>
                    Customer List
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'calendar' ? 'active' : ''}`}
                    onClick={() => setActiveTab('calendar')}
                >
                    <i className="fas fa-calendar-alt"></i>
                    Calendar
                </button>
            </div>

            {/* Tab Content with Glass Effect */}
            <div className="section-container glass-card">
                {/* New Booking Tab - Compact Form */}
                {activeTab === 'new-booking' && (
                    <div className="compact-form">
                        <div className="form-header">
                            <h3>
                                <i className="fas fa-pen"></i>
                                Quick Booking
                            </h3>
                            <span className="form-badge">Instant Confirmation</span>
                        </div>
                        <form onSubmit={handleBookingSubmit} className="grid-form">
                            <div className="form-row">
                                <div className="form-group floating-label">
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={newBooking.name}
                                        onChange={handleInputChange}
                                        placeholder=" " 
                                        required 
                                    />
                                    <label>Guest Name</label>
                                </div>
                                <div className="form-group floating-label">
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={newBooking.email}
                                        onChange={handleInputChange}
                                        placeholder=" " 
                                        required 
                                    />
                                    <label>Email</label>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group floating-label">
                                    <input 
                                        type="tel" 
                                        name="phone"
                                        value={newBooking.phone}
                                        onChange={handleInputChange}
                                        placeholder=" " 
                                        required 
                                    />
                                    <label>Phone</label>
                                </div>
                                <div className="form-group floating-label">
                                    <select 
                                        name="roomType"
                                        value={newBooking.roomType}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value=""></option>
                                        <option value="AC">AC Room</option>
                                        <option value="Non-AC">Non-AC</option>
                                        <option value="Deluxe AC">Deluxe AC</option>
                                    </select>
                                    <label>Room Type</label>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group floating-label">
                                    <input 
                                        type="date" 
                                        name="checkIn"
                                        value={newBooking.checkIn}
                                        onChange={handleInputChange}
                                        min={today}
                                        required 
                                    />
                                    <label>Check-in</label>
                                </div>
                                <div className="form-group floating-label">
                                    <input 
                                        type="date" 
                                        name="checkOut"
                                        value={newBooking.checkOut}
                                        onChange={handleInputChange}
                                        min={newBooking.checkIn || today}
                                        required 
                                    />
                                    <label>Check-out</label>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group floating-label">
                                    <input 
                                        type="number" 
                                        name="guests"
                                        value={newBooking.guests}
                                        onChange={handleInputChange}
                                        min="1" 
                                        max="6" 
                                    />
                                    <label>Guests</label>
                                </div>
                                <div className="form-group floating-label">
                                    <select 
                                        name="paymentMethod"
                                        value={newBooking.paymentMethod}
                                        onChange={handleInputChange}
                                    >
                                        <option value="online">Online</option>
                                        <option value="cash">Cash</option>
                                        <option value="card">Card</option>
                                    </select>
                                    <label>Payment</label>
                                </div>
                            </div>
                            <button type="submit" className="submit-btn pulse-effect">
                                <i className="fas fa-check"></i>
                                Confirm Booking
                                <span className="btn-shine"></span>
                            </button>
                        </form>
                    </div>
                )}

                {/* Available Rooms Tab with Hover Effects */}
                {activeTab === 'available-rooms' && (
                    <>
                        <div className="section-header">
                            <div className="section-title">
                                <i className="fas fa-bed"></i>
                                <h2>Available Rooms</h2>
                            </div>
                            <div className="filter-group">
                                <button 
                                    className={`filter-chip ${selectedFilter === 'all' ? 'active' : ''}`}
                                    onClick={() => setSelectedFilter('all')}
                                >
                                    All
                                </button>
                                <button 
                                    className={`filter-chip ${selectedFilter === 'AC' ? 'active' : ''}`}
                                    onClick={() => setSelectedFilter('AC')}
                                >
                                    AC
                                </button>
                                <button 
                                    className={`filter-chip ${selectedFilter === 'Non-AC' ? 'active' : ''}`}
                                    onClick={() => setSelectedFilter('Non-AC')}
                                >
                                    Non-AC
                                </button>
                                <button 
                                    className={`filter-chip ${selectedFilter === 'Deluxe AC' ? 'active' : ''}`}
                                    onClick={() => setSelectedFilter('Deluxe AC')}
                                >
                                    Deluxe
                                </button>
                            </div>
                        </div>
                        <div className="rooms-grid">
                            {availableRooms
                                .filter(room => selectedFilter === 'all' || room.type === selectedFilter)
                                .map(room => (
                                    <div 
                                        key={room.id} 
                                        className={`room-card ${hoveredRoom === room.id ? 'hovered' : ''}`}
                                        onMouseEnter={() => setHoveredRoom(room.id)}
                                        onMouseLeave={() => setHoveredRoom(null)}
                                    >
                                        <div className="room-badge">
                                            {room.discount > 0 && (
                                                <span className="discount-badge">{room.discount}% OFF</span>
                                            )}
                                        </div>
                                        <div className="room-header">
                                            <i className="fas fa-bed"></i>
                                            <span className="room-number">{room.number}</span>
                                            <span className="room-floor">{room.floor}</span>
                                        </div>
                                        <div className="room-content">
                                            <h4>{room.type}</h4>
                                            <div className="room-price">
                                                <i className="fas fa-rupee-sign"></i>
                                                <span className={room.discount > 0 ? 'original-price' : ''}>
                                                    ₹{room.price}
                                                </span>
                                                {room.discount > 0 && (
                                                    <span className="discount-price">
                                                        ₹{room.price - (room.price * room.discount / 100)}
                                                    </span>
                                                )}
                                                <small>/night</small>
                                            </div>
                                            <div className="room-capacity">
                                                <i className="fas fa-user"></i>
                                                <span>Up to {room.capacity} guests</span>
                                                <span className="room-view">
                                                    <i className="fas fa-eye"></i> {room.view}
                                                </span>
                                            </div>
                                            <div className="room-amenities">
                                                {room.amenities.slice(0, 3).map((item, idx) => (
                                                    <span key={idx} className="amenity-tag">
                                                        <i className="fas fa-check-circle"></i>
                                                        {item}
                                                    </span>
                                                ))}
                                                {room.amenities.length > 3 && (
                                                    <span className="amenity-tag">+{room.amenities.length - 3}</span>
                                                )}
                                            </div>
                                            <button className="book-btn" onClick={() => setShowBookingForm(true)}>
                                                Book Now
                                                <i className="fas fa-arrow-right"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </>
                )}

                {/* Customer List Tab with Modern Table */}
                {activeTab === 'customer-list' && (
                    <>
                        <div className="section-header">
                            <div className="section-title">
                                <i className="fas fa-list"></i>
                                <h2>Customer List</h2>
                            </div>
                            <div className="search-box">
                                <i className="fas fa-search"></i>
                                <input 
                                    type="text" 
                                    placeholder="Search customers..." 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                {searchTerm && (
                                    <button className="clear-search" onClick={() => setSearchTerm('')}>
                                        <i className="fas fa-times"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="table-responsive">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Customer</th>
                                        <th>Room</th>
                                        <th>Check In/Out</th>
                                        <th>Status</th>
                                        <th>Payment</th>
                                        <th>Amount</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredCustomers.map(customer => (
                                        <tr key={customer.id} className="table-row-hover">
                                            <td>
                                                <div className="customer-cell">
                                                    <img src={customer.avatar} alt={customer.name} />
                                                    <div>
                                                        <div className="customer-name">{customer.name}</div>
                                                        <div className="customer-email">{customer.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="room-badge">{customer.room}</span>
                                            </td>
                                            <td>
                                                <div className="date-cell">
                                                    <span className="date-in">
                                                        <i className="fas fa-calendar-alt"></i> {customer.checkIn}
                                                    </span>
                                                    <span className="date-out">
                                                        <i className="fas fa-calendar-check"></i> {customer.checkOut}
                                                    </span>
                                                </div>
                                            </td>
                                            <td>{getStatusBadge(customer.status)}</td>
                                            <td>{getPaymentBadge(customer.payment)}</td>
                                            <td className="amount">₹{customer.amount}</td>
                                            <td>
                                                <div className="action-group">
                                                    <button className="action-icon view" title="View Details">
                                                        <i className="fas fa-eye"></i>
                                                    </button>
                                                    <button className="action-icon edit" title="Edit">
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Calendar Tab with Interactive Design */}
                {activeTab === 'calendar' && (
                    <>
                        <div className="section-header">
                            <div className="section-title">
                                <i className="fas fa-calendar-alt"></i>
                                <h2>March 2024</h2>
                            </div>
                            <div className="calendar-nav">
                                <button className="nav-btn"><i className="fas fa-chevron-left"></i></button>
                                <button className="nav-btn today-btn">Today</button>
                                <button className="nav-btn"><i className="fas fa-chevron-right"></i></button>
                            </div>
                        </div>
                        <div className="calendar-grid">
                            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                                <div key={day} className="calendar-weekday">{day}</div>
                            ))}
                            {[...Array(35)].map((_, i) => {
                                const dayNum = i - 2;
                                const isToday = dayNum === 15;
                                const hasBooking = dayNum === 15 || dayNum === 18;
                                return (
                                    <div 
                                        key={i} 
                                        className={`calendar-day ${dayNum > 0 && dayNum <= 31 ? 'current-month' : ''} 
                                            ${isToday ? 'today' : ''} ${hasBooking ? 'has-booking' : ''}`}
                                    >
                                        {dayNum > 0 && dayNum <= 31 && (
                                            <>
                                                <span className="day-number">{dayNum}</span>
                                                {hasBooking && (
                                                    <div className="booking-indicator">
                                                        <span className="booking-dot"></span>
                                                        <span className="booking-count">
                                                            {dayNum === 15 ? 3 : 5}
                                                        </span>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
            </div>

            {/* Booking Form Modal - Premium Design */}
            {showBookingForm && (
                <div className="modal-overlay" onClick={() => setShowBookingForm(false)}>
                    <div className="modal-premium modal-sm" onClick={e => e.stopPropagation()}>
                        <div className="modal-header-premium">
                            <h3>
                                <i className="fas fa-calendar-plus"></i>
                                New Booking
                            </h3>
                            <button className="close-btn-premium" onClick={() => setShowBookingForm(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="modal-body">
                            <form onSubmit={handleBookingSubmit} className="modal-form">
                                <div className="form-group floating-label">
                                    <input type="text" placeholder=" " required />
                                    <label>Full Name</label>
                                </div>
                                <div className="form-group floating-label">
                                    <input type="email" placeholder=" " required />
                                    <label>Email</label>
                                </div>
                                <div className="form-group floating-label">
                                    <input type="tel" placeholder=" " required />
                                    <label>Phone</label>
                                </div>
                                <div className="form-row">
                                    <div className="form-group floating-label">
                                        <input type="date" placeholder=" " required />
                                        <label>Check-in</label>
                                    </div>
                                    <div className="form-group floating-label">
                                        <input type="date" placeholder=" " required />
                                        <label>Check-out</label>
                                    </div>
                                </div>
                                <div className="form-group floating-label">
                                    <select required>
                                        <option value=""></option>
                                        <option>AC Room</option>
                                        <option>Non-AC Room</option>
                                        <option>Deluxe AC</option>
                                    </select>
                                    <label>Room Type</label>
                                </div>
                                <div className="form-actions">
                                    <button type="button" className="cancel-btn" onClick={() => setShowBookingForm(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="submit-btn">
                                        <i className="fas fa-check"></i>
                                        Book Now
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomerBooking;