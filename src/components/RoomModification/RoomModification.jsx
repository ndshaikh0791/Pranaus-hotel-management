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
            case 'available': return '#2ecc71';
            case 'occupied': return '#e74c3c';
            case 'booked': return '#f39c12';
            case 'maintenance': return '#95a5a6';
            case 'cleaning': return '#3498db';
            default: return '#3498db';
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
    const roomTypes = ['all', 'AC', 'Non-AC', 'Deluxe AC'];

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
            {/* Header */}
            <div className="roommodification-header">
                <div className="header-left">
                    <h1>
                        <i className="fas fa-bed"></i>
                        Room Modification
                    </h1>
                    <p>Manage room status, maintenance, and assignments</p>
                </div>
                <div className="header-right">
                    <button className="add-room-btn">
                        <i className="fas fa-plus-circle"></i>
                        Add New Room
                    </button>
                    <button className="bulk-action-btn">
                        <i className="fas fa-tasks"></i>
                        Bulk Actions
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="room-stats">
                <div className="stat-card total">
                    <div className="stat-icon">
                        <i className="fas fa-hotel"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Total Rooms</h3>
                        <p className="stat-number">{stats.total}</p>
                        <span className="stat-trend">All rooms</span>
                    </div>
                </div>
                <div className="stat-card available">
                    <div className="stat-icon">
                        <i className="fas fa-check-circle"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Available</h3>
                        <p className="stat-number">{stats.available}</p>
                        <span className="stat-trend">Ready for booking</span>
                    </div>
                </div>
                <div className="stat-card occupied">
                    <div className="stat-icon">
                        <i className="fas fa-bed"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Occupied</h3>
                        <p className="stat-number">{stats.occupied}</p>
                        <span className="stat-trend">Currently in use</span>
                    </div>
                </div>
                <div className="stat-card booked">
                    <div className="stat-icon">
                        <i className="fas fa-calendar-check"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Booked</h3>
                        <p className="stat-number">{stats.booked}</p>
                        <span className="stat-trend">Upcoming bookings</span>
                    </div>
                </div>
                <div className="stat-card maintenance">
                    <div className="stat-icon">
                        <i className="fas fa-tools"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Maintenance</h3>
                        <p className="stat-number">{stats.maintenance}</p>
                        <span className="stat-trend">Under repair</span>
                    </div>
                </div>
                <div className="stat-card cleaning">
                    <div className="stat-icon">
                        <i className="fas fa-broom"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Cleaning</h3>
                        <p className="stat-number">{stats.cleaning}</p>
                        <span className="stat-trend">In progress</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="room-filters">
                <div className="filter-group">
                    <label>Status:</label>
                    <div className="filter-buttons">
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
                        <button 
                            className={`filter-btn ${activeTab === 'cleaning' ? 'active' : ''}`}
                            onClick={() => setActiveTab('cleaning')}
                        >
                            Cleaning
                        </button>
                    </div>
                </div>
                <div className="filter-group">
                    <label>Floor:</label>
                    <select 
                        className="floor-select"
                        value={selectedFloor}
                        onChange={(e) => setSelectedFloor(e.target.value)}
                    >
                        {floors.map(floor => (
                            <option key={floor} value={floor}>
                                {floor === 'all' ? 'All Floors' : floor}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Rooms Grid */}
            <div className="rooms-grid">
                {filteredRooms.map(room => (
                    <div key={room.id} className="room-card" style={{borderTopColor: getStatusColor(room.status)}}>
                        <div className="room-card-header">
                            <div className="room-number-badge">
                                <i className="fas fa-door-open"></i>
                                Room {room.number}
                            </div>
                            <div className="room-status">
                                {getStatusBadge(room.status)}
                            </div>
                        </div>

                        <div className="room-card-body">
                            <div className="room-details">
                                <div className="detail-item">
                                    <i className="fas fa-layer-group"></i>
                                    <span>{room.floor} Floor</span>
                                </div>
                                <div className="detail-item">
                                    <i className="fas fa-tag"></i>
                                    <span>{room.type}</span>
                                </div>
                                <div className="detail-item">
                                    <i className="fas fa-rupee-sign"></i>
                                    <span>₹{room.price}/night</span>
                                </div>
                                <div className="detail-item">
                                    <i className="fas fa-arrows-alt"></i>
                                    <span>{room.size}</span>
                                </div>
                                <div className="detail-item">
                                    <i className="fas fa-bed"></i>
                                    <span>{room.bedType} Bed</span>
                                </div>
                                <div className="detail-item">
                                    <i className="fas fa-user"></i>
                                    <span>Capacity: {room.capacity} guests</span>
                                </div>
                            </div>

                            <div className="room-amenities">
                                <h4>Amenities</h4>
                                <div className="amenities-list">
                                    {room.amenities.map((amenity, index) => (
                                        <span key={index} className="amenity-tag">
                                            <i className="fas fa-check-circle"></i>
                                            {amenity}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {room.assignedTo && (
                                <div className="assigned-info">
                                    <i className="fas fa-user-check"></i>
                                    <span>Assigned to: <strong>{room.assignedTo}</strong></span>
                                </div>
                            )}

                            {room.status === 'maintenance' && (
                                <div className="maintenance-info">
                                    <i className="fas fa-exclamation-triangle"></i>
                                    <span>{room.maintenanceReason}</span>
                                </div>
                            )}

                            <div className="maintenance-dates">
                                <div className="date-item">
                                    <i className="fas fa-calendar-alt"></i>
                                    <span>Last: {room.lastMaintenance}</span>
                                </div>
                                <div className="date-item">
                                    <i className="fas fa-calendar-check"></i>
                                    <span>Next: {room.nextMaintenance}</span>
                                </div>
                                <div className="date-item">
                                    <i className="fas fa-star"></i>
                                    <span>Cleanliness: {room.cleanliness}</span>
                                </div>
                            </div>
                        </div>

                        <div className="room-card-footer">
                            <button className="action-btn edit" onClick={() => handleEditRoom(room)}>
                                <i className="fas fa-edit"></i>
                                Edit Room
                            </button>
                            <button className="action-btn maintenance" onClick={() => handleMaintenance(room)}>
                                <i className="fas fa-tools"></i>
                                Maintenance
                            </button>
                            <button className="action-btn status">
                                <i className="fas fa-sync-alt"></i>
                                Change Status
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Room Modal */}
            {showEditRoom && selectedRoom && (
                <div className="modal-overlay" onClick={() => setShowEditRoom(false)}>
                    <div className="edit-room-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                <i className="fas fa-edit"></i>
                                Edit Room - {selectedRoom.number}
                            </h3>
                            <button className="close-btn" onClick={() => setShowEditRoom(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <form className="edit-room-form">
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
                                        <option>Suite</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Price per Night (₹)</label>
                                    <input type="number" defaultValue={selectedRoom.price} />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Bed Type</label>
                                    <select defaultValue={selectedRoom.bedType}>
                                        <option>Single</option>
                                        <option>Queen</option>
                                        <option>King</option>
                                        <option>Twin</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Capacity</label>
                                    <input type="number" min="1" max="6" defaultValue={selectedRoom.capacity} />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Room Size</label>
                                <input type="text" defaultValue={selectedRoom.size} />
                            </div>

                            <div className="form-group">
                                <label>Amenities</label>
                                <div className="amenities-checkbox">
                                    {['WiFi', 'TV', 'AC', 'Mini Bar', 'Geyser', 'Balcony', 'Sofa', 'Jacuzzi'].map(amenity => (
                                        <label key={amenity} className="checkbox-label">
                                            <input 
                                                type="checkbox" 
                                                defaultChecked={selectedRoom.amenities.includes(amenity)} 
                                            />
                                            {amenity}
                                        </label>
                                    ))}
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
                                <button type="button" className="cancel-btn" onClick={() => setShowEditRoom(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="save-btn">
                                    <i className="fas fa-save"></i>
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Maintenance Form Modal */}
            {showMaintenanceForm && selectedRoom && (
                <div className="modal-overlay" onClick={() => setShowMaintenanceForm(false)}>
                    <div className="maintenance-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                <i className="fas fa-tools"></i>
                                Maintenance Request - Room {selectedRoom.number}
                            </h3>
                            <button className="close-btn" onClick={() => setShowMaintenanceForm(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <form className="maintenance-form">
                            <div className="form-group">
                                <label>Issue Type *</label>
                                <select>
                                    <option>Plumbing</option>
                                    <option>Electrical</option>
                                    <option>AC/Fan</option>
                                    <option>Furniture</option>
                                    <option>Cleaning</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Priority *</label>
                                <select>
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                    <option value="urgent">Urgent</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Issue Description *</label>
                                <textarea 
                                    rows="4" 
                                    placeholder="Describe the maintenance issue in detail..."
                                    defaultValue={selectedRoom.status === 'maintenance' ? selectedRoom.maintenanceReason : ''}
                                ></textarea>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Assigned To</label>
                                    <select>
                                        <option>Maintenance Team A</option>
                                        <option>Maintenance Team B</option>
                                        <option>Electrician</option>
                                        <option>Plumber</option>
                                        <option>Housekeeping</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Expected Completion</label>
                                    <input type="date" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Estimated Cost (₹)</label>
                                <input type="number" placeholder="If applicable" />
                            </div>

                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={() => setShowMaintenanceForm(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="submit-btn">
                                    <i className="fas fa-check"></i>
                                    Submit Request
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RoomModification;