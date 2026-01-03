import { v4 as uuidv4 } from 'uuid';

// Activity Categories
export const activityCategories = [
    { id: '1', name: 'Sightseeing', icon: 'Eye' },
    { id: '2', name: 'Food & Dining', icon: 'UtensilsCrossed' },
    { id: '3', name: 'Adventure', icon: 'Mountain' },
    { id: '4', name: 'Culture', icon: 'Landmark' },
    { id: '5', name: 'Shopping', icon: 'ShoppingBag' },
    { id: '6', name: 'Nature', icon: 'Trees' },
    { id: '7', name: 'Nightlife', icon: 'Moon' },
    { id: '8', name: 'Relaxation', icon: 'Spa' },
];

// Mock Cities Database
export const cities = [
    {
        id: uuidv4(),
        cityName: 'Paris',
        country: 'France',
        region: 'Europe',
        costIndex: 80,
        popularityScore: 98,
        latitude: 48.8566,
        longitude: 2.3522,
        description: 'The City of Light, known for romance, art, and exquisite cuisine',
        imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    },
    {
        id: uuidv4(),
        cityName: 'Tokyo',
        country: 'Japan',
        region: 'Asia',
        costIndex: 85,
        popularityScore: 95,
        latitude: 35.6762,
        longitude: 139.6503,
        description: 'A vibrant metropolis blending ultra-modern and traditional culture',
        imageUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    },
    {
        id: uuidv4(),
        cityName: 'New York',
        country: 'USA',
        region: 'North America',
        costIndex: 90,
        popularityScore: 97,
        latitude: 40.7128,
        longitude: -74.0060,
        description: 'The city that never sleeps, a global hub of culture and commerce',
        imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
    },
    {
        id: uuidv4(),
        cityName: 'Barcelona',
        country: 'Spain',
        region: 'Europe',
        costIndex: 65,
        popularityScore: 92,
        latitude: 41.3851,
        longitude: 2.1734,
        description: 'Mediterranean charm with stunning architecture and vibrant culture',
        imageUrl: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800',
    },
    {
        id: uuidv4(),
        cityName: 'Bali',
        country: 'Indonesia',
        region: 'Asia',
        costIndex: 40,
        popularityScore: 89,
        latitude: -8.3405,
        longitude: 115.0920,
        description: 'Tropical paradise with beaches, temples, and spiritual retreats',
        imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
    },
    {
        id: uuidv4(),
        cityName: 'Dubai',
        country: 'UAE',
        region: 'Middle East',
        costIndex: 75,
        popularityScore: 88,
        latitude: 25.2048,
        longitude: 55.2708,
        description: 'Luxury destination with futuristic architecture and world-class shopping',
        imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
    },
    {
        id: uuidv4(),
        cityName: 'Rome',
        country: 'Italy',
        region: 'Europe',
        costIndex: 70,
        popularityScore: 94,
        latitude: 41.9028,
        longitude: 12.4964,
        description: 'The Eternal City, rich with ancient history and Italian charm',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
    },
    {
        id: uuidv4(),
        cityName: 'London',
        country: 'United Kingdom',
        region: 'Europe',
        costIndex: 85,
        popularityScore: 96,
        latitude: 51.5074,
        longitude: -0.1278,
        description: 'Historic capital blending royal heritage with modern innovation',
        imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800',
    },
    {
        id: uuidv4(),
        cityName: 'Sydney',
        country: 'Australia',
        region: 'Oceania',
        costIndex: 80,
        popularityScore: 90,
        latitude: -33.8688,
        longitude: 151.2093,
        description: 'Iconic harbor city with beaches, opera house, and laid-back lifestyle',
        imageUrl: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800',
    },
    {
        id: uuidv4(),
        cityName: 'Istanbul',
        country: 'Turkey',
        region: 'Europe/Asia',
        costIndex: 50,
        popularityScore: 87,
        latitude: 41.0082,
        longitude: 28.9784,
        description: 'Where East meets West, rich in history and culture',
        imageUrl: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800',
    },
];

