import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Plane } from 'lucide-react';
import Button from '../shared/Button';
import './AuthPage.css';

const AuthPage = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        fullName: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!isLogin) {
            if (!formData.fullName) {
                newErrors.fullName = 'Full name is required';
            }

            if (!formData.confirmPassword) {
                newErrors.confirmPassword = 'Please confirm your password';
            } else if (formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = 'Passwords do not match';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            // Simulate successful authentication
            const user = {
                email: formData.email,
                fullName: isLogin ? 'Traveler' : formData.fullName,
            };
            onLogin(user);
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setFormData({
            email: '',
            password: '',
            fullName: '',
            confirmPassword: '',
        });
        setErrors({});
    };

    return (
        <div className="auth-page">
            <div className="auth-background">
                <div className="auth-gradient-orb orb-1"></div>
                <div className="auth-gradient-orb orb-2"></div>
                <div className="auth-gradient-orb orb-3"></div>
            </div>

            <div className="auth-container">
                <div className="auth-card animate-scaleIn">
                    <div className="auth-header">
                        <div className="auth-logo">
                            <div className="logo-icon">
                                <Plane size={32} strokeWidth={2.5} />
                            </div>
                            <h1 className="logo-text">GlobalTrotters</h1>
                        </div>
                        <p className="auth-subtitle">
                            {isLogin ? 'Welcome back, explorer!' : 'Start your journey today'}
                        </p>
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        {!isLogin && (
                            <div className="form-group">
                                <label htmlFor="fullName" className="form-label">
                                    <User size={18} />
                                    <span>Full Name</span>
                                </label>
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className={`form-input ${errors.fullName ? 'input-error' : ''}`}
                                    placeholder="Enter your full name"
                                />
                                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="email" className="form-label">
                                <Mail size={18} />
                                <span>Email</span>
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`form-input ${errors.email ? 'input-error' : ''}`}
                                placeholder="Enter your email"
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="password" className="form-label">
                                <Lock size={18} />
                                <span>Password</span>
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className={`form-input ${errors.password ? 'input-error' : ''}`}
                                placeholder="Enter your password"
                            />
                            {errors.password && <span className="error-message">{errors.password}</span>}
                        </div>

                        {!isLogin && (
                            <div className="form-group">
                                <label htmlFor="confirmPassword" className="form-label">
                                    <Lock size={18} />
                                    <span>Confirm Password</span>
                                </label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className={`form-input ${errors.confirmPassword ? 'input-error' : ''}`}
                                    placeholder="Confirm your password"
                                />
                                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                            </div>
                        )}

                        {isLogin && (
                            <div className="form-extras">
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Remember me</span>
                                </label>
                                <a href="#" className="forgot-password">Forgot password?</a>
                            </div>
                        )}

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            fullWidth
                            icon={<ArrowRight size={20} />}
                            iconPosition="right"
                        >
                            {isLogin ? 'Sign In' : 'Create Account'}
                        </Button>
                    </form>

                    <div className="auth-divider">
                        <span>or</span>
                    </div>

                    <button className="social-btn" type="button">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M19.6 10.2c0-.7-.1-1.4-.2-2h-9.2v3.8h5.2c-.2 1.2-1 2.2-2 2.9v2.5h3.2c1.9-1.7 3-4.3 3-7.2z" />
                            <path d="M10.2 20c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H1.3v2.6C3 17.8 6.3 20 10.2 20z" />
                            <path d="M4.6 12c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V5.4H1.3C.5 6.9 0 8.4 0 10s.5 3.1 1.3 4.6l3.3-2.6z" />
                            <path d="M10.2 4c1.5 0 2.8.5 3.8 1.5l2.9-2.9C15.2 1 13 0 10.2 0 6.3 0 3 2.2 1.3 5.4l3.3 2.6c.8-2.3 3-4 5.6-4z" />
                        </svg>
                        Continue with Google
                    </button>

                    <p className="auth-toggle">
                        {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                        <button type="button" onClick={toggleMode} className="toggle-link">
                            {isLogin ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
