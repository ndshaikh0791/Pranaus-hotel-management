import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './GuestList.css';

const GuestList = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedGuest, setSelectedGuest] = useState(null);
    const [showGuestDetails, setShowGuestDetails] = useState(false);
    const [activeTab, setActiveTab] = useState('all'); // all, today, vip, history
    const [selectedStatusWise, setSelectedStatusWise] = useState('all'); // all, inhouse, today, vip

    // Sample guest data
    const guests = [
        { 
            id: 1, 
            name: 'Rahul Sharma', 
            email: 'rahul@email.com', 
            phone: '+91 98765 43210',
            room: '204',
            roomType: 'AC',
            checkIn: '2024-03-15',
            checkOut: '2024-03-18',
            status: 'checked-in',
            payment: 'online',
            amount: 7500,
            idProof: 'Aadhar: 1234-5678-9012',
            address: 'Mumbai, Maharashtra',
            specialRequests: 'Extra pillow, Late checkout',
            totalGuests: 2,
            isVIP: true,
            checkInTime: '14:30',
            checkOutTime: '11:00'
        },
        { 
            id: 2, 
            name: 'Priya Patel', 
            email: 'priya@email.com', 
            phone: '+91 98765 43211',
            room: '105',
            roomType: 'Non-AC',
            checkIn: '2024-03-16',
            checkOut: '2024-03-17',
            status: 'checked-out',
            payment: 'cash',
            amount: 2500,
            idProof: 'Passport: P12345678',
            address: 'Ahmedabad, Gujarat',
            specialRequests: 'Vegetarian food',
            totalGuests: 1,
            isVIP: false,
            checkInTime: '12:00',
            checkOutTime: '10:00'
        },
        { 
            id: 3, 
            name: 'Amit Kumar', 
            email: 'amit@email.com', 
            phone: '+91 98765 43212',
            room: '301',
            roomType: 'Deluxe AC',
            checkIn: '2024-03-15',
            checkOut: '2024-03-20',
            status: 'checked-in',
            payment: 'card',
            amount: 12500,
            idProof: 'Driving License: DL-123456',
            address: 'Delhi',
            specialRequests: 'Airport pickup, King bed',
            totalGuests: 3,
            isVIP: true,
            checkInTime: '16:00',
            checkOutTime: '11:00'
        },
        { 
            id: 4, 
            name: 'Sneha Reddy', 
            email: 'sneha@email.com', 
            phone: '+91 98765 43213',
            room: '405',
            roomType: 'AC',
            checkIn: '2024-03-17',
            checkOut: '2024-03-19',
            status: 'confirmed',
            payment: 'online',
            amount: 5600,
            idProof: 'Aadhar: 5678-9012-3456',
            address: 'Hyderabad, Telangana',
            specialRequests: 'Honeymoon couple, Cake',
            totalGuests: 2,
            isVIP: false,
            checkInTime: '13:00',
            checkOutTime: '11:00'
        },
        { 
            id: 5, 
            name: 'Vikram Singh', 
            email: 'vikram@email.com', 
            phone: '+91 98765 43214',
            room: '502',
            roomType: 'Non-AC',
            checkIn: '2024-03-14',
            checkOut: '2024-03-16',
            status: 'checked-out',
            payment: 'cash',
            amount: 4200,
            idProof: 'Voter ID: VID1234567',
            address: 'Jaipur, Rajasthan',
            specialRequests: 'Early check-in',
            totalGuests: 2,
            isVIP: false,
            checkInTime: '10:00',
            checkOutTime: '09:00'
        },
        { 
            id: 6, 
            name: 'Neha Gupta', 
            email: 'neha@email.com', 
            phone: '+91 98765 43215',
            room: '203',
            roomType: 'AC',
            checkIn: '2024-03-18',
            checkOut: '2024-03-21',
            status: 'confirmed',
            payment: 'online',
            amount: 8900,
            idProof: 'Passport: N98765432',
            address: 'Lucknow, UP',
            specialRequests: 'Business meeting setup',
            totalGuests: 1,
            isVIP: true,
            checkInTime: '15:00',
            checkOutTime: '11:00'
        },
        { 
            id: 7, 
            name: 'Rajesh Kumar', 
            email: 'rajesh@email.com', 
            phone: '+91 98765 43216',
            room: '107',
            roomType: 'AC',
            checkIn: '2024-03-16',
            checkOut: '2024-03-18',
            status: 'checked-in',
            payment: 'card',
            amount: 6300,
            idProof: 'Aadhar: 9012-3456-7890',
            address: 'Chennai, Tamil Nadu',
            specialRequests: 'Allergic to dust',
            totalGuests: 2,
            isVIP: false,
            checkInTime: '14:00',
            checkOutTime: '11:00'
        },
        { 
            id: 8, 
            name: 'Pooja Singh', 
            email: 'pooja@email.com', 
            phone: '+91 98765 43217',
            room: '308',
            roomType: 'Deluxe AC',
            checkIn: '2024-03-19',
            checkOut: '2024-03-22',
            status: 'pending',
            payment: 'online',
            amount: 15000,
            idProof: 'Driving License: DL-789012',
            address: 'Pune, Maharashtra',
            specialRequests: 'Anniversary celebration',
            totalGuests: 2,
            isVIP: true,
            checkInTime: '12:00',
            checkOutTime: '11:00'
        },
    ];

    // Calculate today's date
    const today = new Date().toISOString().split('T')[0];

    // Stats calculation
    const stats = {
        total: guests.length,
        inhouse: guests.filter(g => g.status === 'checked-in').length,
        today: guests.filter(g => g.checkIn === today || g.checkOut === today).length,
        vip: guests.filter(g => g.isVIP).length,
        currentStay: guests.filter(g => g.status === 'checked-in').length,
        checkingOut: guests.filter(g => g.checkOut === today && g.status === 'checked-in').length,
        guestCount: guests.filter(g => g.status === 'checked-in' || g.status === 'confirmed').length
    };

    const getStatusBadge = (status) => {
        switch(status) {
            case 'checked-in':
                return <span className="status-badge checked-in"><i className="fas fa-check-circle"></i> Stay</span>;
            case 'checked-out':
                return <span className="status-badge checked-out"><i className="fas fa-check-circle"></i> Leave</span>;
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

    // Filter guests based on search and status
    const filteredGuests = guests.filter(guest => {
        // Search filter
        const matchesSearch = searchTerm === '' || 
            guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            guest.phone.includes(searchTerm) ||
            guest.room.includes(searchTerm) ||
            guest.email.toLowerCase().includes(searchTerm.toLowerCase());
        
        if (!matchesSearch) return false;

        // Status wise filter
        if (selectedStatusWise === 'inhouse') {
            return guest.status === 'checked-in';
        } else if (selectedStatusWise === 'today') {
            return guest.checkIn === today || guest.checkOut === today;
        } else if (selectedStatusWise === 'vip') {
            return guest.isVIP === true;
        }

        // Status filter
        if (statusFilter === 'all') return true;
        return guest.status === statusFilter;
    });

    // Tab filtered guests
    const getTabGuests = () => {
        if (activeTab === 'today') {
            return guests.filter(g => g.checkIn === today || g.checkOut === today);
        } else if (activeTab === 'vip') {
            return guests.filter(g => g.isVIP);
        } else if (activeTab === 'history') {
            return guests.filter(g => g.status === 'checked-out');
        }
        return guests;
    };

    const handleViewGuest = (guest) => {
        setSelectedGuest(guest);
        setShowGuestDetails(true);
    };

    return (
        <div className="guestlist-container">
            {/* Premium Header */}
            <div className="premium-header">
                <div className="header-gradient"></div>
                <div className="header-content">
                    <div className="header-left">
                        <div className="brand-badge">
                            <span className="brand-naushad">Guest</span>
                            <span className="brand-pranav">List</span>
                        </div>
                        <h1 className="welcome-title">
                            <i className="fas fa-address-book"></i>
                            Guest Management
                        </h1>
                        <p className="welcome-subtitle">
                            <i className="fas fa-users"></i>
                            Manage all hotel guests and their information
                        </p>
                    </div>
                    <div className="header-right">
                        <div className="search-container">
                            <i className="fas fa-search search-icon"></i>
                            <input 
                                type="text" 
                                className="search-input"
                                placeholder="Search by name, mobile, room..."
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
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card total" onClick={() => setSelectedStatusWise('all')}>
                    <div className="stat-icon blue-glow">
                        <i className="fas fa-users"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">TOTAL GUESTS</span>
                        <div className="stat-value">{stats.total}</div>
                        <span className="stat-footer">
                            <i className="fas fa-user-check"></i> Registered
                        </span>
                    </div>
                </div>

                <div className="stat-card inhouse" onClick={() => setSelectedStatusWise('inhouse')}>
                    <div className="stat-icon green-glow">
                        <i className="fas fa-building"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">IN-HOUSE</span>
                        <div className="stat-value">{stats.inhouse}</div>
                        <span className="stat-footer positive">
                            <i className="fas fa-clock"></i> Currently staying
                        </span>
                    </div>
                </div>

                <div className="stat-card today" onClick={() => setSelectedStatusWise('today')}>
                    <div className="stat-icon orange-glow">
                        <i className="fas fa-calendar-day"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">TODAY</span>
                        <div className="stat-value">{stats.today}</div>
                        <span className="stat-footer warning">
                            <i className="fas fa-sun"></i> Arriving/Departing
                        </span>
                    </div>
                </div>

                <div className="stat-card vip" onClick={() => setSelectedStatusWise('vip')}>
                    <div className="stat-icon gold-glow">
                        <i className="fas fa-crown"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">VIP GUESTS</span>
                        <div className="stat-value">{stats.vip}</div>
                        <span className="stat-footer critical">
                            <i className="fas fa-star"></i> Special treatment
                        </span>
                    </div>
                </div>
            </div>

            {/* Stay Info Bar */}
            <div className="summary-bar">
                <div className="summary-item">
                    <span className="summary-label">Current Stay</span>
                    <span className="summary-value">{stats.currentStay}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Checking Out</span>
                    <span className="summary-value warning">{stats.checkingOut}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Total Guests</span>
                    <span className="summary-value">{stats.guestCount}</span>
                </div>
            </div>

            {/* Quick Access Tabs */}
            <div className="quick-tabs">
                <button 
                    className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveTab('all')}
                >
                    <i className="fas fa-list"></i>
                    All Guests
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'today' ? 'active' : ''}`}
                    onClick={() => setActiveTab('today')}
                >
                    <i className="fas fa-sun"></i>
                    Today's Guests
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'vip' ? 'active' : ''}`}
                    onClick={() => setActiveTab('vip')}
                >
                    <i className="fas fa-crown"></i>
                    VIP Guests
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
                    onClick={() => setActiveTab('history')}
                >
                    <i className="fas fa-history"></i>
                    History
                </button>
            </div>

            {/* Quick Preview Cards */}
            <div className="preview-cards">
                {getTabGuests().slice(0, 3).map(guest => (
                    <div key={guest.id} className="preview-card" onClick={() => handleViewGuest(guest)}>
                        <div className="preview-header">
                            <img src={`https://i.pravatar.cc/40?img=${guest.id}`} alt={guest.name} />
                            <div className="preview-info">
                                <span className="preview-name">
                                    {guest.name}
                                    {guest.isVIP && <i className="fas fa-crown vip-icon"></i>}
                                </span>
                                <span className="preview-room">Room {guest.room}</span>
                            </div>
                            {getStatusBadge(guest.status)}
                        </div>
                    </div>
                ))}
            </div>

            {/* Filter Tabs */}
            <div className="filter-section">
                <div className="filter-tabs">
                    <button 
                        className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('all')}
                    >
                        All
                    </button>
                    <button 
                        className={`filter-btn ${statusFilter === 'checked-in' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('checked-in')}
                    >
                        <i className="fas fa-sign-in-alt"></i>
                        Stay
                    </button>
                    <button 
                        className={`filter-btn ${statusFilter === 'checked-out' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('checked-out')}
                    >
                        <i className="fas fa-sign-out-alt"></i>
                        Leave
                    </button>
                    <button 
                        className={`filter-btn ${statusFilter === 'confirmed' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('confirmed')}
                    >
                        <i className="fas fa-check-circle"></i>
                        Confirmed
                    </button>
                    <button 
                        className={`filter-btn ${statusFilter === 'pending' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('pending')}
                    >
                        <i className="fas fa-clock"></i>
                        Pending
                    </button>
                </div>
                <span className="results-count">{filteredGuests.length} guests found</span>
            </div>

            {/* Guest Table */}
            <div className="table-container">
                <table className="guest-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Guest</th>
                            <th>Contact</th>
                            <th>Room</th>
                            <th>Check In/Out</th>
                            <th>Status</th>
                            <th>Payment</th>
                            <th>Amount</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredGuests.map(guest => (
                            <tr key={guest.id}>
                                <td>#{guest.id}</td>
                                <td>
                                    <div className="guest-cell">
                                        <img src={`https://i.pravatar.cc/32?img=${guest.id}`} alt={guest.name} />
                                        <div>
                                            <div className="guest-name">
                                                {guest.name}
                                                {guest.isVIP && <i className="fas fa-crown vip-icon-small"></i>}
                                            </div>
                                            <div className="guest-email">{guest.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="contact-info">
                                        <div><i className="fas fa-phone"></i> {guest.phone}</div>
                                        <div><i className="fas fa-map-marker-alt"></i> {guest.home || 'City'}</div>
                                    </div>
                                </td>
                                <td>
                                    <div className="room-info">
                                        <span className="room-number">{guest.room}</span>
                                        <span className="room-type">{guest.roomType}</span>
                                    </div>
                                </td>
                                <td>
                                    <div className="date-info">
                                        <div><i className="fas fa-calendar-check"></i> {guest.checkIn} <span className="time">{guest.checkInTime}</span></div>
                                        <div><i className="fas fa-calendar-times"></i> {guest.checkOut} <span className="time">{guest.checkOutTime}</span></div>
                                    </div>
                                </td>
                                <td>{getStatusBadge(guest.status)}</td>
                                <td>{getPaymentBadge(guest.payment)}</td>
                                <td className="amount">₹{guest.amount}</td>
                                <td>
                                    <div className="action-group">
                                        <button className="action-icon view" onClick={() => handleViewGuest(guest)}>
                                            <i className="fas fa-eye"></i>
                                        </button>
                                        <button className="action-icon edit">
                                            <i className="fas fa-edit"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Guest Details Modal */}
            {showGuestDetails && selectedGuest && (
                <div className="modal-overlay" onClick={() => setShowGuestDetails(false)}>
                    <div className="guest-details-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header-premium">
                            <h3>
                                <i className="fas fa-user-circle"></i>
                                Guest Details
                            </h3>
                            <button className="close-btn-premium" onClick={() => setShowGuestDetails(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="guest-profile">
                            <div className="profile-avatar">
                                <img src={`https://i.pravatar.cc/80?img=${selectedGuest.id}`} alt={selectedGuest.name} />
                                {selectedGuest.isVIP && <span className="vip-badge"><i className="fas fa-crown"></i></span>}
                            </div>
                            <div className="profile-details">
                                <h2>{selectedGuest.name}</h2>
                                <p><i className="fas fa-envelope"></i> {selectedGuest.email}</p>
                                <p><i className="fas fa-phone"></i> {selectedGuest.phone}</p>
                                <div className="profile-badges">
                                    {getStatusBadge(selectedGuest.status)}
                                    {getPaymentBadge(selectedGuest.payment)}
                                </div>
                            </div>
                        </div>

                        <div className="details-grid">
                            <div className="detail-card">
                                <h4><i className="fas fa-bed"></i> Room Information</h4>
                                <div className="detail-row">
                                    <span>Room Number:</span>
                                    <strong>{selectedGuest.room}</strong>
                                </div>
                                <div className="detail-row">
                                    <span>Room Type:</span>
                                    <strong>{selectedGuest.roomType}</strong>
                                </div>
                                <div className="detail-row">
                                    <span>Total Guests:</span>
                                    <strong>{selectedGuest.totalGuests} Adults</strong>
                                </div>
                            </div>

                            <div className="detail-card">
                                <h4><i className="fas fa-calendar"></i> Stay Information</h4>
                                <div className="detail-row">
                                    <span>Check In:</span>
                                    <strong>{selectedGuest.checkIn} at {selectedGuest.checkInTime}</strong>
                                </div>
                                <div className="detail-row">
                                    <span>Check Out:</span>
                                    <strong>{selectedGuest.checkOut} at {selectedGuest.checkOutTime}</strong>
                                </div>
                                <div className="detail-row">
                                    <span>Total Amount:</span>
                                    <strong className="amount-highlight">₹{selectedGuest.amount}</strong>
                                </div>
                            </div>

                            <div className="detail-card full-width">
                                <h4><i className="fas fa-id-card"></i> Personal Information</h4>
                                <div className="detail-row">
                                    <span>ID Proof:</span>
                                    <strong>{selectedGuest.idProof}</strong>
                                </div>
                                <div className="detail-row">
                                    <span>Address:</span>
                                    <strong>{selectedGuest.address}</strong>
                                </div>
                                <div className="detail-row">
                                    <span>Special Requests:</span>
                                    <strong>{selectedGuest.specialRequests}</strong>
                                </div>
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button className="modal-btn primary">
                                <i className="fas fa-print"></i>
                                Print Details
                            </button>
                            <button className="modal-btn secondary">
                                <i className="fas fa-envelope"></i>
                                Send Email
                            </button>
                            {selectedGuest.status === 'checked-in' && (
                                <button className="modal-btn success">
                                    <i className="fas fa-check-circle"></i>
                                    Check Out
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GuestList;