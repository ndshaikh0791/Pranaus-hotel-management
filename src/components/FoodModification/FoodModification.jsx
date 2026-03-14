import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './FoodModification.css';

const FoodModification = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('menu');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showAddItem, setShowAddItem] = useState(false);
    const [showOrderDetails, setShowOrderDetails] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);

    // Sample menu data
    const menuItems = [
        {
            id: 1,
            name: 'Butter Chicken',
            category: 'Main Course',
            cuisine: 'North Indian',
            price: 350,
            tax: 18,
            available: true,
            preparationTime: '25 min',
            calories: '650 kcal',
            rating: 4.5,
            totalOrders: 245,
            image: '🍗',
            description: 'Tender chicken in creamy tomato gravy',
            ingredients: ['Chicken', 'Butter', 'Cream', 'Spices'],
            tags: ['Popular', 'Non-Veg']
        },
        {
            id: 2,
            name: 'Paneer Butter Masala',
            category: 'Main Course',
            cuisine: 'North Indian',
            price: 280,
            tax: 18,
            available: true,
            preparationTime: '20 min',
            calories: '450 kcal',
            rating: 4.3,
            totalOrders: 189,
            image: '🧀',
            description: 'Cottage cheese in rich tomato gravy',
            ingredients: ['Paneer', 'Butter', 'Cream', 'Spices'],
            tags: ['Popular', 'Veg']
        },
        {
            id: 3,
            name: 'Veg Biryani',
            category: 'Rice',
            cuisine: 'Hyderabadi',
            price: 220,
            tax: 18,
            available: true,
            preparationTime: '30 min',
            calories: '550 kcal',
            rating: 4.2,
            totalOrders: 156,
            image: '🍚',
            description: 'Fragrant rice with mixed vegetables',
            ingredients: ['Rice', 'Vegetables', 'Spices', 'Saffron'],
            tags: ['Veg', 'Spicy']
        },
        {
            id: 4,
            name: 'Chicken Biryani',
            category: 'Rice',
            cuisine: 'Hyderabadi',
            price: 320,
            tax: 18,
            available: true,
            preparationTime: '35 min',
            calories: '700 kcal',
            rating: 4.7,
            totalOrders: 312,
            image: '🍛',
            description: 'Spiced rice with tender chicken',
            ingredients: ['Rice', 'Chicken', 'Spices', 'Saffron'],
            tags: ['Popular', 'Non-Veg', 'Spicy']
        },
        {
            id: 5,
            name: 'Garlic Naan',
            category: 'Bread',
            cuisine: 'North Indian',
            price: 60,
            tax: 5,
            available: true,
            preparationTime: '10 min',
            calories: '180 kcal',
            rating: 4.4,
            totalOrders: 423,
            image: '🫓',
            description: 'Leavened bread with garlic butter',
            ingredients: ['Flour', 'Garlic', 'Butter'],
            tags: ['Veg']
        },
        {
            id: 6,
            name: 'Dal Makhani',
            category: 'Main Course',
            cuisine: 'North Indian',
            price: 200,
            tax: 18,
            available: true,
            preparationTime: '20 min',
            calories: '320 kcal',
            rating: 4.3,
            totalOrders: 178,
            image: '🥘',
            description: 'Creamy black lentils',
            ingredients: ['Black lentils', 'Butter', 'Cream'],
            tags: ['Veg', 'Popular']
        },
        {
            id: 7,
            name: 'Gulab Jamun',
            category: 'Dessert',
            cuisine: 'Indian',
            price: 120,
            tax: 5,
            available: true,
            preparationTime: '15 min',
            calories: '350 kcal',
            rating: 4.8,
            totalOrders: 267,
            image: '🍡',
            description: 'Fried milk solids in sugar syrup',
            ingredients: ['Milk solids', 'Sugar', 'Cardamom'],
            tags: ['Veg', 'Dessert']
        },
        {
            id: 8,
            name: 'Masala Chai',
            category: 'Beverages',
            cuisine: 'Indian',
            price: 40,
            tax: 5,
            available: true,
            preparationTime: '5 min',
            calories: '80 kcal',
            rating: 4.5,
            totalOrders: 389,
            image: '☕',
            description: 'Spiced Indian tea',
            ingredients: ['Tea', 'Milk', 'Spices'],
            tags: ['Veg', 'Beverage']
        }
    ];

    // Sample orders data
    const foodOrders = [
        {
            id: 'ORD001',
            roomNo: '204',
            guestName: 'Rahul Sharma',
            items: [
                { name: 'Butter Chicken', quantity: 2, price: 350 },
                { name: 'Garlic Naan', quantity: 4, price: 60 },
                { name: 'Gulab Jamun', quantity: 2, price: 120 }
            ],
            totalAmount: 1180,
            status: 'preparing',
            orderTime: '7:30 PM',
            deliveryTime: '7:55 PM',
            specialInstructions: 'Extra spicy, Less oil'
        },
        {
            id: 'ORD002',
            roomNo: '105',
            guestName: 'Priya Patel',
            items: [
                { name: 'Paneer Butter Masala', quantity: 1, price: 280 },
                { name: 'Veg Biryani', quantity: 1, price: 220 },
                { name: 'Masala Chai', quantity: 2, price: 40 }
            ],
            totalAmount: 580,
            status: 'ready',
            orderTime: '7:15 PM',
            deliveryTime: '7:40 PM',
            specialInstructions: 'No onion garlic'
        },
        {
            id: 'ORD003',
            roomNo: '301',
            guestName: 'Amit Kumar',
            items: [
                { name: 'Chicken Biryani', quantity: 2, price: 320 },
                { name: 'Dal Makhani', quantity: 1, price: 200 },
                { name: 'Garlic Naan', quantity: 3, price: 60 }
            ],
            totalAmount: 1020,
            status: 'delivered',
            orderTime: '6:45 PM',
            deliveryTime: '7:15 PM',
            specialInstructions: 'Packed for dinner'
        },
        {
            id: 'ORD004',
            roomNo: '405',
            guestName: 'Sneha Reddy',
            items: [
                { name: 'Butter Chicken', quantity: 1, price: 350 },
                { name: 'Gulab Jamun', quantity: 3, price: 120 }
            ],
            totalAmount: 590,
            status: 'pending',
            orderTime: '7:45 PM',
            deliveryTime: '8:15 PM',
            specialInstructions: 'Call before delivery'
        }
    ];

    const categories = ['all', 'Main Course', 'Rice', 'Bread', 'Dessert', 'Beverages'];
    const cuisines = ['all', 'North Indian', 'Hyderabadi', 'South Indian', 'Chinese'];

    const getStatusBadge = (status) => {
        switch(status) {
            case 'pending':
                return <span className="status-badge pending"><i className="fas fa-clock"></i> Pending</span>;
            case 'preparing':
                return <span className="status-badge preparing"><i className="fas fa-utensils"></i> Preparing</span>;
            case 'ready':
                return <span className="status-badge ready"><i className="fas fa-check-circle"></i> Ready</span>;
            case 'delivered':
                return <span className="status-badge delivered"><i className="fas fa-check-double"></i> Delivered</span>;
            default:
                return <span className="status-badge">{status}</span>;
        }
    };

    const getRatingStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars.push(<i key={i} className="fas fa-star"></i>);
            } else if (i - 0.5 <= rating) {
                stars.push(<i key={i} className="fas fa-star-half-alt"></i>);
            } else {
                stars.push(<i key={i} className="far fa-star"></i>);
            }
        }
        return stars;
    };

    const menuStats = {
        total: menuItems.length,
        available: menuItems.filter(i => i.available).length,
        popular: menuItems.filter(i => i.rating >= 4.5).length,
        veg: menuItems.filter(i => i.tags.includes('Veg')).length,
        nonVeg: menuItems.filter(i => i.tags.includes('Non-Veg')).length
    };

    const orderStats = {
        total: foodOrders.length,
        pending: foodOrders.filter(o => o.status === 'pending').length,
        preparing: foodOrders.filter(o => o.status === 'preparing').length,
        ready: foodOrders.filter(o => o.status === 'ready').length,
        delivered: foodOrders.filter(o => o.status === 'delivered').length
    };

    const filteredMenu = menuItems.filter(item => {
        if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
        return true;
    });

    return (
        <div className="foodmodification-container">
            {/* Header */}
            <div className="foodmodification-header">
                <div className="header-left">
                    <h1>
                        <i className="fas fa-utensils"></i>
                        Food & Beverages
                    </h1>
                    <p>Manage menu, food orders, and restaurant operations</p>
                </div>
                <div className="header-right">
                    <button className="add-item-btn" onClick={() => setShowAddItem(true)}>
                        <i className="fas fa-plus-circle"></i>
                        Add Menu Item
                    </button>
                    <button className="orders-btn">
                        <i className="fas fa-shopping-cart"></i>
                        Current Orders
                        <span className="badge">{orderStats.pending + orderStats.preparing}</span>
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="food-stats">
                <div className="stat-card total">
                    <div className="stat-icon">
                        <i className="fas fa-utensils"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Menu Items</h3>
                        <p className="stat-number">{menuStats.total}</p>
                        <span className="stat-trend">{menuStats.available} available</span>
                    </div>
                </div>
                <div className="stat-card popular">
                    <div className="stat-icon">
                        <i className="fas fa-star"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Popular Items</h3>
                        <p className="stat-number">{menuStats.popular}</p>
                        <span className="stat-trend">Rating 4.5+</span>
                    </div>
                </div>
                <div className="stat-card veg">
                    <div className="stat-icon">
                        <i className="fas fa-leaf"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Veg Items</h3>
                        <p className="stat-number">{menuStats.veg}</p>
                        <span className="stat-trend">{menuStats.nonVeg} Non-Veg</span>
                    </div>
                </div>
                <div className="stat-card orders">
                    <div className="stat-icon">
                        <i className="fas fa-shopping-cart"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Active Orders</h3>
                        <p className="stat-number">{orderStats.pending + orderStats.preparing}</p>
                        <span className="stat-trend">{orderStats.ready} ready</span>
                    </div>
                </div>
                <div className="stat-card completed">
                    <div className="stat-icon">
                        <i className="fas fa-check-circle"></i>
                    </div>
                    <div className="stat-info">
                        <h3>Completed</h3>
                        <p className="stat-number">{orderStats.delivered}</p>
                        <span className="stat-trend">Today</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="food-tabs">
                <button 
                    className={`tab-btn ${activeTab === 'menu' ? 'active' : ''}`}
                    onClick={() => setActiveTab('menu')}
                >
                    <i className="fas fa-book-open"></i>
                    Menu Management
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                    onClick={() => setActiveTab('orders')}
                >
                    <i className="fas fa-truck"></i>
                    Food Orders
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'kitchen' ? 'active' : ''}`}
                    onClick={() => setActiveTab('kitchen')}
                >
                    <i className="fas fa-fire"></i>
                    Kitchen Display
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'inventory' ? 'active' : ''}`}
                    onClick={() => setActiveTab('inventory')}
                >
                    <i className="fas fa-boxes"></i>
                    Inventory
                </button>
            </div>

            {/* Menu Tab */}
            {activeTab === 'menu' && (
                <div className="menu-section">
                    <div className="menu-filters">
                        <div className="filter-group">
                            <label>Category:</label>
                            <div className="filter-buttons">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                                        onClick={() => setSelectedCategory(cat)}
                                    >
                                        {cat === 'all' ? 'All' : cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="search-box">
                            <i className="fas fa-search"></i>
                            <input type="text" placeholder="Search menu items..." />
                        </div>
                    </div>

                    <div className="menu-grid">
                        {filteredMenu.map(item => (
                            <div key={item.id} className="menu-card">
                                <div className="menu-card-header">
                                    <div className="menu-image">{item.image}</div>
                                    <div className="menu-info">
                                        <h3>{item.name}</h3>
                                        <p className="menu-category">{item.category} • {item.cuisine}</p>
                                    </div>
                                    <div className="menu-price">
                                        <span className="price">₹{item.price}</span>
                                        <span className="tax">+{item.tax}% GST</span>
                                    </div>
                                </div>

                                <div className="menu-card-body">
                                    <p className="menu-description">{item.description}</p>
                                    
                                    <div className="menu-tags">
                                        {item.tags.map(tag => (
                                            <span key={tag} className={`tag ${tag.toLowerCase()}`}>{tag}</span>
                                        ))}
                                    </div>

                                    <div className="menu-details">
                                        <div className="detail-item">
                                            <i className="fas fa-clock"></i>
                                            <span>{item.preparationTime}</span>
                                        </div>
                                        <div className="detail-item">
                                            <i className="fas fa-fire"></i>
                                            <span>{item.calories}</span>
                                        </div>
                                        <div className="detail-item">
                                            <i className="fas fa-shopping-cart"></i>
                                            <span>{item.totalOrders} orders</span>
                                        </div>
                                    </div>

                                    <div className="menu-rating">
                                        <div className="stars">
                                            {getRatingStars(item.rating)}
                                        </div>
                                        <span className="rating-value">{item.rating}</span>
                                    </div>

                                    <div className="ingredients">
                                        <h4>Ingredients:</h4>
                                        <p>{item.ingredients.join(', ')}</p>
                                    </div>
                                </div>

                                <div className="menu-card-footer">
                                    <button className="action-btn edit" onClick={() => setSelectedItem(item)}>
                                        <i className="fas fa-edit"></i>
                                        Edit
                                    </button>
                                    <button className="action-btn availability">
                                        <i className={`fas ${item.available ? 'fa-check-circle' : 'fa-times-circle'}`}></i>
                                        {item.available ? 'Available' : 'Unavailable'}
                                    </button>
                                    <button className="action-btn delete">
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
                <div className="orders-section">
                    <div className="orders-header">
                        <h3>Active Food Orders</h3>
                        <div className="order-filters">
                            <button className="filter-btn active">All</button>
                            <button className="filter-btn">Pending</button>
                            <button className="filter-btn">Preparing</button>
                            <button className="filter-btn">Ready</button>
                            <button className="filter-btn">Delivered</button>
                        </div>
                    </div>

                    <div className="orders-grid">
                        {foodOrders.map(order => (
                            <div key={order.id} className="order-card">
                                <div className="order-card-header">
                                    <div className="order-id">
                                        <span className="id">{order.id}</span>
                                        <span className="room">Room {order.roomNo}</span>
                                    </div>
                                    {getStatusBadge(order.status)}
                                </div>

                                <div className="order-guest">
                                    <i className="fas fa-user"></i>
                                    <span>{order.guestName}</span>
                                </div>

                                <div className="order-items">
                                    <h4>Order Items:</h4>
                                    {order.items.map((item, index) => (
                                        <div key={index} className="order-item">
                                            <span className="item-name">{item.name}</span>
                                            <span className="item-qty">x{item.quantity}</span>
                                            <span className="item-price">₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-total">
                                    <span>Total Amount:</span>
                                    <span className="total-price">₹{order.totalAmount}</span>
                                </div>

                                <div className="order-timing">
                                    <div className="time">
                                        <i className="fas fa-clock"></i>
                                        <span>Ordered: {order.orderTime}</span>
                                    </div>
                                    <div className="time">
                                        <i className="fas fa-hourglass-half"></i>
                                        <span>ETA: {order.deliveryTime}</span>
                                    </div>
                                </div>

                                {order.specialInstructions && (
                                    <div className="special-instructions">
                                        <i className="fas fa-info-circle"></i>
                                        <span>{order.specialInstructions}</span>
                                    </div>
                                )}

                                <div className="order-card-footer">
                                    <button className="action-btn accept">Accept</button>
                                    <button className="action-btn prepare">Start Preparing</button>
                                    <button className="action-btn ready">Mark Ready</button>
                                    <button className="action-btn view" onClick={() => {
                                        setSelectedOrder(order);
                                        setShowOrderDetails(true);
                                    }}>
                                        <i className="fas fa-eye"></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Kitchen Display Tab */}
            {activeTab === 'kitchen' && (
                <div className="kitchen-section">
                    <div className="kitchen-header">
                        <h3>Kitchen Display System</h3>
                        <div className="kitchen-stats">
                            <div className="stat">
                                <span className="label">Pending:</span>
                                <span className="value">{orderStats.pending}</span>
                            </div>
                            <div className="stat">
                                <span className="label">Preparing:</span>
                                <span className="value">{orderStats.preparing}</span>
                            </div>
                            <div className="stat">
                                <span className="label">Ready:</span>
                                <span className="value">{orderStats.ready}</span>
                            </div>
                        </div>
                    </div>

                    <div className="kitchen-grid">
                        <div className="kitchen-column pending">
                            <h4><i className="fas fa-clock"></i> Pending</h4>
                            {foodOrders.filter(o => o.status === 'pending').map(order => (
                                <div key={order.id} className="kitchen-card">
                                    <div className="card-header">
                                        <span className="order-id">{order.id}</span>
                                        <span className="room">Room {order.roomNo}</span>
                                    </div>
                                    <div className="order-time">{order.orderTime}</div>
                                    <div className="kitchen-items">
                                        {order.items.map((item, i) => (
                                            <div key={i} className="kitchen-item">
                                                <span>{item.name}</span>
                                                <span>x{item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="start-btn">Start Preparing</button>
                                </div>
                            ))}
                        </div>

                        <div className="kitchen-column preparing">
                            <h4><i className="fas fa-utensils"></i> Preparing</h4>
                            {foodOrders.filter(o => o.status === 'preparing').map(order => (
                                <div key={order.id} className="kitchen-card">
                                    <div className="card-header">
                                        <span className="order-id">{order.id}</span>
                                        <span className="room">Room {order.roomNo}</span>
                                    </div>
                                    <div className="order-time">Started: {order.orderTime}</div>
                                    <div className="kitchen-items">
                                        {order.items.map((item, i) => (
                                            <div key={i} className="kitchen-item">
                                                <span>{item.name}</span>
                                                <span>x{item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="ready-btn">Mark Ready</button>
                                </div>
                            ))}
                        </div>

                        <div className="kitchen-column ready">
                            <h4><i className="fas fa-check-circle"></i> Ready</h4>
                            {foodOrders.filter(o => o.status === 'ready').map(order => (
                                <div key={order.id} className="kitchen-card">
                                    <div className="card-header">
                                        <span className="order-id">{order.id}</span>
                                        <span className="room">Room {order.roomNo}</span>
                                    </div>
                                    <div className="order-time">Ready since: {order.deliveryTime}</div>
                                    <div className="kitchen-items">
                                        {order.items.map((item, i) => (
                                            <div key={i} className="kitchen-item">
                                                <span>{item.name}</span>
                                                <span>x{item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="deliver-btn">Mark Delivered</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Inventory Tab */}
            {activeTab === 'inventory' && (
                <div className="inventory-section">
                    <div className="inventory-header">
                        <h3>Kitchen Inventory</h3>
                        <button className="update-stock-btn">
                            <i className="fas fa-sync-alt"></i>
                            Update Stock
                        </button>
                    </div>

                    <div className="inventory-grid">
                        <div className="inventory-card">
                            <h4>Grains & Spices</h4>
                            <div className="inventory-item">
                                <span>Rice</span>
                                <span className="stock">25 kg</span>
                                <span className="status low">Low</span>
                            </div>
                            <div className="inventory-item">
                                <span>Wheat Flour</span>
                                <span className="stock">15 kg</span>
                                <span className="status critical">Critical</span>
                            </div>
                            <div className="inventory-item">
                                <span>Spices Mix</span>
                                <span className="stock">5 kg</span>
                                <span className="status good">Good</span>
                            </div>
                        </div>

                        <div className="inventory-card">
                            <h4>Vegetables</h4>
                            <div className="inventory-item">
                                <span>Onions</span>
                                <span className="stock">10 kg</span>
                                <span className="status good">Good</span>
                            </div>
                            <div className="inventory-item">
                                <span>Tomatoes</span>
                                <span className="stock">8 kg</span>
                                <span className="status low">Low</span>
                            </div>
                            <div className="inventory-item">
                                <span>Potatoes</span>
                                <span className="stock">20 kg</span>
                                <span className="status good">Good</span>
                            </div>
                        </div>

                        <div className="inventory-card">
                            <h4>Dairy Products</h4>
                            <div className="inventory-item">
                                <span>Milk</span>
                                <span className="stock">15 L</span>
                                <span className="status good">Good</span>
                            </div>
                            <div className="inventory-item">
                                <span>Butter</span>
                                <span className="stock">3 kg</span>
                                <span className="status low">Low</span>
                            </div>
                            <div className="inventory-item">
                                <span>Paneer</span>
                                <span className="stock">4 kg</span>
                                <span className="status good">Good</span>
                            </div>
                        </div>

                        <div className="inventory-card">
                            <h4>Meat & Seafood</h4>
                            <div className="inventory-item">
                                <span>Chicken</span>
                                <span className="stock">12 kg</span>
                                <span className="status good">Good</span>
                            </div>
                            <div className="inventory-item">
                                <span>Fish</span>
                                <span className="stock">5 kg</span>
                                <span className="status low">Low</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Add/Edit Menu Item Modal */}
            {showAddItem && (
                <div className="modal-overlay" onClick={() => setShowAddItem(false)}>
                    <div className="menu-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                <i className="fas fa-plus-circle"></i>
                                Add Menu Item
                            </h3>
                            <button className="close-btn" onClick={() => setShowAddItem(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <form className="menu-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Item Name *</label>
                                    <input type="text" placeholder="Enter item name" />
                                </div>
                                <div className="form-group">
                                    <label>Category *</label>
                                    <select>
                                        <option>Main Course</option>
                                        <option>Rice</option>
                                        <option>Bread</option>
                                        <option>Dessert</option>
                                        <option>Beverages</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Cuisine</label>
                                    <select>
                                        <option>North Indian</option>
                                        <option>South Indian</option>
                                        <option>Hyderabadi</option>
                                        <option>Chinese</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Price (₹) *</label>
                                    <input type="number" placeholder="Enter price" />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Tax (%)</label>
                                    <input type="number" placeholder="GST rate" defaultValue="18" />
                                </div>
                                <div className="form-group">
                                    <label>Preparation Time</label>
                                    <input type="text" placeholder="e.g., 20 min" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <textarea rows="3" placeholder="Describe the dish..."></textarea>
                            </div>

                            <div className="form-group">
                                <label>Ingredients (comma separated)</label>
                                <input type="text" placeholder="e.g., Chicken, Butter, Spices" />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Calories</label>
                                    <input type="text" placeholder="e.g., 450 kcal" />
                                </div>
                                <div className="form-group">
                                    <label>Tags</label>
                                    <select multiple>
                                        <option>Veg</option>
                                        <option>Non-Veg</option>
                                        <option>Popular</option>
                                        <option>Spicy</option>
                                        <option>Dessert</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={() => setShowAddItem(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="submit-btn">
                                    <i className="fas fa-check"></i>
                                    Add Item
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Order Details Modal */}
            {showOrderDetails && selectedOrder && (
                <div className="modal-overlay" onClick={() => setShowOrderDetails(false)}>
                    <div className="order-details-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                <i className="fas fa-receipt"></i>
                                Order Details - {selectedOrder.id}
                            </h3>
                            <button className="close-btn" onClick={() => setShowOrderDetails(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="order-details-content">
                            <div className="order-info">
                                <div className="info-row">
                                    <span className="label">Guest:</span>
                                    <span className="value">{selectedOrder.guestName}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label">Room:</span>
                                    <span className="value">{selectedOrder.roomNo}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label">Order Time:</span>
                                    <span className="value">{selectedOrder.orderTime}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label">Status:</span>
                                    <span className="value">{getStatusBadge(selectedOrder.status)}</span>
                                </div>
                            </div>

                            <h4>Order Items</h4>
                            <table className="order-items-table">
                                <thead>
                                    <tr>
                                        <th>Item</th>
                                        <th>Qty</th>
                                        <th>Price</th>
                                        <th>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {selectedOrder.items.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.name}</td>
                                            <td>{item.quantity}</td>
                                            <td>₹{item.price}</td>
                                            <td>₹{item.price * item.quantity}</td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <td colSpan="3" className="total-label">Total Amount</td>
                                        <td className="total-value">₹{selectedOrder.totalAmount}</td>
                                    </tr>
                                </tfoot>
                            </table>

                            {selectedOrder.specialInstructions && (
                                <div className="special-notes">
                                    <h4>Special Instructions:</h4>
                                    <p>{selectedOrder.specialInstructions}</p>
                                </div>
                            )}

                            <div className="modal-actions">
                                <button className="action-btn print">
                                    <i className="fas fa-print"></i>
                                    Print Bill
                                </button>
                                <button className="action-btn status">
                                    <i className="fas fa-sync-alt"></i>
                                    Update Status
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FoodModification;