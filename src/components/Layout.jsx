import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Layout.css';

const Layout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [showLogoAnimation, setShowLogoAnimation] = useState(true);

    // Check screen size
    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 768;
            setIsMobile(mobile);
            if (mobile) {
                setSidebarOpen(false);
            } else {
                setSidebarOpen(true);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Logo animation timeout
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowLogoAnimation(false);
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const handleNavigation = (path) => {
        navigate(path);
        if (isMobile) {
            setSidebarOpen(false);
        }
    };

    const handleLogout = () => {
        navigate('/login');
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <div className="app-container">
            {/* Animated Logo Overlay */}
            {showLogoAnimation && (
                <div className="sidebar-logo-overlay">
                    <div className="sidebar-logo-container">
                        <div className="sidebar-logo-text">
                            <span className="logo-naushad-side">NAUSHAD</span>
                            <span className="logo-ampersand-side">&</span>
                            <span className="logo-pranav-side">PRANAV</span>
                        </div>
                        <div className="sidebar-logo-subtitle">HOTEL MANAGEMENT</div>
                        <div className="sidebar-logo-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            )}

            {/* Overlay for mobile */}
            {isMobile && sidebarOpen && (
                <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>
            )}

            {/* Sidebar */}
            <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'} ${isMobile ? 'mobile' : ''}`}>
                <div className="sidebar-header">
                    <div className="logo-area">
                        <div className="logo-icon">
                            <i className="fas fa-hotel"></i>
                        </div>
                        <div className="logo-text-container">
                            <span className="logo-naushad-small">Naushad</span>
                            <span className="logo-pranav-small">Pranav</span>
                        </div>
                    </div>
                    <button className="toggle-btn" onClick={toggleSidebar}>
                        <i className={`fas fa-chevron-${sidebarOpen ? 'left' : 'right'}`}></i>
                    </button>
                </div>

                <div className="sidebar-user">
                    <div className="user-avatar">
                        <i className="fas fa-user-circle"></i>
                    </div>
                    <div className="user-info">
                        <span className="user-name">Pranav Bhuwad</span>
                        <span className="user-role">Hotel Manager</span>
                    </div>
                </div>

                <nav className="nav-menu">
                    <div className="nav-section">
                        <span className="nav-section-title">MAIN</span>
                        <div
                            className={`nav-item ${isActive('/dashboard') ? 'active' : ''}`}
                            onClick={() => handleNavigation('/dashboard')}
                        >
                            <div className="nav-icon-wrapper">
                                <i className="fas fa-chart-pie nav-icon"></i>
                            </div>
                            <span className="nav-text">Dashboard</span>
                            {isActive('/dashboard') && <span className="nav-indicator"></span>}
                        </div>
                    </div>

                    <div className="nav-section">
                        <span className="nav-section-title">BOOKINGS</span>
                        <div
                            className={`nav-item ${isActive('/customer-booking') ? 'active' : ''}`}
                            onClick={() => handleNavigation('/customer-booking')}
                        >
                            <div className="nav-icon-wrapper">
                                <i className="fas fa-users nav-icon"></i>
                            </div>
                            <span className="nav-text">Customer Booking</span>
                            {isActive('/customer-booking') && <span className="nav-indicator"></span>}
                        </div>

                        <div
                            className={`nav-item ${isActive('/group-booking') ? 'active' : ''}`}
                            onClick={() => handleNavigation('/group-booking')}
                        >
                            <div className="nav-icon-wrapper">
                                <i className="fas fa-user-friends nav-icon"></i>
                            </div>
                            <span className="nav-text">Group Booking</span>
                            {isActive('/group-booking') && <span className="nav-indicator"></span>}
                        </div>
                    </div>

                    <div className="nav-section">
                        <span className="nav-section-title">MANAGEMENT</span>
                        <div
                            className={`nav-item ${isActive('/room-modification') ? 'active' : ''}`}
                            onClick={() => handleNavigation('/room-modification')}
                        >
                            <div className="nav-icon-wrapper">
                                <i className="fas fa-bed nav-icon"></i>
                            </div>
                            <span className="nav-text">Room Modification</span>
                            {isActive('/room-modification') && <span className="nav-indicator"></span>}
                        </div>

                        <div
                            className={`nav-item ${isActive('/food-modification') ? 'active' : ''}`}
                            onClick={() => handleNavigation('/food-modification')}
                        >
                            <div className="nav-icon-wrapper">
                                <i className="fas fa-utensils nav-icon"></i>
                            </div>
                            <span className="nav-text">Food Modification</span>
                            {isActive('/food-modification') && <span className="nav-indicator"></span>}
                        </div>
                    </div>

                    <div className="nav-section">
                        <span className="nav-section-title">REPORTS</span>
                        <div
                            className={`nav-item ${isActive('/income') ? 'active' : ''}`}
                            onClick={() => handleNavigation('/income')}
                        >
                            <div className="nav-icon-wrapper">
                                <i className="fas fa-rupee-sign nav-icon"></i>
                            </div>
                            <span className="nav-text">Income</span>
                            {isActive('/income') && <span className="nav-indicator"></span>}
                        </div>

                        <div
                            className={`nav-item ${isActive('/guest-list') ? 'active' : ''}`}
                            onClick={() => handleNavigation('/guest-list')}
                        >
                            <div className="nav-icon-wrapper">
                                <i className="fas fa-address-book nav-icon"></i>
                            </div>
                            <span className="nav-text">Guest List</span>
                            {isActive('/guest-list') && <span className="nav-indicator"></span>}
                        </div>
                    </div>
                </nav>

                <div className="sidebar-footer">
                    <div className="sidebar-footer-item">
                        <i className="fas fa-cog"></i>
                        <span>Settings</span>
                    </div>
                    <div className="sidebar-footer-item" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'} ${isMobile ? 'mobile' : ''}`}>
                {children}
            </div>

            {/* Mobile Bottom Navigation */}
            {isMobile && (
                <div className="mobile-bottom-nav">
                    <button className="mobile-menu-btn" onClick={toggleSidebar}>
                        <i className="fas fa-bars"></i>
                    </button>
                    <div className="mobile-title">Naushad-Pranav</div>
                    <button className="mobile-notification">
                        <i className="fas fa-bell"></i>
                        <span className="badge">3</span>
                    </button>
                </div>
            )}
        </div>
    );
};

export default Layout;