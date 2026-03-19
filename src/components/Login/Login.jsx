import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Login.css';

const Login = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Premium hotel images - black and white effect
    const hotelImages = [
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=90',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=90',
        'https://images.unsplash.com/photo-1582719478256-c89c5e6c5c7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=90',
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=90'
    ];
    
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Auto-rotate background images
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % hotelImages.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        setTimeout(() => {
            if (name && email && password) {
                console.log('Login attempt:', { name, email, password });
                setIsLoading(false);
                navigate('/dashboard');
            } else {
                setError('Please fill in all fields');
                setIsLoading(false);
            }
        }, 1500);
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="hotel-login-page">
            {/* Background Image Carousel - Black & White Effect */}
            <div className="background-carousel">
                {hotelImages.map((img, index) => (
                    <div
                        key={index}
                        className={`carousel-slide ${index === currentImageIndex ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${img})` }}
                    ></div>
                ))}
                <div className="bw-overlay"></div>
            </div>

            {/* Login Container */}
            <div className="hotel-login-container">
                <div className="hotel-login-card">
                    {/* Left Side - Brand Section with Premium Logo */}
                    <div className="hotel-brand-section">
                        <div className="premium-logo-container">
                            <div className="logo-line"></div>
                            <div className="logo-text-stack">
                                <span className="logo-naushad-stack">NAUSHAD</span>
                                <span className="logo-ampersand-stack">&</span>
                                <span className="logo-pranav-stack">PRANAV</span>
                            </div>
                            <div className="logo-line"></div>
                        </div>
                        
                        <div className="brand-message">
                            <h2>Welcome to Luxury</h2>
                            <p>Experience the finest hospitality management system</p>
                        </div>
                        
                        <div className="hotel-stats">
                            <div className="stat-item">
                                <span className="stat-number">500+</span>
                                <span className="stat-label">ROOMS</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">1000+</span>
                                <span className="stat-label">GUESTS</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">24/7</span>
                                <span className="stat-label">SUPPORT</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Ultra Compact Sign Up Form */}
                    <div className="hotel-form-section">
                        <div className="form-header-compact">
                            <h4>Your gateway to unforgettable stays</h4>
                        </div>

                        {error && (
                            <div className="error-message-compact">
                                <i className="fas fa-exclamation-circle"></i>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="hotel-form-compact">
                            <div className="input-group-compact">
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="input-group-compact">
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="input-group-compact">
                                <div className="password-wrapper-compact">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <button 
                                        type="button" 
                                        className="password-toggle-compact"
                                        onClick={togglePasswordVisibility}
                                    >
                                        <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                    </button>
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                className={`submit-btn-compact ${isLoading ? 'loading' : ''}`}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin"></i>
                                        Signing Up...
                                    </>
                                ) : (
                                    'Sign Up'
                                )}
                                <i className="fas fa-arrow-right btn-arrow"></i>
                            </button>

                            <p className="login-link-compact">
                                Already have account? <a href="#">Log in</a>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;