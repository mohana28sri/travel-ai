---
description: GlobalTrotters Implementation Plan
---

# GlobalTrotters - Travel Planning Platform
## Complete Implementation Roadmap

### 🗄️ Database Schema Design

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100),
  profile_photo_url TEXT,
  language_preference VARCHAR(10) DEFAULT 'en',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trips Table
CREATE TABLE trips (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  trip_name VARCHAR(200) NOT NULL,
  description TEXT,
  cover_image_url TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  total_budget DECIMAL(10,2),
  is_public BOOLEAN DEFAULT FALSE,
  public_url_slug VARCHAR(100) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cities/Destinations Table
CREATE TABLE cities (
  id UUID PRIMARY KEY,
  city_name VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  region VARCHAR(100),
  cost_index INT DEFAULT 50,
  popularity_score INT DEFAULT 0,
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  description TEXT,
  image_url TEXT
);

-- Trip Stops (Cities in a Trip)
CREATE TABLE trip_stops (
  id UUID PRIMARY KEY,
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE,
  city_id UUID REFERENCES cities(id),
  stop_order INT NOT NULL,
  arrival_date DATE NOT NULL,
  departure_date DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Activity Categories
CREATE TABLE activity_categories (
  id UUID PRIMARY KEY,
  category_name VARCHAR(50) NOT NULL,
  icon VARCHAR(50)
);

-- Activities Library
CREATE TABLE activities (
  id UUID PRIMARY KEY,
  city_id UUID REFERENCES cities(id),
  activity_name VARCHAR(200) NOT NULL,
  category_id UUID REFERENCES activity_categories(id),
  description TEXT,
  estimated_cost DECIMAL(10,2),
  estimated_duration_minutes INT,
  image_url TEXT,
  popularity_score INT DEFAULT 0
);

-- Trip Itinerary (Daily Activities)
CREATE TABLE itinerary_items (
  id UUID PRIMARY KEY,
  trip_stop_id UUID REFERENCES trip_stops(id) ON DELETE CASCADE,
  activity_id UUID REFERENCES activities(id),
  custom_activity_name VARCHAR(200),
  date DATE NOT NULL,
  start_time TIME,
  end_time TIME,
  estimated_cost DECIMAL(10,2),
  actual_cost DECIMAL(10,2),
  notes TEXT,
  item_order INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Budget Breakdown
CREATE TABLE budget_items (
  id UUID PRIMARY KEY,
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE,
  category VARCHAR(50), -- transport, accommodation, food, activities, misc
  item_name VARCHAR(200),
  estimated_amount DECIMAL(10,2),
  actual_amount DECIMAL(10,2),
  date DATE,
  notes TEXT
);

-- Saved Destinations (User Wishlist)
CREATE TABLE saved_destinations (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  city_id UUID REFERENCES cities(id) ON DELETE CASCADE,
  saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, city_id)
);
```

### 📦 Dependencies to Install

```bash
npm install react-router-dom
npm install lucide-react
npm install date-fns
npm install chart.js react-chartjs-2
npm install @dnd-kit/core @dnd-kit/sortable
npm install uuid
```

### 🎨 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.jsx
│   │   ├── SignupForm.jsx
│   │   └── ForgotPassword.jsx
│   ├── dashboard/
│   │   ├── Dashboard.jsx
│   │   ├── TripCard.jsx
│   │   └── DestinationRecommendations.jsx
│   ├── trips/
│   │   ├── TripsList.jsx
│   │   ├── TripCard.jsx
│   │   ├── CreateTripModal.jsx
│   │   └── TripDetails.jsx
│   ├── itinerary/
│   │   ├── ItineraryBuilder.jsx
│   │   ├── CityStop.jsx
│   │   ├── DayPlanner.jsx
│   │   ├── ActivityCard.jsx
│   │   └── TimelineView.jsx
│   ├── discovery/
│   │   ├── CitySearch.jsx
│   │   ├── CityCard.jsx
│   │   ├── ActivityBrowser.jsx
│   │   └── ActivityCard.jsx
│   ├── budget/
│   │   ├── BudgetDashboard.jsx
│   │   ├── CostBreakdown.jsx
│   │   └── BudgetCharts.jsx
│   ├── shared/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   └── EmptyState.jsx
│   └── profile/
│       ├── UserProfile.jsx
│       └── Settings.jsx
├── pages/
│   ├── AuthPage.jsx
│   ├── DashboardPage.jsx
│   ├── TripsPage.jsx
│   ├── TripDetailPage.jsx
│   ├── ItineraryPage.jsx
│   ├── DiscoveryPage.jsx
│   ├── BudgetPage.jsx
│   ├── ProfilePage.jsx
│   └── PublicItineraryPage.jsx
├── context/
│   ├── AuthContext.jsx
│   ├── TripContext.jsx
│   └── ThemeContext.jsx
├── hooks/
│   ├── useAuth.js
│   ├── useTrips.js
│   └── useBudget.js
├── services/
│   ├── api.js
│   ├── auth.service.js
│   ├── trip.service.js
│   └── city.service.js
├── data/
│   └── mockData.js
├── utils/
│   ├── dateUtils.js
│   ├── budgetUtils.js
│   └── validators.js
└── styles/
    └── design-system.css
```

### 🎨 Design System Tokens

**Colors:**
- Primary: #6366F1 (Indigo)
- Secondary: #EC4899 (Pink)
- Accent: #14B8A6 (Teal)
- Success: #10B981
- Warning: #F59E0B
- Error: #EF4444
- Neutrals: Gray scale from 50-950

**Typography:**
- Font Family: 'Inter' or 'Outfit' from Google Fonts
- Headings: Bold, larger sizes
- Body: Regular weight

**Spacing:**
- Base unit: 4px
- Scale: 4, 8, 12, 16, 24, 32, 48, 64

**Animations:**
- Transitions: 200-300ms ease
- Hover effects on all interactive elements
- Smooth page transitions

### 🔄 Implementation Phases

**Phase 1: Foundation (Complete First)**
- Install dependencies
- Create design system & global styles
- Set up routing structure
- Create mock data service
- Build shared components (Button, Card, Modal, etc.)

**Phase 2: Authentication**
- Login/Signup forms
- Auth context & state management
- Protected routes

**Phase 3: Dashboard & Trip Management**
- Dashboard layout
- Trip cards
- Create trip flow
- Trips list & management

**Phase 4: Itinerary Builder (Core)**
- City stops management
- Day-wise planning
- Activity assignment
- Drag-and-drop reordering
- Timeline view

**Phase 5: Discovery & Search**
- City search & filters
- Activity browser
- Add to trip flows

**Phase 6: Budget & Analytics**
- Budget dashboard
- Cost breakdown charts
- Real-time recalculations

**Phase 7: Sharing & Advanced**
- Public itineraries
- User profile
- Settings
- Admin dashboard (optional)

### 🚀 Development Commands

// turbo-all
```bash
npm run dev
```
