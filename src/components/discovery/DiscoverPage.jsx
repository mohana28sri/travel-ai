import React, { useState } from 'react';
import { Search, MapPin, TrendingUp, Filter, X, Globe, DollarSign } from 'lucide-react';
import { cities, activityCategories, getActivitiesByCity } from '../../data/mockData';
import Card from '../shared/Card';
import Button from '../shared/Button';
import './DiscoverPage.css';

const DiscoverPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRegion, setSelectedRegion] = useState('all');
    const [costRange, setCostRange] = useState([0, 100]);
    const [sortBy, setSortBy] = useState('popularity'); // popularity, cost, name

    const regions = ['all', 'Europe', 'Asia', 'North America', 'Oceania', 'Middle East'];

    // Filter cities
    const filteredCities = cities.filter(city => {
        const matchesSearch = city.cityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            city.country.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRegion = selectedRegion === 'all' || city.region === selectedRegion;
        const matchesCost = city.costIndex >= costRange[0] && city.costIndex <= costRange[1];

        return matchesSearch && matchesRegion && matchesCost;
    });

    // Sort cities
    const sortedCities = [...filteredCities].sort((a, b) => {
        if (sortBy === 'popularity') return b.popularityScore - a.popularityScore;
        if (sortBy === 'cost') return a.costIndex - b.costIndex;
        if (sortBy === 'name') return a.cityName.localeCompare(b.cityName);
        return 0;
    });

    return (
        <div className="discover-page">
            <div className="discover-container">
                {/* Header */}
                <div className="page-header">
                    <div>
                        <h1>Discover Destinations</h1>
                        <p className="page-subtitle">Explore amazing cities around the world</p>
                    </div>
                </div>

                {/* Stats Banner */}
                <div className="discover-stats">
                    <div className="stat-badge">
                        <Globe size={24} />
                        <div>
                            <div className="stat-value">{cities.length}</div>
                            <div className="stat-label">Cities</div>
                        </div>
                    </div>
                    <div className="stat-badge">
                        <MapPin size={24} />
                        <div>
                            <div className="stat-value">{new Set(cities.map(c => c.country)).size}</div>
                            <div className="stat-label">Countries</div>
                        </div>
                    </div>
                    <div className="stat-badge">
                        <TrendingUp size={24} />
                        <div>
                            <div className="stat-value">{sortedCities.length}</div>
                            <div className="stat-label">Results</div>
                        </div>
                    </div>
                </div>

                {/* Search & Filters */}
                <Card variant="elevated" className="discover-controls">
                    <div className="search-section">
                        <div className="search-input-wrapper">
                            <Search size={20} />
                            <input
                                type="text"
                                placeholder="Search cities or countries..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="search-input"
                            />
                            {searchQuery && (
                                <button className="clear-btn" onClick={() => setSearchQuery('')}>
                                    <X size={18} />
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="filter-section">
                        <div className="filter-group">
                            <label className="filter-label">
                                <Filter size={16} />
                                <span>Region</span>
                            </label>
                            <div className="region-filters">
                                {regions.map(region => (
                                    <button
                                        key={region}
                                        className={`region-btn ${selectedRegion === region ? 'active' : ''}`}
                                        onClick={() => setSelectedRegion(region)}
                                    >
                                        {region}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="filter-group">
                            <label className="filter-label">
                                <DollarSign size={16} />
                                <span>Cost Index: {costRange[0]} - {costRange[1]}</span>
                            </label>
                            <div className="range-slider">
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={costRange[0]}
                                    onChange={(e) => setCostRange([parseInt(e.target.value), costRange[1]])}
                                    className="slider"
                                />
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={costRange[1]}
                                    onChange={(e) => setCostRange([costRange[0], parseInt(e.target.value)])}
                                    className="slider"
                                />
                            </div>
                        </div>

                        <div className="filter-group">
                            <label className="filter-label">Sort by</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="sort-select"
                            >
                                <option value="popularity">Popularity</option>
                                <option value="cost">Cost (Low to High)</option>
                                <option value="name">Name (A-Z)</option>
                            </select>
                        </div>
                    </div>
                </Card>

                {/* Cities Grid */}
                {sortedCities.length > 0 ? (
                    <div className="cities-grid">
                        {sortedCities.map(city => (
                            <CityCard key={city.id} city={city} />
                        ))}
                    </div>
                ) : (
                    <Card variant="default" className="empty-discover">
                        <div className="empty-icon">
                            <Search size={64} />
                        </div>
                        <h3>No cities found</h3>
                        <p>Try adjusting your filters or search query</p>
                    </Card>
                )}
            </div>
        </div>
    );
};

const CityCard = ({ city }) => {
    const activities = getActivitiesByCity(city.id);
    const [showDetails, setShowDetails] = useState(false);

    const getCostColor = (index) => {
        if (index < 40) return 'low';
        if (index < 70) return 'medium';
        return 'high';
    };

    return (
        <Card
            variant="elevated"
            hover
            className="city-card"
            onClick={() => setShowDetails(!showDetails)}
        >
            <div className="city-image">
                <img src={city.imageUrl} alt={city.cityName} />
                <div className="city-overlay">
                    <div className="popularity-badge">
                        <TrendingUp size={14} />
                        <span>{city.popularityScore}%</span>
                    </div>
                </div>
            </div>

            <div className="city-info">
                <h3 className="city-name">{city.cityName}</h3>
                <p className="city-country">
                    <MapPin size={14} />
                    {city.country}
                </p>

                <p className="city-description">{city.description}</p>

                <div className="city-stats">
                    <div className="city-stat">
                        <span className="stat-label">Cost Index</span>
                        <div className="cost-indicator">
                            <div className={`cost-bar ${getCostColor(city.costIndex)}`}>
                                <div className="cost-fill" style={{ width: `${city.costIndex}%` }} />
                            </div>
                            <span className="cost-value">{city.costIndex}/100</span>
                        </div>
                    </div>

                    <div className="city-stat">
                        <span className="stat-label">Activities</span>
                        <span className="stat-value">{activities.length}+</span>
                    </div>
                </div>

                <div className="city-actions">
                    <Button variant="primary" size="sm" fullWidth>
                        Add to Trip
                    </Button>
                    <Button variant="outline" size="sm" fullWidth>
                        View Activities
                    </Button>
                </div>
            </div>
        </Card>
    );
};

export default DiscoverPage;
