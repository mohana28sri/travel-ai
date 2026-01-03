import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Plus,
    MapPin,
    Calendar,
    DollarSign,
    TrendingUp,
    Plane,
    Clock
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { mockTrips, getPopularCities } from '../../data/mockData';
import { format } from 'date-fns';
import Card from '../shared/Card';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import CreateTripForm from '../trips/CreateTripForm';
import './Dashboard.css';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [trips, setTrips] = useState(mockTrips);

    const popularCities = getPopularCities(6);
    const currentHour = new Date().getHours();
    const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';

    const upcomingTrips = trips.filter(trip => new Date(trip.startDate) >= new Date());
    const pastTrips = trips.filter(trip => new Date(trip.startDate) < new Date());

    const handleCreateTrip = (tripData) => {
        const newTrip = {
            ...tripData,
            id: Date.now().toString(),
            userId: user.id,
            createdAt: new Date(),
        };
        setTrips([...trips, newTrip]);
        setIsCreateModalOpen(false);
        // Navigate to trip detail page
        navigate(`/trips/${newTrip.id}`);
    };

    return (
        <div className="dashboard">
            <div className="dashboard-container">
                {/* Welcome Section */}
                <section className="welcome-section animate-fadeIn">
                    <div className="welcome-content">
                        <h1 className="welcome-title">
                            {greeting}, {user?.fullName?.split(' ')[0] || 'Traveler'}! ✈️
                        </h1>
                        <p className="welcome-subtitle">
                            Ready to plan your next adventure? The world is waiting.
                        </p>
                    </div>
                    <Button
                        variant="primary"
                        size="lg"
                        icon={<Plus size={20} />}
                        onClick={() => setIsCreateModalOpen(true)}
                    >
                        Plan New Trip
                    </Button>
                </section>

                {/* Stats Cards */}
                <div className="stats-grid">
                    <Card variant="elevated" className="stat-card stat-card-primary">
                        <div className="stat-icon">
                            <MapPin size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{trips.length}</div>
                            <div className="stat-label">Total Trips</div>
                        </div>
                    </Card>

                    <Card variant="elevated" className="stat-card stat-card-secondary">
                        <div className="stat-icon">
                            <Plane size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{upcomingTrips.length}</div>
                            <div className="stat-label">Upcoming</div>
                        </div>
                    </Card>

                    <Card variant="elevated" className="stat-card stat-card-accent">
                        <div className="stat-icon">
                            <Clock size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{pastTrips.length}</div>
                            <div className="stat-label">Completed</div>
                        </div>
                    </Card>

                    <Card variant="elevated" className="stat-card stat-card-success">
                        <div className="stat-icon">
                            <DollarSign size={24} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">
                                ₹{trips.reduce((sum, trip) => sum + (trip.totalBudget || 0), 0).toLocaleString()}
                            </div>
                            <div className="stat-label">Total Budget</div>
                        </div>
                    </Card>
                </div>

                {/* Upcoming Trips */}
                {upcomingTrips.length > 0 && (
                    <section className="trips-section">
                        <div className="section-header">
                            <h2>Upcoming Adventures</h2>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigate('/trips')}
                            >
                                View All
                            </Button>
                        </div>
                        <div className="trips-grid">
                            {upcomingTrips.map(trip => (
                                <TripCard key={trip.id} trip={trip} onClick={() => navigate(`/trips/${trip.id}`)} />
                            ))}
                        </div>
                    </section>
                )}

                {/* Popular Destinations */}
                <section className="destinations-section">
                    <div className="section-header">
                        <div>
                            <h2>Popular Destinations</h2>
                            <p className="section-subtitle">Discover trending travel spots</p>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate('/discover')}
                        >
                            Explore More
                        </Button>
                    </div>
                    <div className="destinations-grid">
                        {popularCities.map(city => (
                            <DestinationCard key={city.id} city={city} />
                        ))}
                    </div>
                </section>

                {/* Empty State for No Trips */}
                {trips.length === 0 && (
                    <Card variant="gradient" className="empty-state">
                        <div className="empty-state-icon">
                            <Plane size={64} />
                        </div>
                        <h3>No trips yet!</h3>
                        <p>Start planning your dream vacation today</p>
                        <Button
                            variant="primary"
                            size="lg"
                            icon={<Plus size={20} />}
                            onClick={() => setIsCreateModalOpen(true)}
                        >
                            Create Your First Trip
                        </Button>
                    </Card>
                )}
            </div>

            {/* Create Trip Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Plan a New Trip"
                size="lg"
            >
                <CreateTripForm
                    onSubmit={handleCreateTrip}
                    onCancel={() => setIsCreateModalOpen(false)}
                />
            </Modal>
        </div>
    );
};

// Trip Card Component
const TripCard = ({ trip, onClick }) => {
    const daysUntil = Math.ceil((new Date(trip.startDate) - new Date()) / (1000 * 60 * 60 * 24));

    return (
        <Card variant="elevated" hover className="trip-card" onClick={onClick}>
            <div className="trip-card-image">
                <img src={trip.coverImageUrl} alt={trip.tripName} />
                <div className="trip-card-badge">
                    {daysUntil > 0 ? `In ${daysUntil} days` : 'Ongoing'}
                </div>
            </div>
            <div className="trip-card-content">
                <h3 className="trip-card-title">{trip.tripName}</h3>
                <p className="trip-card-description">{trip.description}</p>
                <div className="trip-card-meta">
                    <div className="meta-item">
                        <Calendar size={16} />
                        <span>{format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'MMM d, yyyy')}</span>
                    </div>
                    {trip.totalBudget && (
                        <div className="meta-item">
                            <DollarSign size={16} />
                            <span>₹{trip.totalBudget.toLocaleString()}</span>
                        </div>
                    )}
                </div>
            </div>
        </Card>
    );
};

// Destination Card Component
const DestinationCard = ({ city }) => {
    return (
        <Card variant="default" hover className="destination-card">
            <div className="destination-image">
                <img src={city.imageUrl} alt={city.cityName} />
                <div className="destination-overlay">
                    <div className="destination-popularity">
                        <TrendingUp size={16} />
                        <span>{city.popularityScore}%</span>
                    </div>
                </div>
            </div>
            <div className="destination-content">
                <h4 className="destination-name">{city.cityName}</h4>
                <p className="destination-country">{city.country}</p>
                <div className="destination-cost">
                    <span className="cost-label">Cost Index:</span>
                    <div className="cost-bar">
                        <div
                            className="cost-fill"
                            style={{ width: `${city.costIndex}%` }}
                        />
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default Dashboard;
