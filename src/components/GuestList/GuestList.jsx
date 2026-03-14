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
            totalGuests: 2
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
            totalGuests: 1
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
            totalGuests: 3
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
            totalGuests: 2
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
            totalGuests: 2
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
            totalGuests: 1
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
            totalGuests: 2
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
            totalGuests: 2
        },
    ];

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

    const filteredGuests = guests.filter(guest => {
        const matchesSearch = guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            guest.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            guest.phone.includes(searchTerm) ||
                            guest.room.includes(searchTerm);
        
        if (statusFilter === 'all') return matchesSearch;
        return matchesSearch && guest.status === statusFilter;
    });

    const stats = {
        total: guests.length,
        checkedIn: guests.filter(g => g.status === 'checked-in').length,
        checkedOut: guests.filter(g => g.status === 'checked-out').length,
        pending: guests.filter(g => g.status === 'pending' || g.status === 'confirmed').length,
        revenue: guests.reduce((sum, g) => sum + g.amount, 0)
    };

    const handleViewGuest = (guest) => {
        setSelectedGuest(guest);
        setShowGuestDetails(true);
    };

    return (
        <div className="guestlist-container">
            {/* Header */}
            <div className="guestlist-header">
                <div className="header-left">
                    <h1>
                        <i className="fas fa-address-book"></i>
                        Guest List
                    </h1>
                    <p>Manage all hotel guests and their information</p>
                </div>
                <div className="header-right">
                    <button className="add-guest-btn">
                        <i className="fas fa-user-plus"></i>
                        Add New Guest
                    </button>
                    <button className="export-btn">
                        <i className="fas fa-download"></i>
                        Export List
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="guest-stats">
                <div className="stat-card total">
                    <div className="stat-icon">
                        <i className="fas fa-users"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Total Guests</h3>
                        <p className="stat-number">{stats.total}</p>
                        <span className="stat-trend">This month</span>
                    </div>
                </div>
                <div className="stat-card checked-in">
                    <div className="stat-icon">
                        <i className="fas fa-sign-in-alt"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Checked In</h3>
                        <p className="stat-number">{stats.checkedIn}</p>
                        <span className="stat-trend">Currently in hotel</span>
                    </div>
                </div>
                <div className="stat-card checked-out">
                    <div className="stat-icon">
                        <i className="fas fa-sign-out-alt"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Checked Out</h3>
                        <p className="stat-number">{stats.checkedOut}</p>
                        <span className="stat-trend">Today</span>
                    </div>
                </div>
                <div className="stat-card pending">
                    <div className="stat-icon">
                        <i className="fas fa-clock"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Upcoming</h3>
                        <p className="stat-number">{stats.pending}</p>
                        <span className="stat-trend">Pending & Confirmed</span>
                    </div>
                </div>
                <div className="stat-card revenue">
                    <div className="stat-icon">
                        <i className="fas fa-rupee-sign"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Total Revenue</h3>
                        <p className="stat-number">₹{stats.revenue.toLocaleString()}</p>
                        <span className="stat-trend">From all guests</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="filters-section">
                <div className="search-box">
                    <i className="fas fa-search"></i>
                    <input 
                        type="text" 
                        placeholder="Search by name, email, phone or room..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filter-tabs">
                    <button 
                        className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('all')}
                    >
                        All Guests
                    </button>
                    <button 
                        className={`filter-btn ${statusFilter === 'checked-in' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('checked-in')}
                    >
                        <i className="fas fa-sign-in-alt"></i>
                        Checked In
                    </button>
                    <button 
                        className={`filter-btn ${statusFilter === 'checked-out' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('checked-out')}
                    >
                        <i className="fas fa-sign-out-alt"></i>
                        Checked Out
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
            </div>

            {/* Guests Grid */}
            <div className="guests-grid">
                {filteredGuests.map(guest => (
                    <div key={guest.id} className="guest-card">
                        <div className="guest-card-header">
                            <div className="guest-avatar">
                                <img src={`https://i.pravatar.cc/60?img=${guest.id}`} alt={guest.name} />
                                <div className={`status-indicator ${guest.status}`}></div>
                            </div>
                            <div className="guest-basic-info">
                                <h3>{guest.name}</h3>
                                <p className="guest-email">{guest.email}</p>
                                <p className="guest-phone">{guest.phone}</p>
                            </div>
                            <div className="guest-room-badge">
                                Room {guest.room}
                            </div>
                        </div>

                        <div className="guest-card-body">
                            <div className="info-row">
                                <span className="label">Room Type:</span>
                                <span className="value">{guest.roomType}</span>
                            </div>
                            <div className="info-row">
                                <span className="label">Check In:</span>
                                <span className="value">{guest.checkIn}</span>
                            </div>
                            <div className="info-row">
                                <span className="label">Check Out:</span>
                                <span className="value">{guest.checkOut}</span>
                            </div>
                            <div className="info-row">
                                <span className="label">Guests:</span>
                                <span className="value">{guest.totalGuests}</span>
                            </div>
                            <div className="info-row">
                                <span className="label">Payment:</span>
                                <span className="value">{getPaymentBadge(guest.payment)}</span>
                            </div>
                            <div className="info-row">
                                <span className="label">Status:</span>
                                <span className="value">{getStatusBadge(guest.status)}</span>
                            </div>
                        </div>

                        <div className="guest-card-footer">
                            <button className="action-btn view" onClick={() => handleViewGuest(guest)}>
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

            {/* Guest Details Modal */}
            {showGuestDetails && selectedGuest && (
                <div className="modal-overlay" onClick={() => setShowGuestDetails(false)}>
                    <div className="guest-details-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                <i className="fas fa-user-circle"></i>
                                Guest Details
                            </h3>
                            <button className="close-btn" onClick={() => setShowGuestDetails(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="guest-profile-header">
                            <img src={`https://i.pravatar.cc/80?img=${selectedGuest.id}`} alt={selectedGuest.name} />
                            <div className="profile-info">
                                <h2>{selectedGuest.name}</h2>
                                <p>{selectedGuest.email} | {selectedGuest.phone}</p>
                                <div className="profile-badges">
                                    {getStatusBadge(selectedGuest.status)}
                                    {getPaymentBadge(selectedGuest.payment)}
                                </div>
                            </div>
                        </div>

                        <div className="details-grid">
                            <div className="detail-section">
                                <h4>Booking Information</h4>
                                <div className="detail-row">
                                    <span className="detail-label">Room Number:</span>
                                    <span className="detail-value">{selectedGuest.room}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Room Type:</span>
                                    <span className="detail-value">{selectedGuest.roomType}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Check In:</span>
                                    <span className="detail-value">{selectedGuest.checkIn}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Check Out:</span>
                                    <span className="detail-value">{selectedGuest.checkOut}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Total Amount:</span>
                                    <span className="detail-value">₹{selectedGuest.amount}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Total Guests:</span>
                                    <span className="detail-value">{selectedGuest.totalGuests}</span>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h4>Personal Information</h4>
                                <div className="detail-row">
                                    <span className="detail-label">ID Proof:</span>
                                    <span className="detail-value">{selectedGuest.idProof}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Address:</span>
                                    <span className="detail-value">{selectedGuest.address}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Special Requests:</span>
                                    <span className="detail-value">{selectedGuest.specialRequests}</span>
                                </div>
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button className="action-btn primary">
                                <i className="fas fa-print"></i>
                                Print Details
                            </button>
                            <button className="action-btn secondary">
                                <i className="fas fa-envelope"></i>
                                Send Email
                            </button>
                            <button className="action-btn success">
                                <i className="fas fa-check-circle"></i>
                                Check Out
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GuestList;