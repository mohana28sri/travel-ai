import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Plane,
    Home,
    MapPin,
    Compass,
    DollarSign,
    User,
    LogOut,
    Menu,
    X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navItems = [
        { path: '/dashboard', label: 'Dashboard', icon: Home },
        { path: '/trips', label: 'My Trips', icon: MapPin },
        { path: '/discover', label: 'Discover', icon: Compass },
        { path: '/budget', label: 'Budget', icon: DollarSign },
    ];

    const isActive = (path) => location.pathname === path;

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/dashboard" className="navbar-logo">
                    <div className="logo-icon-small">
                        <Plane size={24} strokeWidth={2.5} />
                    </div>
                    <span className="logo-text-nav">GlobalTrotters</span>
                </Link>

                <div className={`navbar-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
                    <div className="navbar-links">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <Icon size={20} />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="navbar-actions">
                        <Link
                            to="/profile"
                            className="user-menu"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <div className="user-avatar">
                                {user?.profilePhotoUrl ? (
                                    <img src={user.profilePhotoUrl} alt={user.fullName} />
                                ) : (
                                    <User size={18} />
                                )}
                            </div>
                            <span className="user-name">{user?.fullName || 'User'}</span>
                        </Link>

                        <button
                            className="logout-btn"
                            onClick={logout}
                            title="Logout"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>

                <button
                    className="mobile-menu-toggle"
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
