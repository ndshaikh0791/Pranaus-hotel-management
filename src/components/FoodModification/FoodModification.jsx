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
            {/* Premium Header */}
            <div className="premium-header">
                <div className="header-gradient"></div>
                <div className="header-content">
                    <div className="header-left">
                        <div className="brand-badge">
                            <span className="brand-naushad">Food</span>
                            <span className="brand-pranav">Beverages</span>
                        </div>
                        <h1 className="welcome-title">
                            <i className="fas fa-utensils"></i>
                            Food Management
                        </h1>
                        <p className="welcome-subtitle">
                            <i className="fas fa-fire"></i>
                            Manage menu, orders & kitchen operations
                        </p>
                    </div>
                    <div className="header-right">
                        <button className="add-item-btn" onClick={() => setShowAddItem(true)}>
                            <i className="fas fa-plus-circle"></i>
                            Add Item
                        </button>
                        <button className="orders-btn">
                            <i className="fas fa-shopping-cart"></i>
                            Orders
                            <span className="badge">{orderStats.pending + orderStats.preparing}</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card total">
                    <div className="stat-icon blue-glow">
                        <i className="fas fa-utensils"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">MENU ITEMS</span>
                        <div className="stat-value">{menuStats.total}</div>
                        <span className="stat-footer">
                            <i className="fas fa-check-circle"></i> {menuStats.available} available
                        </span>
                    </div>
                </div>

                <div className="stat-card popular">
                    <div className="stat-icon orange-glow">
                        <i className="fas fa-star"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">POPULAR</span>
                        <div className="stat-value">{menuStats.popular}</div>
                        <span className="stat-footer positive">
                            <i className="fas fa-arrow-up"></i> 4.5+ rating
                        </span>
                    </div>
                </div>

                <div className="stat-card veg">
                    <div className="stat-icon green-glow">
                        <i className="fas fa-leaf"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">VEG ITEMS</span>
                        <div className="stat-value">{menuStats.veg}</div>
                        <span className="stat-footer">
                            <i className="fas fa-drumstick-bite"></i> {menuStats.nonVeg} Non-Veg
                        </span>
                    </div>
                </div>

                <div className="stat-card orders">
                    <div className="stat-icon purple-glow">
                        <i className="fas fa-shopping-cart"></i>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">ACTIVE ORDERS</span>
                        <div className="stat-value">{orderStats.pending + orderStats.preparing}</div>
                        <span className="stat-footer warning">
                            <i className="fas fa-clock"></i> {orderStats.ready} ready
                        </span>
                    </div>
                </div>
            </div>

            {/* Summary Bar */}
            <div className="summary-bar">
                <div className="summary-item">
                    <span className="summary-label">Today's Orders</span>
                    <span className="summary-value">{orderStats.total}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Preparing</span>
                    <span className="summary-value warning">{orderStats.preparing}</span>
                </div>
                <div className="divider"></div>
                <div className="summary-item">
                    <span className="summary-label">Ready to Serve</span>
                    <span className="summary-value positive">{orderStats.ready}</span>
                </div>
            </div>

            {/* Tabs */}
            <div className="quick-tabs">
                <button 
                    className={`tab-btn ${activeTab === 'menu' ? 'active' : ''}`}
                    onClick={() => setActiveTab('menu')}
                >
                    <i className="fas fa-book-open"></i>
                    Menu
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                    onClick={() => setActiveTab('orders')}
                >
                    <i className="fas fa-truck"></i>
                    Orders
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'kitchen' ? 'active' : ''}`}
                    onClick={() => setActiveTab('kitchen')}
                >
                    <i className="fas fa-fire"></i>
                    Kitchen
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
                <div className="section-container">
                    <div className="section-header">
                        <div className="section-title">
                            <i className="fas fa-book-open"></i>
                            <h2>Menu Items</h2>
                        </div>
                        <div className="section-actions">
                            <div className="filter-group">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                                        onClick={() => setSelectedCategory(cat)}
                                    >
                                        {cat === 'all' ? 'All' : cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="menu-grid">
                        {filteredMenu.map(item => (
                            <div key={item.id} className="menu-card">
                                <div className="menu-card-header">
                                    <div className="menu-icon">{item.image}</div>
                                    <div className="menu-title">
                                        <h3>{item.name}</h3>
                                        <span className="menu-category">{item.category}</span>
                                    </div>
                                    <div className="menu-price-tag">
                                        <span className="price">₹{item.price}</span>
                                        <span className="tax">+{item.tax}%</span>
                                    </div>
                                </div>

                                <div className="menu-card-body">
                                    <p className="menu-desc">{item.description}</p>
                                    
                                    <div className="menu-tags">
                                        {item.tags.map(tag => (
                                            <span key={tag} className={`tag ${tag.toLowerCase()}`}>{tag}</span>
                                        ))}
                                    </div>

                                    <div className="menu-meta">
                                        <div className="meta-item">
                                            <i className="fas fa-clock"></i>
                                            <span>{item.preparationTime}</span>
                                        </div>
                                        <div className="meta-item">
                                            <i className="fas fa-fire"></i>
                                            <span>{item.calories}</span>
                                        </div>
                                        <div className="meta-item">
                                            <i className="fas fa-shopping-cart"></i>
                                            <span>{item.totalOrders}</span>
                                        </div>
                                    </div>

                                    <div className="menu-rating">
                                        <div className="stars">
                                            {getRatingStars(item.rating)}
                                        </div>
                                        <span className="rating-num">{item.rating}</span>
                                    </div>
                                </div>

                                <div className="menu-card-footer">
                                    <button className="action-btn edit" onClick={() => setSelectedItem(item)}>
                                        <i className="fas fa-edit"></i>
                                    </button>
                                    <button className={`action-btn status ${item.available ? 'active' : ''}`}>
                                        <i className={`fas ${item.available ? 'fa-check-circle' : 'fa-times-circle'}`}></i>
                                        {item.available ? 'Available' : 'Out'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
                <div className="section-container">
                    <div className="section-header">
                        <div className="section-title">
                            <i className="fas fa-truck"></i>
                            <h2>Food Orders</h2>
                        </div>
                    </div>

                    <div className="orders-grid">
                        {foodOrders.map(order => (
                            <div key={order.id} className="order-card">
                                <div className="order-card-header">
                                    <div>
                                        <span className="order-id">{order.id}</span>
                                        <span className="order-room">Room {order.roomNo}</span>
                                    </div>
                                    {getStatusBadge(order.status)}
                                </div>

                                <div className="order-guest">
                                    <i className="fas fa-user"></i>
                                    <span>{order.guestName}</span>
                                </div>

                                <div className="order-items-list">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="order-item-row">
                                            <span className="item-name">{item.name}</span>
                                            <span className="item-qty">x{item.quantity}</span>
                                            <span className="item-price">₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-total-row">
                                    <span>Total</span>
                                    <span className="total-amount">₹{order.totalAmount}</span>
                                </div>

                                <div className="order-time-row">
                                    <span><i className="fas fa-clock"></i> {order.orderTime}</span>
                                    <span><i className="fas fa-hourglass-half"></i> {order.deliveryTime}</span>
                                </div>

                                <div className="order-actions">
                                    <button className="action-sm accept">Accept</button>
                                    <button className="action-sm prepare">Prepare</button>
                                    <button className="action-sm view" onClick={() => {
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

            {/* Kitchen Tab */}
            {activeTab === 'kitchen' && (
                <div className="section-container">
                    <div className="section-header">
                        <div className="section-title">
                            <i className="fas fa-fire"></i>
                            <h2>Kitchen Display</h2>
                        </div>
                    </div>

                    <div className="kitchen-grid">
                        <div className="kitchen-col pending">
                            <h4><i className="fas fa-clock"></i> Pending ({orderStats.pending})</h4>
                            {foodOrders.filter(o => o.status === 'pending').map(order => (
                                <div key={order.id} className="kitchen-card">
                                    <div className="kitchen-card-header">
                                        <span className="kitchen-order-id">{order.id}</span>
                                        <span className="kitchen-room">Room {order.roomNo}</span>
                                    </div>
                                    <div className="kitchen-items">
                                        {order.items.map((item, i) => (
                                            <div key={i} className="kitchen-item">
                                                <span>{item.name}</span>
                                                <span>x{item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="kitchen-btn start">Start</button>
                                </div>
                            ))}
                        </div>

                        <div className="kitchen-col preparing">
                            <h4><i className="fas fa-utensils"></i> Preparing ({orderStats.preparing})</h4>
                            {foodOrders.filter(o => o.status === 'preparing').map(order => (
                                <div key={order.id} className="kitchen-card">
                                    <div className="kitchen-card-header">
                                        <span className="kitchen-order-id">{order.id}</span>
                                        <span className="kitchen-room">Room {order.roomNo}</span>
                                    </div>
                                    <div className="kitchen-items">
                                        {order.items.map((item, i) => (
                                            <div key={i} className="kitchen-item">
                                                <span>{item.name}</span>
                                                <span>x{item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="kitchen-btn ready">Ready</button>
                                </div>
                            ))}
                        </div>

                        <div className="kitchen-col ready">
                            <h4><i className="fas fa-check-circle"></i> Ready ({orderStats.ready})</h4>
                            {foodOrders.filter(o => o.status === 'ready').map(order => (
                                <div key={order.id} className="kitchen-card">
                                    <div className="kitchen-card-header">
                                        <span className="kitchen-order-id">{order.id}</span>
                                        <span className="kitchen-room">Room {order.roomNo}</span>
                                    </div>
                                    <div className="kitchen-items">
                                        {order.items.map((item, i) => (
                                            <div key={i} className="kitchen-item">
                                                <span>{item.name}</span>
                                                <span>x{item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="kitchen-btn deliver">Deliver</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Inventory Tab */}
            {activeTab === 'inventory' && (
                <div className="section-container">
                    <div className="section-header">
                        <div className="section-title">
                            <i className="fas fa-boxes"></i>
                            <h2>Kitchen Inventory</h2>
                        </div>
                        <button className="update-btn">
                            <i className="fas fa-sync-alt"></i>
                            Update
                        </button>
                    </div>

                    <div className="inventory-grid">
                        <div className="inventory-card">
                            <h4>Grains & Spices</h4>
                            <div className="inventory-item">
                                <span>Rice</span>
                                <span className="stock">25 kg</span>
                                <span className="stock-status good">Good</span>
                            </div>
                            <div className="inventory-item">
                                <span>Wheat Flour</span>
                                <span className="stock">15 kg</span>
                                <span className="stock-status low">Low</span>
                            </div>
                        </div>

                        <div className="inventory-card">
                            <h4>Vegetables</h4>
                            <div className="inventory-item">
                                <span>Onions</span>
                                <span className="stock">10 kg</span>
                                <span className="stock-status good">Good</span>
                            </div>
                            <div className="inventory-item">
                                <span>Tomatoes</span>
                                <span className="stock">8 kg</span>
                                <span className="stock-status low">Low</span>
                            </div>
                        </div>

                        <div className="inventory-card">
                            <h4>Dairy</h4>
                            <div className="inventory-item">
                                <span>Milk</span>
                                <span className="stock">15 L</span>
                                <span className="stock-status good">Good</span>
                            </div>
                            <div className="inventory-item">
                                <span>Butter</span>
                                <span className="stock">3 kg</span>
                                <span className="stock-status critical">Critical</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Item Modal */}
            {showAddItem && (
                <div className="modal-overlay" onClick={() => setShowAddItem(false)}>
                    <div className="modal-premium" onClick={e => e.stopPropagation()}>
                        <div className="modal-header-premium">
                            <h3>
                                <i className="fas fa-plus-circle"></i>
                                Add Menu Item
                            </h3>
                            <button className="close-btn-premium" onClick={() => setShowAddItem(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="modal-body">
                            <form className="modal-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Item Name</label>
                                        <input type="text" placeholder="Enter item name" />
                                    </div>
                                    <div className="form-group">
                                        <label>Category</label>
                                        <select>
                                            <option>Main Course</option>
                                            <option>Rice</option>
                                            <option>Bread</option>
                                            <option>Dessert</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Price (₹)</label>
                                        <input type="number" placeholder="Enter price" />
                                    </div>
                                    <div className="form-group">
                                        <label>Tax (%)</label>
                                        <input type="number" defaultValue="18" />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea rows="3" placeholder="Describe the dish..."></textarea>
                                </div>

                                <div className="form-actions">
                                    <button type="button" className="cancel-btn">Cancel</button>
                                    <button type="submit" className="submit-btn">Add Item</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Order Details Modal */}
            {showOrderDetails && selectedOrder && (
                <div className="modal-overlay" onClick={() => setShowOrderDetails(false)}>
                    <div className="modal-premium" onClick={e => e.stopPropagation()}>
                        <div className="modal-header-premium">
                            <h3>
                                <i className="fas fa-receipt"></i>
                                Order Details
                            </h3>
                            <button className="close-btn-premium" onClick={() => setShowOrderDetails(false)}>
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="modal-body">
                            <div className="order-detail-row">
                                <span>Order ID:</span>
                                <strong>{selectedOrder.id}</strong>
                            </div>
                            <div className="order-detail-row">
                                <span>Guest:</span>
                                <strong>{selectedOrder.guestName}</strong>
                            </div>
                            <div className="order-detail-row">
                                <span>Room:</span>
                                <strong>{selectedOrder.roomNo}</strong>
                            </div>

                            <h4>Items</h4>
                            {selectedOrder.items.map((item, idx) => (
                                <div key={idx} className="order-detail-item">
                                    <span>{item.name}</span>
                                    <span>x{item.quantity}</span>
                                    <span>₹{item.price * item.quantity}</span>
                                </div>
                            ))}

                            <div className="order-total-display">
                                <span>Total</span>
                                <span className="total">₹{selectedOrder.totalAmount}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FoodModification;