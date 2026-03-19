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

    const filteredGroups = groupBookings.filter(group => {
        if (activeTab === 'all') return true;
        if (activeTab === 'active') return group.status === 'checked-in' || group.status === 'confirmed';
        if (activeTab === 'pending') return group.status === 'pending';
        if (activeTab === 'upcoming') return group.status === 'confirmed' && new Date(group.checkIn) > new Date();
        if (activeTab === 'completed') return group.status === 'completed';
        return true;
    });

    return (
        <div className="groupbooking-container">
            {/* Premium Header */}
            <div className="premium-header">
                <div className="header-gradient"></div>
                <div className="header-content">
                    <div className="header-left">
                        <div className="brand-badge">
                            <span className="brand-naushad">Group</span>
                            <span className="brand-pranav">Booking</span>
                        </div>
                        <h1 className="welcome-title">
                            <i className="fas fa-user-friends"></i>
                            Group Bookings
                        </h1>
                        <p className="welcome-subtitle">
                            <i className="fas fa-calendar-alt"></i>
                            Manage bulk bookings, events & group reservations
                        </p>
                    </div>
                    <div className="header-right">
                        <button className="add-btn" onClick={() => setShowGroupForm(true)}>
                            <i className="fas fa-plus-circle"></i>
                            New Group
                        </button>
                        <button className="export-btn">
                            <i className="fas fa-download"></i>
                            Export
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card total">
                    <div className="stat-icon blue-glow">
                        <i className="fas fa-calendar-check"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">TOTAL BOOKINGS</span>
                        <div className="stat-value">{stats.total}</div>
                        <span className="stat-footer">
                            <i className="fas fa-chart-line"></i> This month
                        </span>
                    </div>
                </div>

                <div className="stat-card active">
                    <div className="stat-icon green-glow">
                        <i className="fas fa-users"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">ACTIVE GROUPS</span>
                        <div className="stat-value">{stats.active}</div>
                        <span className="stat-footer positive">
                            <i className="fas fa-clock"></i> In hotel
                        </span>
                    </div>
                </div>

                <div className="stat-card pending">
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

                <div className="stat-card guests">
                    <div className="stat-icon purple-glow">
                        <i className="fas fa-user-friends"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">TOTAL GUESTS</span>
                        <div className="stat-value">{stats.totalGuests}</div>
                        <span className="stat-footer">
                            <i className="fas fa-bed"></i> {stats.totalRooms} rooms
                        </span>
                    </div>
                </div>
            </div>

            {/* Summary Bar */}
            <div className="summary-bar">
                <div className="summary-item">
                    <span className="summary-label">Total Revenue</span>
                    <span className="summary-value">{formatCurrency(stats.revenue)}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Avg. Group Size</span>
                    <span className="summary-value">{Math.round(stats.totalGuests / stats.total)}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Completed</span>
                    <span className="summary-value positive">{stats.completed}</span>
                </div>
            </div>

            {/* Tabs */}
            <div className="quick-tabs">
                <button 
                    className={`tab-btn ${activeTab === 'active' ? 'active' : ''}`}
                    onClick={() => setActiveTab('active')}
                >
                    <i className="fas fa-users"></i>
                    Active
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
                    All
                </button>
            </div>

            {/* Groups Grid */}
            <div className="groups-grid">
                {filteredGroups.map(group => (
                    <div key={group.id} className="group-card">
                        <div className="group-card-header">
                            <div className="group-icon">
                                <i className="fas fa-users"></i>
                            </div>
                            <div className="group-title">
                                <h3>{group.groupName}</h3>
                                <span className="group-org">{group.organization}</span>
                            </div>
                            {getStatusBadge(group.status)}
                        </div>

                        <div className="group-card-body">
                            <div className="info-row">
                                <span><i className="fas fa-user"></i> {group.organizer}</span>
                                <span><i className="fas fa-phone"></i> {group.phone}</span>
                            </div>
                            <div className="info-row">
                                <span><i className="fas fa-calendar-alt"></i> {group.checkIn}</span>
                                <span><i className="fas fa-calendar-check"></i> {group.checkOut}</span>
                            </div>
                            <div className="info-row">
                                <span><i className="fas fa-user-friends"></i> {group.groupSize} guests</span>
                                <span><i className="fas fa-bed"></i> {group.rooms} rooms</span>
                            </div>
                            <div className="room-types">
                                {group.roomTypes.map((type, idx) => (
                                    <span key={idx} className="room-tag">{type}</span>
                                ))}
                            </div>
                            <div className="amount-row">
                                <span>Total Amount</span>
                                <span className="amount">{formatCurrency(group.totalAmount)}</span>
                            </div>
                            <div className="payment-row">
                                {getPaymentBadge(group.payment)}
                                <span className="advance">Advance: {formatCurrency(group.advancePaid)}</span>
                            </div>
                        </div>

                        <div className="group-card-footer">
                            <button className="action-btn view" onClick={() => handleViewGroup(group)}>
                                <i className="fas fa-eye"></i>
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
                    <div className="modal-premium" onClick={e => e.stopPropagation()}>
                        <div className="modal-header-premium">
                            <h3>
                                <i className="fas fa-plus-circle"></i>
                                New Group Booking
                            </h3>
                            <button className="close-btn-premium" onClick={() => setShowGroupForm(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="modal-body">
                            <form className="modal-form">
                                <div className="form-section">
                                    <h4>Group Information</h4>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Group Name</label>
                                            <input type="text" placeholder="e.g., Corporate Conference" />
                                        </div>
                                        <div className="form-group">
                                            <label>Organization</label>
                                            <input type="text" placeholder="Company/Family name" />
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Organizer Name</label>
                                            <input type="text" placeholder="Full name" />
                                        </div>
                                        <div className="form-group">
                                            <label>Phone</label>
                                            <input type="tel" placeholder="Contact number" />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-section">
                                    <h4>Booking Details</h4>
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
                                            <label>Guests</label>
                                            <input type="number" placeholder="Total guests" />
                                        </div>
                                        <div className="form-group">
                                            <label>Rooms</label>
                                            <input type="number" placeholder="Rooms needed" />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button type="button" className="cancel-btn">Cancel</button>
                                    <button type="submit" className="submit-btn">Create Booking</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Group Details Modal */}
            {showGroupDetails && selectedGroup && (
                <div className="modal-overlay" onClick={() => setShowGroupDetails(false)}>
                    <div className="modal-premium modal-lg" onClick={e => e.stopPropagation()}>
                        <div className="modal-header-premium">
                            <h3>
                                <i className="fas fa-info-circle"></i>
                                Group Details
                            </h3>
                            <button className="close-btn-premium" onClick={() => setShowGroupDetails(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="modal-body">
                            <div className="details-header">
                                <h2>{selectedGroup.groupName}</h2>
                                <p className="org-name">{selectedGroup.organization}</p>
                            </div>

                            <div className="details-grid">
                                <div className="detail-item">
                                    <span className="label">Organizer:</span>
                                    <span className="value">{selectedGroup.organizer}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Phone:</span>
                                    <span className="value">{selectedGroup.phone}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Email:</span>
                                    <span className="value">{selectedGroup.email}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Check In:</span>
                                    <span className="value">{selectedGroup.checkIn}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Check Out:</span>
                                    <span className="value">{selectedGroup.checkOut}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Guests:</span>
                                    <span className="value">{selectedGroup.groupSize}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Rooms:</span>
                                    <span className="value">{selectedGroup.rooms}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Total Amount:</span>
                                    <span className="value amount">{formatCurrency(selectedGroup.totalAmount)}</span>
                                </div>
                            </div>

                            <div className="special-requests">
                                <h4>Special Requests</h4>
                                <p>{selectedGroup.specialRequests}</p>
                            </div>

                            <div className="modal-actions">
                                <button className="action-btn primary">Edit</button>
                                <button className="action-btn secondary">Print</button>
                                <button className="action-btn success">Check In</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GroupBooking;