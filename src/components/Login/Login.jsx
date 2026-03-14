import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Login.css';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // Particle animation for background
        createParticles();
    }, []);

    const createParticles = () => {
        const particles = [];
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 5 + 1,
                speedX: Math.random() * 2 - 1,
                speedY: Math.random() * 2 - 1
            });
        }
        return particles;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            if (username && password) {
                console.log('Login attempt:', { username, password, rememberMe });
                setIsLoading(false);
                navigate('/dashboard');
            } else {
                setError('Please enter username and password');
                setIsLoading(false);
            }
        }, 1500);
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="login-page">
            {/* Animated Background */}
            <div className="login-background">
                <div className="gradient-bg"></div>
                <div className="particles">
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className="particle" style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            width: `${Math.random() * 6 + 2}px`,
                            height: `${Math.random() * 6 + 2}px`
                        }}></div>
                    ))}
                </div>
                <div className="floating-shapes">
                    <div className="shape shape1"></div>
                    <div className="shape shape2"></div>
                    <div className="shape shape3"></div>
                    <div className="shape shape4"></div>
                </div>
            </div>

            {/* Login Container */}
            <div className="login-container">
                <div className="login-wrapper">
                    {/* Left Side - Brand Section */}
                    <div className="login-left">
                        <div className="brand-content">
                            <div className="animated-logo">
                                <i className="fas fa-hotel"></i>
                                <span className="logo-text">PRANAU</span>
                            </div>
                            <h1 className="welcome-title">Welcome Back!</h1>
                            <p className="welcome-subtitle">Manage your hotel with elegance and efficiency</p>
                            
                            <div className="feature-list">
                                <div className="feature-item">
                                    <i className="fas fa-check-circle"></i>
                                    <span>Real-time room management</span>
                                </div>
                                <div className="feature-item">
                                    <i className="fas fa-check-circle"></i>
                                    <span>Easy booking system</span>
                                </div>
                                <div className="feature-item">
                                    <i className="fas fa-check-circle"></i>
                                    <span>Income tracking</span>
                                </div>
                                <div className="feature-item">
                                    <i className="fas fa-check-circle"></i>
                                    <span>Guest list management</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="testimonial-card">
                            <i className="fas fa-quote-left"></i>
                            <p>"Best hotel management system I've ever used. Makes work so easy!"</p>
                            <div className="testimonial-author">
                                <img src="https://i.pravatar.cc/40?img=7" alt="author" />
                                <div>
                                    <h4>Rajesh Kumar</h4>
                                    <span>Hotel Manager</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Login Form */}
                    <div className="login-right">
                        <div className="login-form-container">
                            <div className="form-header">
                                <h2>Sign In</h2>
                                <p>Please enter your credentials to continue</p>
                            </div>

                            {error && (
                                <div className="error-message">
                                    <i className="fas fa-exclamation-circle"></i>
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="login-form">
                                <div className="input-group">
                                    <label htmlFor="username">
                                        <i className="fas fa-user"></i>
                                        Username
                                    </label>
                                    <div className="input-wrapper">
                                        <input
                                            type="text"
                                            id="username"
                                            placeholder="Enter your username"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            required
                                            className={error ? 'error' : ''}
                                        />
                                        {username && <i className="fas fa-check-circle input-success"></i>}
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label htmlFor="password">
                                        <i className="fas fa-lock"></i>
                                        Password
                                    </label>
                                    <div className="input-wrapper">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            id="password"
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className={error ? 'error' : ''}
                                        />
                                        <button 
                                            type="button" 
                                            className="password-toggle"
                                            onClick={togglePasswordVisibility}
                                        >
                                            <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                        </button>
                                    </div>
                                </div>

                                <div className="form-options">
                                    <label className="checkbox-container">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                        />
                                        <span className="checkmark"></span>
                                        Remember me
                                    </label>
                                    <a href="#" className="forgot-link">Forgot Password?</a>
                                </div>

                                <button 
                                    type="submit" 
                                    className={`login-submit-btn ${isLoading ? 'loading' : ''}`}
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <i className="fas fa-spinner fa-spin"></i>
                                            Signing in...
                                        </>
                                    ) : (
                                        <>
                                            Sign In
                                            <i className="fas fa-arrow-right"></i>
                                        </>
                                    )}
                                </button>

                                <div className="social-login">
                                    <p>Or continue with</p>
                                    <div className="social-icons">
                                        <button type="button" className="social-btn google">
                                            <i className="fab fa-google"></i>
                                        </button>
                                        <button type="button" className="social-btn facebook">
                                            <i className="fab fa-facebook-f"></i>
                                        </button>
                                        <button type="button" className="social-btn apple">
                                            <i className="fab fa-apple"></i>
                                        </button>
                                    </div>
                                </div>
                            </form>

                            <div className="form-footer">
                                <p>Don't have an account? <a href="#">Contact Admin</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;