import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Plus,
    MapPin,
    Calendar,
    DollarSign,
    Edit,
    Trash2,
    Eye,
    Search,
    Filter,
    Clock
} from 'lucide-react';
import { format } from 'date-fns';
import { mockTrips } from '../../data/mockData';
import Card from '../shared/Card';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import CreateTripForm from './CreateTripForm';
import './TripsPage.css';

const TripsPage = () => {
    const navigate = useNavigate();
    const [trips, setTrips] = useState(mockTrips);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('all'); // all, upcoming, past

    const handleCreateTrip = (tripData) => {
        const newTrip = {
            ...tripData,
            id: Date.now().toString(),
            userId: 'current-user',
            createdAt: new Date(),
        };
        setTrips([newTrip, ...trips]);
        setIsCreateModalOpen(false);
    };

    const handleDeleteTrip = (tripId) => {
        if (confirm('Are you sure you want to delete this trip?')) {
            setTrips(trips.filter(trip => trip.id !== tripId));
        }
    };

    const handleViewTrip = (tripId) => {
        navigate(`/trips/${tripId}`);
    };

    // Filter trips
    const filteredTrips = trips.filter(trip => {
        const matchesSearch = trip.tripName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.description?.toLowerCase().includes(searchQuery.toLowerCase());

        if (!matchesSearch) return false;

        const tripDate = new Date(trip.startDate);
        const today = new Date();

        if (filterStatus === 'upcoming') {
            return tripDate >= today;
        } else if (filterStatus === 'past') {
            return tripDate < today;
        }
        return true;
    });

    const upcomingCount = trips.filter(t => new Date(t.startDate) >= new Date()).length;
    const pastCount = trips.filter(t => new Date(t.startDate) < new Date()).length;

    return (
        <div className="trips-page">
            <div className="trips-container">
                {/* Header */}
                <div className="page-header">
                    <div>
                        <h1>My Trips</h1>
                        <p className="page-subtitle">Manage all your travel adventures in one place</p>
                    </div>
                    <Button
                        variant="primary"
                        size="lg"
                        icon={<Plus size={20} />}
                        onClick={() => setIsCreateModalOpen(true)}
                    >
                        New Trip
                    </Button>
                </div>

                {/* Stats */}
                <div className="trips-stats">
                    <div className="stat-item">
                        <span className="stat-number">{trips.length}</span>
                        <span className="stat-label">Total Trips</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">{upcomingCount}</span>
                        <span className="stat-label">Upcoming</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">{pastCount}</span>
                        <span className="stat-label">Completed</span>
                    </div>
                </div>

                {/* Search & Filter */}
                <div className="trips-controls">
                    <div className="search-box">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Search trips..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="filter-buttons">
                        <button
                            className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
                            onClick={() => setFilterStatus('all')}
                        >
                            All
                        </button>
                        <button
                            className={`filter-btn ${filterStatus === 'upcoming' ? 'active' : ''}`}
                            onClick={() => setFilterStatus('upcoming')}
                        >
                            Upcoming
                        </button>
                        <button
                            className={`filter-btn ${filterStatus === 'past' ? 'active' : ''}`}
                            onClick={() => setFilterStatus('past')}
                        >
                            Past
                        </button>
                    </div>
                </div>

                {/* Trips Grid */}
                {filteredTrips.length > 0 ? (
                    <div className="trips-grid">
                        {filteredTrips.map(trip => (
                            <TripCard
                                key={trip.id}
                                trip={trip}
                                onView={() => handleViewTrip(trip.id)}
                                onDelete={() => handleDeleteTrip(trip.id)}
                            />
                        ))}
                    </div>
                ) : (
                    <Card variant="default" className="empty-state-card">
                        <div className="empty-state-icon">
                            <MapPin size={64} />
                        </div>
                        <h3>No trips found</h3>
                        <p>
                            {searchQuery || filterStatus !== 'all'
                                ? 'Try adjusting your search or filter'
                                : 'Start planning your next adventure!'}
                        </p>
                        {!searchQuery && filterStatus === 'all' && (
                            <Button
                                variant="primary"
                                onClick={() => setIsCreateModalOpen(true)}
                                icon={<Plus size={20} />}
                            >
                                Create Your First Trip
                            </Button>
                        )}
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
const TripCard = ({ trip, onView, onDelete }) => {
    const tripDate = new Date(trip.startDate);
    const today = new Date();
    const isPast = tripDate < today;
    const daysUntil = Math.ceil((tripDate - today) / (1000 * 60 * 60 * 24));

    return (
        <Card variant="elevated" className="trip-card-item">
            <div className="trip-image">
                <img src={trip.coverImageUrl} alt={trip.tripName} />
                <div className={`trip-status-badge ${isPast ? 'past' : 'upcoming'}`}>
                    {isPast ? 'Completed' : `In ${daysUntil} days`}
                </div>
            </div>

            <div className="trip-content">
                <h3 className="trip-title">{trip.tripName}</h3>
                <p className="trip-description">{trip.description}</p>

                <div className="trip-meta">
                    <div className="meta-row">
                        <Calendar size={16} />
                        <span>
                            {format(new Date(trip.startDate), 'MMM d')} - {format(new Date(trip.endDate), 'MMM d, yyyy')}
                        </span>
                    </div>

                    {trip.totalBudget && (
                        <div className="meta-row">
                            <DollarSign size={16} />
                            <span>₹{trip.totalBudget.toLocaleString()}</span>
                        </div>
                    )}

                    <div className="meta-row">
                        <Clock size={16} />
                        <span>
                            {Math.ceil((new Date(trip.endDate) - new Date(trip.startDate)) / (1000 * 60 * 60 * 24))} days
                        </span>
                    </div>
                </div>

                <div className="trip-actions">
                    <Button
                        variant="primary"
                        size="sm"
                        fullWidth
                        icon={<Eye size={16} />}
                        onClick={onView}
                    >
                        View Details
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        icon={<Edit size={16} />}
                        onClick={onView}
                    >
                        Edit
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={<Trash2 size={16} />}
                        onClick={onDelete}
                    >
                        Delete
                    </Button>
                </div>
            </div>
        </Card>
    );
};

export default TripsPage;
