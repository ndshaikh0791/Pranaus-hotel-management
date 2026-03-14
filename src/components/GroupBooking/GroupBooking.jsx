import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './GroupBooking.css';

const GroupBooking = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('active');
    const [showGroupForm, setShowGroupForm] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState(null);
    const [showGroupDetails, setShowGroupDetails] = useState(false);

    // Sample group booking data
    const groupBookings = [
        {
            id: 1,
            groupName: 'Corporate Conference 2024',
            organizer: 'Rajesh Mehta',
            organization: 'Tech Solutions Ltd',
            email: 'rajesh@techsolutions.com',
            phone: '+91 98765 43210',
            groupSize: 25,
            rooms: 15,
            roomTypes: ['AC', 'Deluxe AC'],
            checkIn: '2024-04-15',
            checkOut: '2024-04-18',
            status: 'confirmed',
            payment: 'online',
            totalAmount: 375000,
            advancePaid: 150000,
            specialRequests: 'Conference hall required, Projector, WiFi',
            meals: 'Breakfast & Dinner',
            transport: 'Airport pickup for 5 executives'
        },
        {
            id: 2,
            groupName: 'Wedding Celebration',
            organizer: 'Suresh Patel',
            organization: 'Patel Family',
            email: 'suresh.patel@email.com',
            phone: '+91 98765 43211',
            groupSize: 150,
            rooms: 45,
            roomTypes: ['AC', 'Non-AC', 'Suite'],
            checkIn: '2024-05-20',
            checkOut: '2024-05-22',
            status: 'confirmed',
            payment: 'cash',
            totalAmount: 850000,
            advancePaid: 300000,
            specialRequests: 'Wedding venue, Catering, Decoration',
            meals: 'Lunch & Dinner (Veg & Non-Veg)',
            transport: 'Bus for guests'
        },
        {
            id: 3,
            groupName: 'College Reunion',
            organizer: 'Priya Sharma',
            organization: 'IIT Alumni',
            email: 'priya.sharma@email.com',
            phone: '+91 98765 43212',
            groupSize: 60,
            rooms: 30,
            roomTypes: ['AC'],
            checkIn: '2024-04-25',
            checkOut: '2024-04-27',
            status: 'pending',
            payment: 'online',
            totalAmount: 420000,
            advancePaid: 100000,
            specialRequests: 'Party hall, DJ, Photography',
            meals: 'Dinner with live music',
            transport: 'Not required'
        },
        {
            id: 4,
            groupName: 'Family Get Together',
            organizer: 'Amit Kumar',
            organization: 'Kumar Family',
            email: 'amit.kumar@email.com',
            phone: '+91 98765 43213',
            groupSize: 35,
            rooms: 12,
            roomTypes: ['Non-AC', 'AC'],
            checkIn: '2024-04-10',
            checkOut: '2024-04-13',
            status: 'checked-in',
            payment: 'card',
            totalAmount: 168000,
            advancePaid: 68000,
            specialRequests: 'Kids play area, Swimming pool',
            meals: 'Breakfast included',
            transport: '2 cars parking'
        },
        {
            id: 5,
            groupName: 'Business Seminar',
            organizer: 'Neha Gupta',
            organization: 'Marketing Pros',
            email: 'neha@marketingpros.com',
            phone: '+91 98765 43214',
            groupSize: 40,
            rooms: 20,
            roomTypes: ['AC', 'Deluxe AC'],
            checkIn: '2024-04-05',
            checkOut: '2024-04-07',
            status: 'completed',
            payment: 'online',
            totalAmount: 280000,
            advancePaid: 280000,
            specialRequests: 'Seminar hall, Whiteboard, Tea/Coffee',
            meals: 'Lunch & Tea breaks',
            transport: 'Not required'
        }
    ];

    const getStatusBadge = (status) => {
        switch(status) {
            case 'checked-in':
                return <span className="status-badge checked-in"><i className="fas fa-check-circle"></i> Checked In</span>;
            case 'confirmed':
                return <span className="status-badge confirmed"><i className="fas fa-check-circle"></i> Confirmed</span>;
            case 'pending':
                return <span className="status-badge pending"><i className="fas fa-clock"></i> Pending</span>;
            case 'completed':
                return <span className="status-badge completed"><i className="fas fa-check-double"></i> Completed</span>;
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

    const handleViewGroup = (group) => {
        setSelectedGroup(group);
        setShowGroupDetails(true);
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const stats = {
        total: groupBookings.length,
        active: groupBookings.filter(g => g.status === 'checked-in' || g.status === 'confirmed').length,
        pending: groupBookings.filter(g => g.status === 'pending').length,
        completed: groupBookings.filter(g => g.status === 'completed').length,
        totalGuests: groupBookings.reduce((sum, g) => sum + g.groupSize, 0),
        totalRooms: groupBookings.reduce((sum, g) => sum + g.rooms, 0),
        revenue: groupBookings.reduce((sum, g) => sum + g.totalAmount, 0)
    };

    return (
        <div className="groupbooking-container">
            {/* Header */}
            <div className="groupbooking-header">
                <div className="header-left">
                    <h1>
                        <i className="fas fa-user-friends"></i>
                        Group Booking
                    </h1>
                    <p>Manage bulk bookings, events, and group reservations</p>
                </div>
                <div className="header-right">
                    <button className="new-group-btn" onClick={() => setShowGroupForm(true)}>
                        <i className="fas fa-plus-circle"></i>
                        New Group Booking
                    </button>
                    <button className="export-btn">
                        <i className="fas fa-download"></i>
                        Export
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="group-stats">
                <div className="stat-card total">
                    <div className="stat-icon">
                        <i className="fas fa-calendar-check"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Total Bookings</h3>
                        <p className="stat-number">{stats.total}</p>
                        <span className="stat-trend">This month</span>
                    </div>
                </div>
                <div className="stat-card active">
                    <div className="stat-icon">
                        <i className="fas fa-users"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Active Groups</h3>
                        <p className="stat-number">{stats.active}</p>
                        <span className="stat-trend">Currently in hotel</span>
                    </div>
                </div>
                <div className="stat-card pending">
                    <div className="stat-icon">
                        <i className="fas fa-clock"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Pending</h3>
                        <p className="stat-number">{stats.pending}</p>
                        <span className="stat-trend">Awaiting confirmation</span>
                    </div>
                </div>
                <div className="stat-card completed">
                    <div className="stat-icon">
                        <i className="fas fa-check-double"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Completed</h3>
                        <p className="stat-number">{stats.completed}</p>
                        <span className="stat-trend">This month</span>
                    </div>
                </div>
                <div className="stat-card guests">
                    <div className="stat-icon">
                        <i className="fas fa-user-friends"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Total Guests</h3>
                        <p className="stat-number">{stats.totalGuests}</p>
                        <span className="stat-trend">Across all groups</span>
                    </div>
                </div>
                <div className="stat-card rooms">
                    <div className="stat-icon">
                        <i className="fas fa-bed"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Total Rooms</h3>
                        <p className="stat-number">{stats.totalRooms}</p>
                        <span className="stat-trend">Blocked for groups</span>
                    </div>
                </div>
                <div className="stat-card revenue">
                    <div className="stat-icon">
                        <i className="fas fa-rupee-sign"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Total Revenue</h3>
                        <p className="stat-number">{formatCurrency(stats.revenue)}</p>
                        <span className="stat-trend">From group bookings</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="group-tabs">
                <button 
                    className={`tab-btn ${activeTab === 'active' ? 'active' : ''}`}
                    onClick={() => setActiveTab('active')}
                >
                    <i className="fas fa-users"></i>
                    Active Groups
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'pending' ? 'active' : ''}`}
                    onClick={() => setActiveTab('pending')}
                >
                    <i className="fas fa-clock"></i>
                    Pending
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
                    onClick={() => setActiveTab('upcoming')}
                >
                    <i className="fas fa-calendar-alt"></i>
                    Upcoming
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'completed' ? 'active' : ''}`}
                    onClick={() => setActiveTab('completed')}
                >
                    <i className="fas fa-check-double"></i>
                    Completed
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveTab('all')}
                >
                    <i className="fas fa-list"></i>
                    All Bookings
                </button>
            </div>

            {/* Groups Grid */}
            <div className="groups-grid">
                {groupBookings
                    .filter(group => {
                        if (activeTab === 'all') return true;
                        if (activeTab === 'active') return group.status === 'checked-in' || group.status === 'confirmed';
                        if (activeTab === 'pending') return group.status === 'pending';
                        if (activeTab === 'upcoming') return group.status === 'confirmed' && new Date(group.checkIn) > new Date();
                        if (activeTab === 'completed') return group.status === 'completed';
                        return true;
                    })
                    .map(group => (
                        <div key={group.id} className="group-card">
                            <div className="group-card-header">
                                <div className="group-icon">
                                    <i className="fas fa-users"></i>
                                </div>
                                <div className="group-title">
                                    <h3>{group.groupName}</h3>
                                    <p className="organizer">
                                        <i className="fas fa-user"></i>
                                        {group.organizer} • {group.organization}
                                    </p>
                                </div>
                                <div className="group-status">
                                    {getStatusBadge(group.status)}
                                </div>
                            </div>

                            <div className="group-card-body">
                                <div className="info-row">
                                    <span className="label"><i className="fas fa-calendar-alt"></i> Check In:</span>
                                    <span className="value">{group.checkIn}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label"><i className="fas fa-calendar-check"></i> Check Out:</span>
                                    <span className="value">{group.checkOut}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label"><i className="fas fa-user-friends"></i> Group Size:</span>
                                    <span className="value">{group.groupSize} guests</span>
                                </div>
                                <div className="info-row">
                                    <span className="label"><i className="fas fa-bed"></i> Rooms:</span>
                                    <span className="value">{group.rooms} rooms</span>
                                </div>
                                <div className="info-row">
                                    <span className="label"><i className="fas fa-rupee-sign"></i> Total Amount:</span>
                                    <span className="value amount">{formatCurrency(group.totalAmount)}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label"><i className="fas fa-credit-card"></i> Payment:</span>
                                    <span className="value">{getPaymentBadge(group.payment)}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label"><i className="fas fa-tag"></i> Room Types:</span>
                                    <span className="value">
                                        {group.roomTypes.map((type, index) => (
                                            <span key={index} className="room-type-tag">{type}</span>
                                        ))}
                                    </span>
                                </div>
                            </div>

                            <div className="group-card-footer">
                                <button className="action-btn view" onClick={() => handleViewGroup(group)}>
                                    <i className="fas fa-eye"></i>
                                    View Details
                                </button>
                                <button className="action-btn edit">
                                    <i className="fas fa-edit"></i>
                                </button>
                                <button className="action-btn more">
                                    <i className="fas fa-ellipsis-v"></i>
                                </button>
                            </div>
                        </div>
                    ))}
            </div>

            {/* New Group Booking Modal */}
            {showGroupForm && (
                <div className="modal-overlay" onClick={() => setShowGroupForm(false)}>
                    <div className="group-form-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                <i className="fas fa-plus-circle"></i>
                                New Group Booking
                            </h3>
                            <button className="close-btn" onClick={() => setShowGroupForm(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <form className="group-form">
                            <div className="form-section">
                                <h4>Group Information</h4>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Group Name *</label>
                                        <input type="text" placeholder="e.g., Corporate Conference" />
                                    </div>
                                    <div className="form-group">
                                        <label>Organization/Event</label>
                                        <input type="text" placeholder="Organization name" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Organizer Name *</label>
                                        <input type="text" placeholder="Full name" />
                                    </div>
                                    <div className="form-group">
                                        <label>Organizer Email *</label>
                                        <input type="email" placeholder="email@example.com" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Phone Number *</label>
                                        <input type="tel" placeholder="+91 98765 43210" />
                                    </div>
                                    <div className="form-group">
                                        <label>Alternate Phone</label>
                                        <input type="tel" placeholder="Optional" />
                                    </div>
                                </div>
                            </div>

                            <div className="form-section">
                                <h4>Booking Details</h4>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Check-in Date *</label>
                                        <input type="date" />
                                    </div>
                                    <div className="form-group">
                                        <label>Check-out Date *</label>
                                        <input type="date" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Number of Guests *</label>
                                        <input type="number" min="1" placeholder="Total guests" />
                                    </div>
                                    <div className="form-group">
                                        <label>Number of Rooms *</label>
                                        <input type="number" min="1" placeholder="Rooms required" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Room Types *</label>
                                        <select multiple>
                                            <option value="AC">AC Room</option>
                                            <option value="Non-AC">Non-AC Room</option>
                                            <option value="Deluxe AC">Deluxe AC Room</option>
                                            <option value="Suite">Suite</option>
                                        </select>
                                        <small>Hold Ctrl to select multiple</small>
                                    </div>
                                    <div className="form-group">
                                        <label>Meal Plan</label>
                                        <select>
                                            <option>Room Only</option>
                                            <option>Breakfast Included</option>
                                            <option>Half Board (Breakfast + Dinner)</option>
                                            <option>Full Board (All Meals)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="form-section">
                                <h4>Payment Information</h4>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Total Amount *</label>
                                        <input type="number" placeholder="Total amount" />
                                    </div>
                                    <div className="form-group">
                                        <label>Advance Payment</label>
                                        <input type="number" placeholder="Advance amount" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Payment Method</label>
                                        <select>
                                            <option>Online Transfer</option>
                                            <option>Cash</option>
                                            <option>Card</option>
                                            <option>Cheque</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Payment Status</label>
                                        <select>
                                            <option>Pending</option>
                                            <option>Partial</option>
                                            <option>Completed</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="form-section">
                                <h4>Additional Requirements</h4>
                                <div className="form-group">
                                    <label>Transportation</label>
                                    <input type="text" placeholder="Transport requirements" />
                                </div>
                                <div className="form-group">
                                    <label>Special Requests</label>
                                    <textarea rows="4" placeholder="Any special requests or requirements..."></textarea>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={() => setShowGroupForm(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="submit-btn">
                                    <i className="fas fa-check"></i>
                                    Create Group Booking
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Group Details Modal */}
            {showGroupDetails && selectedGroup && (
                <div className="modal-overlay" onClick={() => setShowGroupDetails(false)}>
                    <div className="group-details-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                <i className="fas fa-info-circle"></i>
                                Group Booking Details
                            </h3>
                            <button className="close-btn" onClick={() => setShowGroupDetails(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="group-details-content">
                            <div className="details-header">
                                <div className="group-main-info">
                                    <h2>{selectedGroup.groupName}</h2>
                                    <p className="organization">{selectedGroup.organization}</p>
                                    <div className="status-row">
                                        {getStatusBadge(selectedGroup.status)}
                                        {getPaymentBadge(selectedGroup.payment)}
                                    </div>
                                </div>
                                <div className="booking-id">
                                    <span>Booking #GRP{selectedGroup.id.toString().padStart(4, '0')}</span>
                                </div>
                            </div>

                            <div className="details-grid">
                                <div className="detail-card">
                                    <h4><i className="fas fa-user"></i> Organizer Details</h4>
                                    <div className="detail-item">
                                        <span className="label">Name:</span>
                                        <span className="value">{selectedGroup.organizer}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Email:</span>
                                        <span className="value">{selectedGroup.email}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Phone:</span>
                                        <span className="value">{selectedGroup.phone}</span>
                                    </div>
                                </div>

                                <div className="detail-card">
                                    <h4><i className="fas fa-calendar-alt"></i> Booking Period</h4>
                                    <div className="detail-item">
                                        <span className="label">Check In:</span>
                                        <span className="value">{selectedGroup.checkIn}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Check Out:</span>
                                        <span className="value">{selectedGroup.checkOut}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Nights:</span>
                                        <span className="value">
                                            {Math.ceil((new Date(selectedGroup.checkOut) - new Date(selectedGroup.checkIn)) / (1000 * 60 * 60 * 24))} nights
                                        </span>
                                    </div>
                                </div>

                                <div className="detail-card">
                                    <h4><i className="fas fa-users"></i> Group Details</h4>
                                    <div className="detail-item">
                                        <span className="label">Group Size:</span>
                                        <span className="value">{selectedGroup.groupSize} guests</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Rooms:</span>
                                        <span className="value">{selectedGroup.rooms} rooms</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Room Types:</span>
                                        <span className="value">
                                            {selectedGroup.roomTypes.join(', ')}
                                        </span>
                                    </div>
                                </div>

                                <div className="detail-card">
                                    <h4><i className="fas fa-rupee-sign"></i> Payment Details</h4>
                                    <div className="detail-item">
                                        <span className="label">Total Amount:</span>
                                        <span className="value amount">{formatCurrency(selectedGroup.totalAmount)}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Advance Paid:</span>
                                        <span className="value">{formatCurrency(selectedGroup.advancePaid)}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Balance:</span>
                                        <span className="value">{formatCurrency(selectedGroup.totalAmount - selectedGroup.advancePaid)}</span>
                                    </div>
                                </div>

                                <div className="detail-card full-width">
                                    <h4><i className="fas fa-utensils"></i> Meals & Transport</h4>
                                    <div className="detail-item">
                                        <span className="label">Meals:</span>
                                        <span className="value">{selectedGroup.meals}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Transport:</span>
                                        <span className="value">{selectedGroup.transport}</span>
                                    </div>
                                </div>

                                <div className="detail-card full-width">
                                    <h4><i className="fas fa-clipboard-list"></i> Special Requests</h4>
                                    <div className="detail-item">
                                        <p className="special-requests">{selectedGroup.specialRequests}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="details-actions">
                                <button className="action-btn primary">
                                    <i className="fas fa-edit"></i>
                                    Edit Booking
                                </button>
                                <button className="action-btn secondary">
                                    <i className="fas fa-print"></i>
                                    Print Details
                                </button>
                                <button className="action-btn success">
                                    <i className="fas fa-check-circle"></i>
                                    Confirm Check-in
                                </button>
                                <button className="action-btn danger">
                                    <i className="fas fa-times-circle"></i>
                                    Cancel Booking
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GroupBooking;