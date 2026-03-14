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
            amount: 7500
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
            amount: 2500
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
            amount: 12500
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
            amount: 5600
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
            amount: 4200
        },
    ]);

    // Available rooms data
    const [availableRooms, setAvailableRooms] = useState([
        { id: 1, number: '101', type: 'AC', price: 2500, capacity: 2, amenities: ['WiFi', 'TV', 'Breakfast'] },
        { id: 2, number: '102', type: 'Non-AC', price: 1500, capacity: 2, amenities: ['WiFi', 'TV'] },
        { id: 3, number: '103', type: 'AC', price: 2800, capacity: 3, amenities: ['WiFi', 'TV', 'Breakfast', 'Mini Bar'] },
        { id: 4, number: '104', type: 'Deluxe AC', price: 4000, capacity: 4, amenities: ['WiFi', 'TV', 'Breakfast', 'Mini Bar', 'Jacuzzi'] },
        { id: 5, number: '201', type: 'AC', price: 2600, capacity: 2, amenities: ['WiFi', 'TV', 'Breakfast'] },
        { id: 6, number: '202', type: 'Non-AC', price: 1600, capacity: 2, amenities: ['WiFi', 'TV'] },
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
        // Add booking logic here
        setShowBookingForm(false);
        // Reset form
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

    return (
        <div className="customer-booking-container">
            {/* Header */}
            <div className="booking-header">
                <div className="header-left">
                    <h1>
                        <i className="fas fa-users"></i>
                        Customer Booking
                    </h1>
                    <p>Manage customer bookings and reservations</p>
                </div>
                <div className="header-right">
                    <button className="new-booking-btn" onClick={() => setShowBookingForm(true)}>
                        <i className="fas fa-plus"></i>
                        New Booking
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="booking-stats">
                <div className="stat-card">
                    <div className="stat-icon total">
                        <i className="fas fa-users"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Total Bookings</h3>
                        <p className="stat-number">156</p>
                        <span className="stat-trend">+12 this week</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon checked-in">
                        <i className="fas fa-sign-in-alt"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Checked In</h3>
                        <p className="stat-number">45</p>
                        <span className="stat-trend">Currently in hotel</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon pending">
                        <i className="fas fa-clock"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Pending</h3>
                        <p className="stat-number">12</p>
                        <span className="stat-trend">Awaiting confirmation</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon revenue">
                        <i className="fas fa-rupee-sign"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Today's Revenue</h3>
                        <p className="stat-number">₹45,200</p>
                        <span className="stat-trend">From bookings</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="booking-tabs">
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
                    Calendar View
                </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
                {/* New Booking Tab */}
                {activeTab === 'new-booking' && (
                    <div className="new-booking-section">
                        <div className="quick-booking-form">
                            <h3>Quick Booking</h3>
                            <form onSubmit={handleBookingSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Guest Name</label>
                                        <input 
                                            type="text" 
                                            name="name"
                                            value={newBooking.name}
                                            onChange={handleInputChange}
                                            placeholder="Enter guest name" 
                                            required 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input 
                                            type="email" 
                                            name="email"
                                            value={newBooking.email}
                                            onChange={handleInputChange}
                                            placeholder="guest@email.com" 
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Phone</label>
                                        <input 
                                            type="tel" 
                                            name="phone"
                                            value={newBooking.phone}
                                            onChange={handleInputChange}
                                            placeholder="+91 98765 43210" 
                                            required 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Room Type</label>
                                        <select 
                                            name="roomType"
                                            value={newBooking.roomType}
                                            onChange={handleInputChange}
                                            required
                                        >
                                            <option value="">Select Room Type</option>
                                            <option value="AC">AC Room</option>
                                            <option value="Non-AC">Non-AC Room</option>
                                            <option value="Deluxe AC">Deluxe AC Room</option>
                                            <option value="Suite">Suite</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Check-in Date</label>
                                        <input 
                                            type="date" 
                                            name="checkIn"
                                            value={newBooking.checkIn}
                                            onChange={handleInputChange}
                                            required 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Check-out Date</label>
                                        <input 
                                            type="date" 
                                            name="checkOut"
                                            value={newBooking.checkOut}
                                            onChange={handleInputChange}
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Number of Guests</label>
                                        <input 
                                            type="number" 
                                            name="guests"
                                            value={newBooking.guests}
                                            onChange={handleInputChange}
                                            min="1" 
                                            max="6" 
                                            required 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Payment Method</label>
                                        <select 
                                            name="paymentMethod"
                                            value={newBooking.paymentMethod}
                                            onChange={handleInputChange}
                                        >
                                            <option value="online">Online Payment</option>
                                            <option value="cash">Cash</option>
                                            <option value="card">Card</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Special Requests</label>
                                    <textarea 
                                        name="specialRequests"
                                        value={newBooking.specialRequests}
                                        onChange={handleInputChange}
                                        rows="3" 
                                        placeholder="Any special requests..."
                                    ></textarea>
                                </div>
                                <button type="submit" className="submit-booking-btn">
                                    <i className="fas fa-check"></i>
                                    Confirm Booking
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* Available Rooms Tab */}
                {activeTab === 'available-rooms' && (
                    <div className="available-rooms-section">
                        <div className="section-header">
                            <h3>Available Rooms</h3>
                            <div className="room-filters">
                                <button className={`filter-btn ${selectedFilter === 'all' ? 'active' : ''}`} onClick={() => setSelectedFilter('all')}>All</button>
                                <button className={`filter-btn ${selectedFilter === 'AC' ? 'active' : ''}`} onClick={() => setSelectedFilter('AC')}>AC</button>
                                <button className={`filter-btn ${selectedFilter === 'Non-AC' ? 'active' : ''}`} onClick={() => setSelectedFilter('Non-AC')}>Non-AC</button>
                                <button className={`filter-btn ${selectedFilter === 'Deluxe AC' ? 'active' : ''}`} onClick={() => setSelectedFilter('Deluxe AC')}>Deluxe</button>
                            </div>
                        </div>
                        <div className="rooms-grid">
                            {availableRooms
                                .filter(room => selectedFilter === 'all' || room.type === selectedFilter)
                                .map(room => (
                                    <div key={room.id} className="room-card">
                                        <div className="room-image">
                                            <i className="fas fa-bed"></i>
                                            <span className="room-number">Room {room.number}</span>
                                        </div>
                                        <div className="room-details">
                                            <h4>{room.type} Room</h4>
                                            <p className="room-price">
                                                <i className="fas fa-rupee-sign"></i>
                                                {room.price} <span>/ night</span>
                                            </p>
                                            <p className="room-capacity">
                                                <i className="fas fa-user"></i>
                                                Up to {room.capacity} guests
                                            </p>
                                            <div className="room-amenities">
                                                {room.amenities.map((amenity, index) => (
                                                    <span key={index} className="amenity-tag">
                                                        <i className="fas fa-check-circle"></i>
                                                        {amenity}
                                                    </span>
                                                ))}
                                            </div>
                                            <button className="book-now-btn" onClick={() => setShowBookingForm(true)}>
                                                Book Now
                                                <i className="fas fa-arrow-right"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                )}

                {/* Customer List Tab */}
                {activeTab === 'customer-list' && (
                    <div className="customer-list-section">
                        <div className="list-header">
                            <div className="search-box">
                                <i className="fas fa-search"></i>
                                <input 
                                    type="text" 
                                    placeholder="Search customers..." 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="list-actions">
                                <button className="export-btn">
                                    <i className="fas fa-download"></i>
                                    Export
                                </button>
                                <button className="filter-list-btn">
                                    <i className="fas fa-filter"></i>
                                    Filter
                                </button>
                            </div>
                        </div>
                        <div className="customers-table-wrapper">
                            <table className="customers-table">
                                <thead>
                                    <tr>
                                        <th>Customer</th>
                                        <th>Contact</th>
                                        <th>Room</th>
                                        <th>Check In</th>
                                        <th>Check Out</th>
                                        <th>Status</th>
                                        <th>Payment</th>
                                        <th>Amount</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredCustomers.map(customer => (
                                        <tr key={customer.id}>
                                            <td>
                                                <div className="customer-info">
                                                    <img src={`https://i.pravatar.cc/40?img=${customer.id}`} alt={customer.name} />
                                                    <div>
                                                        <h4>{customer.name}</h4>
                                                        <span>{customer.email}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{customer.phone}</td>
                                            <td><span className="room-badge">{customer.room}</span></td>
                                            <td>{customer.checkIn}</td>
                                            <td>{customer.checkOut}</td>
                                            <td>{getStatusBadge(customer.status)}</td>
                                            <td>{getPaymentBadge(customer.payment)}</td>
                                            <td><strong>₹{customer.amount}</strong></td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button className="action-btn view" title="View Details">
                                                        <i className="fas fa-eye"></i>
                                                    </button>
                                                    <button className="action-btn edit" title="Edit">
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    <button className="action-btn more" title="More">
                                                        <i className="fas fa-ellipsis-v"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Calendar Tab */}
                {activeTab === 'calendar' && (
                    <div className="calendar-section">
                        <div className="calendar-header">
                            <h3>March 2024</h3>
                            <div className="calendar-nav">
                                <button className="nav-btn"><i className="fas fa-chevron-left"></i></button>
                                <button className="nav-btn">Today</button>
                                <button className="nav-btn"><i className="fas fa-chevron-right"></i></button>
                            </div>
                        </div>
                        <div className="calendar-grid">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day} className="calendar-weekday">{day}</div>
                            ))}
                            {[...Array(35)].map((_, i) => (
                                <div key={i} className={`calendar-day ${i >= 4 && i <= 34 ? 'current-month' : ''}`}>
                                    <span className="day-number">{i - 3}</span>
                                    {i === 15 && (
                                        <div className="booking-indicator">
                                            <span className="booking-dot"></span>
                                            <span className="booking-count">3</span>
                                        </div>
                                    )}
                                    {i === 18 && (
                                        <div className="booking-indicator">
                                            <span className="booking-dot"></span>
                                            <span className="booking-count">5</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Booking Form Modal */}
            {showBookingForm && (
                <div className="modal-overlay" onClick={() => setShowBookingForm(false)}>
                    <div className="booking-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                <i className="fas fa-calendar-plus"></i>
                                New Customer Booking
                            </h3>
                            <button className="close-btn" onClick={() => setShowBookingForm(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                        <form onSubmit={handleBookingSubmit} className="modal-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Full Name *</label>
                                    <input type="text" name="name" required placeholder="Enter customer name" />
                                </div>
                                <div className="form-group">
                                    <label>Email *</label>
                                    <input type="email" name="email" required placeholder="customer@email.com" />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Phone Number *</label>
                                    <input type="tel" name="phone" required placeholder="+91 98765 43210" />
                                </div>
                                <div className="form-group">
                                    <label>ID Proof Type</label>
                                    <select>
                                        <option>Aadhar Card</option>
                                        <option>Passport</option>
                                        <option>Driving License</option>
                                        <option>Voter ID</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Check-in Date *</label>
                                    <input type="date" name="checkIn" required />
                                </div>
                                <div className="form-group">
                                    <label>Check-out Date *</label>
                                    <input type="date" name="checkOut" required />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Room Type *</label>
                                    <select name="roomType" required>
                                        <option value="">Select Room Type</option>
                                        <option value="AC">AC Room (₹2500/night)</option>
                                        <option value="Non-AC">Non-AC Room (₹1500/night)</option>
                                        <option value="Deluxe AC">Deluxe AC Room (₹4000/night)</option>
                                        <option value="Suite">Suite (₹6000/night)</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Number of Guests *</label>
                                    <input type="number" min="1" max="6" defaultValue="1" required />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Payment Method</label>
                                    <select name="paymentMethod">
                                        <option value="online">Online Payment</option>
                                        <option value="cash">Cash</option>
                                        <option value="card">Card</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Advance Payment</label>
                                    <input type="number" placeholder="Amount" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Special Requests</label>
                                <textarea rows="3" placeholder="Any special requests or requirements..."></textarea>
                            </div>
                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={() => setShowBookingForm(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="submit-btn">
                                    <i className="fas fa-check"></i>
                                    Create Booking
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomerBooking;