import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './RoomModification.css';

const RoomModification = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('all');
    const [selectedFloor, setSelectedFloor] = useState('all');
    const [showEditRoom, setShowEditRoom] = useState(false);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [showMaintenanceForm, setShowMaintenanceForm] = useState(false);

    // Sample rooms data
    const rooms = [
        {
            id: 1,
            number: '101',
            floor: 'Ground',
            type: 'AC',
            status: 'available',
            price: 2500,
            capacity: 2,
            size: '250 sq.ft',
            bedType: 'King',
            amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Geyser'],
            lastMaintenance: '2024-02-15',
            nextMaintenance: '2024-03-15',
            cleanliness: 'A+',
            assignedTo: null
        },
        {
            id: 2,
            number: '102',
            floor: 'Ground',
            type: 'Non-AC',
            status: 'occupied',
            price: 1500,
            capacity: 2,
            size: '220 sq.ft',
            bedType: 'Queen',
            amenities: ['WiFi', 'TV', 'Geyser'],
            lastMaintenance: '2024-02-10',
            nextMaintenance: '2024-03-10',
            cleanliness: 'A',
            assignedTo: 'Priya Patel'
        },
        {
            id: 3,
            number: '103',
            floor: 'Ground',
            type: 'AC',
            status: 'maintenance',
            price: 2500,
            capacity: 2,
            size: '250 sq.ft',
            bedType: 'King',
            amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Geyser'],
            lastMaintenance: '2024-02-01',
            nextMaintenance: '2024-03-01',
            cleanliness: 'B',
            assignedTo: null,
            maintenanceReason: 'AC not working, Plumbing issue'
        },
        {
            id: 4,
            number: '104',
            floor: 'First',
            type: 'AC',
            status: 'available',
            price: 2800,
            capacity: 3,
            size: '300 sq.ft',
            bedType: 'King + Single',
            amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Geyser', 'Balcony'],
            lastMaintenance: '2024-02-18',
            nextMaintenance: '2024-03-18',
            cleanliness: 'A+',
            assignedTo: null
        },
        {
            id: 5,
            number: '105',
            floor: 'First',
            type: 'Non-AC',
            status: 'booked',
            price: 1600,
            capacity: 2,
            size: '220 sq.ft',
            bedType: 'Queen',
            amenities: ['WiFi', 'TV', 'Geyser'],
            lastMaintenance: '2024-02-12',
            nextMaintenance: '2024-03-12',
            cleanliness: 'A',
            assignedTo: 'Amit Kumar (Check-in: Tomorrow)'
        },
        {
            id: 6,
            number: '106',
            floor: 'Second',
            type: 'AC',
            status: 'available',
            price: 3000,
            capacity: 3,
            size: '320 sq.ft',
            bedType: 'King',
            amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Geyser', 'Balcony', 'Sofa'],
            lastMaintenance: '2024-02-20',
            nextMaintenance: '2024-03-20',
            cleanliness: 'A+',
            assignedTo: null
        },
        {
            id: 7,
            number: '107',
            floor: 'Second',
            type: 'Deluxe AC',
            status: 'available',
            price: 4000,
            capacity: 4,
            size: '400 sq.ft',
            bedType: 'King + King',
            amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Geyser', 'Balcony', 'Sofa', 'Jacuzzi'],
            lastMaintenance: '2024-02-14',
            nextMaintenance: '2024-03-14',
            cleanliness: 'A+',
            assignedTo: null
        },
        {
            id: 8,
            number: '108',
            floor: 'Third',
            type: 'Non-AC',
            status: 'occupied',
            price: 1800,
            capacity: 2,
            size: '220 sq.ft',
            bedType: 'Queen',
            amenities: ['WiFi', 'TV', 'Geyser'],
            lastMaintenance: '2024-02-08',
            nextMaintenance: '2024-03-08',
            cleanliness: 'A',
            assignedTo: 'Rajesh Kumar'
        },
        {
            id: 9,
            number: '201',
            floor: 'First',
            type: 'AC',
            status: 'cleaning',
            price: 2600,
            capacity: 2,
            size: '250 sq.ft',
            bedType: 'King',
            amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Geyser'],
            lastMaintenance: '2024-02-16',
            nextMaintenance: '2024-03-16',
            cleanliness: 'In Progress',
            assignedTo: null
        },
        {
            id: 10,
            number: '202',
            floor: 'First',
            type: 'Non-AC',
            status: 'available',
            price: 1600,
            capacity: 2,
            size: '220 sq.ft',
            bedType: 'Queen',
            amenities: ['WiFi', 'TV', 'Geyser'],
            lastMaintenance: '2024-02-11',
            nextMaintenance: '2024-03-11',
            cleanliness: 'A',
            assignedTo: null
        }
    ];

    const getStatusBadge = (status) => {
        switch(status) {
            case 'available':
                return <span className="status-badge available"><i className="fas fa-check-circle"></i> Available</span>;
            case 'occupied':
                return <span className="status-badge occupied"><i className="fas fa-bed"></i> Occupied</span>;
            case 'booked':
                return <span className="status-badge booked"><i className="fas fa-calendar-check"></i> Booked</span>;
            case 'maintenance':
                return <span className="status-badge maintenance"><i className="fas fa-tools"></i> Maintenance</span>;
            case 'cleaning':
                return <span className="status-badge cleaning"><i className="fas fa-broom"></i> Cleaning</span>;
            default:
                return <span className="status-badge">{status}</span>;
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'available': return '#10b981';
            case 'occupied': return '#ef4444';
            case 'booked': return '#f59e0b';
            case 'maintenance': return '#6b7280';
            case 'cleaning': return '#3b82f6';
            default: return '#3b82f6';
        }
    };

    const handleEditRoom = (room) => {
        setSelectedRoom(room);
        setShowEditRoom(true);
    };

    const handleMaintenance = (room) => {
        setSelectedRoom(room);
        setShowMaintenanceForm(true);
    };

    const floors = ['all', 'Ground', 'First', 'Second', 'Third'];

    const stats = {
        total: rooms.length,
        available: rooms.filter(r => r.status === 'available').length,
        occupied: rooms.filter(r => r.status === 'occupied').length,
        booked: rooms.filter(r => r.status === 'booked').length,
        maintenance: rooms.filter(r => r.status === 'maintenance').length,
        cleaning: rooms.filter(r => r.status === 'cleaning').length
    };

    const filteredRooms = rooms.filter(room => {
        if (activeTab !== 'all' && room.status !== activeTab) return false;
        if (selectedFloor !== 'all' && room.floor !== selectedFloor) return false;
        return true;
    });

    return (
        <div className="roommodification-container">
            {/* Premium Header */}
            <div className="premium-header">
                <div className="header-gradient"></div>
                <div className="header-content">
                    <div className="header-left">
                        <div className="brand-badge">
                            <span className="brand-naushad">Room</span>
                            <span className="brand-pranav">Management</span>
                        </div>
                        <h1 className="welcome-title">
                            <i className="fas fa-bed"></i>
                            Room Modification
                        </h1>
                        <p className="welcome-subtitle">
                            <i className="fas fa-door-open"></i>
                            Manage room status, maintenance & assignments
                        </p>
                    </div>
                    <div className="header-right">
                        <button className="add-btn">
                            <i className="fas fa-plus-circle"></i>
                            Add Room
                        </button>
                        <button className="bulk-btn">
                            <i className="fas fa-tasks"></i>
                            Bulk
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card total">
                    <div className="stat-icon blue-glow">
                        <i className="fas fa-hotel"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">TOTAL ROOMS</span>
                        <div className="stat-value">{stats.total}</div>
                        <span className="stat-footer">
                            <i className="fas fa-building"></i> All rooms
                        </span>
                    </div>
                </div>

                <div className="stat-card available">
                    <div className="stat-icon green-glow">
                        <i className="fas fa-check-circle"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">AVAILABLE</span>
                        <div className="stat-value">{stats.available}</div>
                        <span className="stat-footer positive">
                            <i className="fas fa-door-open"></i> Ready
                        </span>
                    </div>
                </div>

                <div className="stat-card occupied">
                    <div className="stat-icon red-glow">
                        <i className="fas fa-bed"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">OCCUPIED</span>
                        <div className="stat-value">{stats.occupied}</div>
                        <span className="stat-footer">
                            <i className="fas fa-user"></i> In use
                        </span>
                    </div>
                </div>

                <div className="stat-card booked">
                    <div className="stat-icon orange-glow">
                        <i className="fas fa-calendar-check"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">BOOKED</span>
                        <div className="stat-value">{stats.booked}</div>
                        <span className="stat-footer warning">
                            <i className="fas fa-clock"></i> Upcoming
                        </span>
                    </div>
                </div>

                <div className="stat-card maintenance">
                    <div className="stat-icon gray-glow">
                        <i className="fas fa-tools"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">MAINTENANCE</span>
                        <div className="stat-value">{stats.maintenance}</div>
                        <span className="stat-footer">
                            <i className="fas fa-wrench"></i> Under repair
                        </span>
                    </div>
                </div>
            </div>

            {/* Summary Bar */}
            <div className="summary-bar">
                <div className="summary-item">
                    <span className="summary-label">Cleaning</span>
                    <span className="summary-value">{stats.cleaning}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Available %</span>
                    <span className="summary-value positive">{((stats.available / stats.total) * 100).toFixed(1)}%</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Occupancy %</span>
                    <span className="summary-value">{((stats.occupied / stats.total) * 100).toFixed(1)}%</span>
                </div>
            </div>

            {/* Filters */}
            <div className="filter-section">
                <div className="filter-tabs">
                    <button 
                        className={`filter-btn ${activeTab === 'all' ? 'active' : ''}`}
                        onClick={() => setActiveTab('all')}
                    >
                        All
                    </button>
                    <button 
                        className={`filter-btn ${activeTab === 'available' ? 'active' : ''}`}
                        onClick={() => setActiveTab('available')}
                    >
                        Available
                    </button>
                    <button 
                        className={`filter-btn ${activeTab === 'occupied' ? 'active' : ''}`}
                        onClick={() => setActiveTab('occupied')}
                    >
                        Occupied
                    </button>
                    <button 
                        className={`filter-btn ${activeTab === 'booked' ? 'active' : ''}`}
                        onClick={() => setActiveTab('booked')}
                    >
                        Booked
                    </button>
                    <button 
                        className={`filter-btn ${activeTab === 'maintenance' ? 'active' : ''}`}
                        onClick={() => setActiveTab('maintenance')}
                    >
                        Maintenance
                    </button>
                </div>
                <div className="floor-selector">
                    <select 
                        className="floor-select"
                        value={selectedFloor}
                        onChange={(e) => setSelectedFloor(e.target.value)}
                    >
                        {floors.map(floor => (
                            <option key={floor} value={floor}>
                                {floor === 'all' ? 'All Floors' : floor + ' Floor'}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Rooms Grid */}
            <div className="rooms-grid">
                {filteredRooms.map(room => (
                    <div key={room.id} className="room-card" style={{ borderLeftColor: getStatusColor(room.status) }}>
                        <div className="room-card-header">
                            <div className="room-number">
                                <i className="fas fa-door-open"></i>
                                Room {room.number}
                            </div>
                            {getStatusBadge(room.status)}
                        </div>

                        <div className="room-card-body">
                            <div className="room-details">
                                <div className="detail-row">
                                    <i className="fas fa-layer-group"></i>
                                    <span>{room.floor}</span>
                                </div>
                                <div className="detail-row">
                                    <i className="fas fa-tag"></i>
                                    <span>{room.type}</span>
                                </div>
                                <div className="detail-row">
                                    <i className="fas fa-rupee-sign"></i>
                                    <span>₹{room.price}/night</span>
                                </div>
                                <div className="detail-row">
                                    <i className="fas fa-arrows-alt"></i>
                                    <span>{room.size}</span>
                                </div>
                            </div>

                            <div className="room-features">
                                <div className="feature-item">
                                    <i className="fas fa-bed"></i>
                                    <span>{room.bedType}</span>
                                </div>
                                <div className="feature-item">
                                    <i className="fas fa-user"></i>
                                    <span>{room.capacity} Guests</span>
                                </div>
                                <div className="feature-item">
                                    <i className="fas fa-star"></i>
                                    <span>{room.cleanliness}</span>
                                </div>
                            </div>

                            <div className="amenities-list">
                                {room.amenities.slice(0, 3).map((item, idx) => (
                                    <span key={idx} className="amenity-tag">
                                        <i className="fas fa-check-circle"></i>
                                        {item}
                                    </span>
                                ))}
                                {room.amenities.length > 3 && (
                                    <span className="amenity-tag more">+{room.amenities.length - 3}</span>
                                )}
                            </div>

                            {room.assignedTo && (
                                <div className="assigned-info">
                                    <i className="fas fa-user-check"></i>
                                    <span>{room.assignedTo}</span>
                                </div>
                            )}

                            <div className="maintenance-dates">
                                <span><i className="fas fa-calendar-alt"></i> Last: {room.lastMaintenance}</span>
                                <span><i className="fas fa-calendar-check"></i> Next: {room.nextMaintenance}</span>
                            </div>
                        </div>

                        <div className="room-card-footer">
                            <button className="action-btn edit" onClick={() => handleEditRoom(room)}>
                                <i className="fas fa-edit"></i>
                            </button>
                            <button className="action-btn maintenance" onClick={() => handleMaintenance(room)}>
                                <i className="fas fa-tools"></i>
                            </button>
                            <button className="action-btn status">
                                <i className="fas fa-sync-alt"></i>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Room Modal */}
            {showEditRoom && selectedRoom && (
                <div className="modal-overlay" onClick={() => setShowEditRoom(false)}>
                    <div className="modal-premium" onClick={e => e.stopPropagation()}>
                        <div className="modal-header-premium">
                            <h3>
                                <i className="fas fa-edit"></i>
                                Edit Room - {selectedRoom.number}
                            </h3>
                            <button className="close-btn-premium" onClick={() => setShowEditRoom(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="modal-body">
                            <form className="modal-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Room Number</label>
                                        <input type="text" defaultValue={selectedRoom.number} />
                                    </div>
                                    <div className="form-group">
                                        <label>Floor</label>
                                        <select defaultValue={selectedRoom.floor}>
                                            <option>Ground</option>
                                            <option>First</option>
                                            <option>Second</option>
                                            <option>Third</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Room Type</label>
                                        <select defaultValue={selectedRoom.type}>
                                            <option>AC</option>
                                            <option>Non-AC</option>
                                            <option>Deluxe AC</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Price (₹)</label>
                                        <input type="number" defaultValue={selectedRoom.price} />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Status</label>
                                    <select defaultValue={selectedRoom.status}>
                                        <option value="available">Available</option>
                                        <option value="occupied">Occupied</option>
                                        <option value="booked">Booked</option>
                                        <option value="maintenance">Maintenance</option>
                                        <option value="cleaning">Cleaning</option>
                                    </select>
                                </div>

                                <div className="form-actions">
                                    <button type="button" className="cancel-btn">Cancel</button>
                                    <button type="submit" className="submit-btn">Save Changes</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Maintenance Form Modal */}
            {showMaintenanceForm && selectedRoom && (
                <div className="modal-overlay" onClick={() => setShowMaintenanceForm(false)}>
                    <div className="modal-premium" onClick={e => e.stopPropagation()}>
                        <div className="modal-header-premium" style={{ background: '#f59e0b' }}>
                            <h3>
                                <i className="fas fa-tools"></i>
                                Maintenance - Room {selectedRoom.number}
                            </h3>
                            <button className="close-btn-premium" onClick={() => setShowMaintenanceForm(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="modal-body">
                            <form className="modal-form">
                                <div className="form-group">
                                    <label>Issue Type</label>
                                    <select>
                                        <option>Plumbing</option>
                                        <option>Electrical</option>
                                        <option>AC/Fan</option>
                                        <option>Furniture</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Priority</label>
                                    <select>
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                        <option value="urgent">Urgent</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea rows="3" placeholder="Describe the issue..."></textarea>
                                </div>

                                <div className="form-actions">
                                    <button type="button" className="cancel-btn">Cancel</button>
                                    <button type="submit" className="submit-btn" style={{ background: '#f59e0b' }}>
                                        Submit Request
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

export default RoomModification;