// Mock Activities
export const activities = [
    // Paris Activities
    {
        id: uuidv4(),
        cityId: cities[0].id,
        activityName: 'Visit the Eiffel Tower',
        categoryId: '1',
        description: 'Iconic iron lattice tower with panoramic city views',
        estimatedCost: 25,
        estimatedDurationMinutes: 180,
        imageUrl: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400',
        popularityScore: 100,
    },
    {
        id: uuidv4(),
        cityId: cities[0].id,
        activityName: 'Louvre Museum Tour',
        categoryId: '4',
        description: 'World\'s largest art museum featuring the Mona Lisa',
        estimatedCost: 17,
        estimatedDurationMinutes: 240,
        imageUrl: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400',
        popularityScore: 98,
    },
    {
        id: uuidv4(),
        cityId: cities[0].id,
        activityName: 'Seine River Cruise',
        categoryId: '8',
        description: 'Romantic boat ride with views of Paris landmarks',
        estimatedCost: 15,
        estimatedDurationMinutes: 90,
        imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400',
        popularityScore: 92,
    },

    // Tokyo Activities
    {
        id: uuidv4(),
        cityId: cities[1].id,
        activityName: 'Visit Senso-ji Temple',
        categoryId: '4',
        description: 'Tokyo\'s oldest and most significant Buddhist temple',
        estimatedCost: 0,
        estimatedDurationMinutes: 120,
        imageUrl: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400',
        popularityScore: 95,
    },
    {
        id: uuidv4(),
        cityId: cities[1].id,
        activityName: 'Sushi Making Class',
        categoryId: '2',
        description: 'Learn the art of sushi from expert chefs',
        estimatedCost: 80,
        estimatedDurationMinutes: 180,
        imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
        popularityScore: 88,
    },
    {
        id: uuidv4(),
        cityId: cities[1].id,
        activityName: 'Shibuya Crossing Experience',
        categoryId: '1',
        description: 'Experience the world\'s busiest pedestrian crossing',
        estimatedCost: 0,
        estimatedDurationMinutes: 60,
        imageUrl: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=400',
        popularityScore: 90,
    },

    // New York Activities
    {
        id: uuidv4(),
        cityId: cities[2].id,
        activityName: 'Statue of Liberty Tour',
        categoryId: '1',
        description: 'Visit the iconic symbol of freedom and democracy',
        estimatedCost: 24,
        estimatedDurationMinutes: 240,
        imageUrl: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=400',
        popularityScore: 96,
    },
    {
        id: uuidv4(),
        cityId: cities[2].id,
        activityName: 'Central Park Bike Tour',
        categoryId: '6',
        description: 'Explore NYC\'s iconic urban park on two wheels',
        estimatedCost: 40,
        estimatedDurationMinutes: 120,
        imageUrl: 'https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?w=400',
        popularityScore: 85,
    },
    {
        id: uuidv4(),
        cityId: cities[2].id,
        activityName: 'Broadway Show',
        categoryId: '4',
        description: 'Experience world-class theater on Broadway',
        estimatedCost: 150,
        estimatedDurationMinutes: 180,
        imageUrl: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=400',
        popularityScore: 94,
    },
];

// Mock User
export const mockUser = {
    id: uuidv4(),
    email: 'traveler@globaltrotters.com',
    fullName: 'Alex Journey',
    profilePhotoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    languagePreference: 'en',
    createdAt: new Date('2024-01-15'),
};

// Mock Trips
export const mockTrips = [
    {
        id: uuidv4(),
        userId: mockUser.id,
        tripName: 'European Adventure',
        description: 'A journey through the romantic cities of Europe',
        coverImageUrl: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800',
        startDate: '2026-06-15',
        endDate: '2026-06-28',
        totalBudget: 5000,
        isPublic: false,
        publicUrlSlug: null,
        createdAt: new Date('2026-01-01'),
    },
    {
        id: uuidv4(),
        userId: mockUser.id,
        tripName: 'Tokyo Dreams',
        description: 'Exploring the vibrant culture of Japan',
        coverImageUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
        startDate: '2026-09-10',
        endDate: '2026-09-20',
        totalBudget: 3500,
        isPublic: true,
        publicUrlSlug: 'tokyo-dreams-2026',
        createdAt: new Date('2025-12-20'),
    },
];

// Helper functions
export const getCitiesByRegion = (region) => {
    return cities.filter(city => city.region === region);
};

export const getActivitiesByCity = (cityId) => {
    return activities.filter(activity => activity.cityId === cityId);
};

export const getActivitiesByCategory = (categoryId) => {
    return activities.filter(activity => activity.categoryId === categoryId);
};

export const searchCities = (query) => {
    const lowerQuery = query.toLowerCase();
    return cities.filter(city =>
        city.cityName.toLowerCase().includes(lowerQuery) ||
        city.country.toLowerCase().includes(lowerQuery)
    );
};

export const getPopularCities = (limit = 6) => {
    return [...cities]
        .sort((a, b) => b.popularityScore - a.popularityScore)
        .slice(0, limit);
};

export const getCityById = (id) => {
    return cities.find(city => city.id === id);
};

export const getActivityById = (id) => {
    return activities.find(activity => activity.id === id);
};
