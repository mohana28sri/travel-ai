# 🌍 GlobalTrotters - Travel Planning Web Application

<div align="center">

**A modern, browser-based travel planning web application built with React, Vite, and world-class UI/UX design**

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3.0-646CFF?logo=vite)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Deploy](https://img.shields.io/badge/Live_Demo-GitHub_Pages-blue?logo=github)](https://mohana28sri.github.io/travel-ai/)

[🌐 Live Demo](https://mohana28sri.github.io/travel-ai/) • [Features](#-key-features) • [Getting Started](#-getting-started) • [Architecture](#-architecture) • [Roadmap](#-implementation-roadmap)

</div>

---

## ✨ Key Features

### 🔐 **Authentication System**
- Beautiful login/signup interface with glassmorphism design
- Animated gradient background with floating orbs
- Form validation and error handling
- Google OAuth integration placeholder
- Persistent session management

### 🏠 **Dashboard (Home Screen)**
- Personalized greeting based on time of day
- Real-time statistics (Total Trips, Upcoming, Completed, Budget)
- Upcoming trip cards with beautiful imagery
- Popular destinations recommendations
- Responsive card-based layout

### ✈️ **Trip Management**
- Create new trips with modal interface
- Trip name, dates, description, budget
- Cover image support (URL or default)
- Form validation with user-friendly error messages
- Trip cards showing key details

### 🎨 **Design System**
- Modern color palette (Indigo, Pink, Teal gradients)
- Inter font family for clean typography
- Comprehensive CSS variables for consistency
- Smooth animations and transitions
- Fully responsive mobile-first design

### 🧩 **Reusable Components**
- **Button**: 7 variants (primary, secondary, accent, outline, ghost, danger, success)
- **Card**: Multiple variants with hover effects
- **Modal**: Customizable sizes with overlay
- **Navbar**: Responsive with mobile menu
- **Form Components**: Inputs, textareas with validation states

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd travel

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🌐 Deploy as Web Application

This is a **web application** that runs in browsers. Deploy it to any static hosting provider:

### Recommended Hosting Platforms

**Free Tier Options:**
- **[Vercel](https://vercel.com)** (Recommended) - Automatic deployments from GitHub
- **[Netlify](https://netlify.com)** - Drag-and-drop or Git integration
- **[GitHub Pages](https://pages.github.com)** - Free hosting for GitHub repos
- **[Cloudflare Pages](https://pages.cloudflare.com)** - Fast global CDN

### Quick Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Quick Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod
```

### Deploy to GitHub Pages

This project is already configured with automated GitHub Pages deployment:

1. **GitHub Actions** workflow at `.github/workflows/deploy.yml` automatically builds and deploys on every push to `main`.
2. **`vite.config.js`** has `base: '/travel-ai/'` configured for GitHub Pages.
3. **SPA routing** is handled via `public/404.html` redirect for client-side routes.

**Live URL:** [https://mohana28sri.github.io/travel-ai/](https://mohana28sri.github.io/travel-ai/)

To enable deployment, go to your repository **Settings → Pages → Source** and select **GitHub Actions**.

---

## 📁 Project Structure

```
travel/
├── src/
│   ├── components/
│   │   ├── auth/              # Authentication components
│   │   │   ├── AuthPage.jsx
│   │   │   └── AuthPage.css
│   │   ├── dashboard/         # Dashboard components
│   │   │   ├── Dashboard.jsx
│   │   │   └── Dashboard.css
│   │   ├── trips/             # Trip management
│   │   │   ├── CreateTripForm.jsx
│   │   │   └── CreateTripForm.css
│   │   └── shared/            # Reusable components
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       ├── Modal.jsx
│   │       └── Navbar.jsx
│   ├── context/               # React Context
│   │   └── AuthContext.jsx
│   ├── data/                  # Mock data & utilities
│   │   └── mockData.js
│   ├── App.jsx                # Main app component
│   ├── App.css
│   ├── index.css              # Global styles & design system
│   └── main.jsx               # App entry point
├── public/
├── index.html
├── package.json
└── vite.config.js
```

---

## 🏗️ Architecture

### Technology Stack
- **Frontend**: React 19.2.0
- **Build Tool**: Vite 7.3.0 with SWC compiler
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Charts**: Chart.js (ready for budget analytics)
- **Drag & Drop**: @dnd-kit (ready for itinerary builder)

### Design Patterns
- **Context API** for global state management (Auth, Trips)
- **Protected Routes** for authenticated pages
- **Component Composition** for reusability
- **CSS Modules** approach with scoped styles
- **Mobile-First** responsive design

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#6366F1` | Main brand color, buttons, links |
| Secondary | `#EC4899` | Accents, highlights |
| Accent | `#14B8A6` | Success states, highlights |
| Success | `#10B981` | Confirmations, positive actions |
| Warning | `#F59E0B` | Warnings, alerts |
| Error | `#EF4444` | Errors, destructive actions |

---

## 🗄️ Database Schema (Planned)

```sql
-- Core Tables
- users (id, email, password_hash, full_name, profile_photo, created_at)
- trips (id, user_id, trip_name, description, start_date, end_date, budget, is_public)
- cities (id, city_name, country, region, cost_index, popularity_score, coordinates)
- trip_stops (id, trip_id, city_id, arrival_date, departure_date, stop_order)
- activities (id, city_id, activity_name, category, cost, duration, image_url)
- itinerary_items (id, trip_stop_id, activity_id, date, time, estimated_cost)
- budget_items (id, trip_id, category, amount, date)
- saved_destinations (id, user_id, city_id)
```

---

## 📊 Implementation Roadmap

### ✅ Phase 1: Foundation (COMPLETED)
- [x] Project setup with Vite & React
- [x] Design system & global styles
- [x] Reusable component library (Button, Card, Modal)
- [x] Mock data service
- [x] Routing structure

### ✅ Phase 2: Authentication (COMPLETED)
- [x] Login/Signup UI
- [x] Auth Context & state management
- [x] Protected routes
- [x] Session persistence

### ✅ Phase 3: Dashboard (COMPLETED)
- [x] Welcome section with dynamic greeting
- [x] Statistics cards
- [x] Upcoming trips display
- [x] Popular destinations
- [x] Empty states

### ✅ Phase 4: Trip Management (PARTIAL)
- [x] Create trip modal & form
- [x] Trip cards component
- [ ] Trips list page
- [ ] Trip details page
- [ ] Edit/Delete trip functionality

### 🔄 Phase 5: Itinerary Builder (IN PROGRESS)
- [ ] City stops management
- [ ] Drag-and-drop reordering
- [ ] Day-wise planning interface
- [ ] Activity assignment
- [ ] Timeline/Calendar view
- [ ] Auto-scheduling suggestions

### 📅 Phase 6: Discovery & Search (PLANNED)
- [ ] City search with filters
- [ ] Activity browser by category
- [ ] Cost/duration filters
- [ ] "Add to Trip" flow
- [ ] Destination details pages

### 💰 Phase 7: Budget Management (PLANNED)
- [ ] Budget dashboard
- [ ] Cost breakdown by category
- [ ] Interactive charts (Chart.js)
- [ ] Daily cost tracking
- [ ] Over-budget alerts
- [ ] Currency conversion

### 🌐 Phase 8: Sharing & Social (PLANNED)
- [ ] Public itinerary URLs
- [ ] Read-only shared view
- [ ] "Copy Trip" functionality
- [ ] Social media sharing
- [ ] Export to PDF

### 👤 Phase 9: User Profile (PLANNED)
- [ ] Profile editing
- [ ] Avatar upload
- [ ] Saved destinations
- [ ] Language preferences
- [ ] Account settings

### 📈 Phase 10: Admin & Analytics (OPTIONAL)
- [ ] Admin dashboard
- [ ] User management
- [ ] Popular cities analytics
- [ ] Engagement metrics
- [ ] Activity tracking

---

## 🎨 UI/UX Highlights

### Animations & Interactions
- ✨ Smooth fade-in/slide-in animations
- 🎭 Hover effects on all interactive elements
- 🌊 Ripple effect on buttons
- 🔄 Loading states and spinners
- 📱 Responsive mobile menu with slide animation

### Accessibility
- ⌨️ Keyboard navigation support
- 🎯 Focus indicators on all interactive elements
- 📖 Semantic HTML structure
- 🔍 ARIA labels for screen readers
- 🎨 High contrast text for readability

### Responsive Design
- 📱 Mobile-first approach
- 💻 Tablet optimization
- 🖥️ Desktop layouts
- 📐 Flexible grid systems
- 🔄 Adaptive component behavior

---

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 📝 Mock Data

The application currently uses mock data for development:
- **10 Cities**: Paris, Tokyo, New York, Barcelona, Bali, Dubai, Rome, London, Sydney, Istanbul
- **Activity Categories**: Sightseeing, Food & Dining, Adventure, Culture, Shopping, Nature, Nightlife, Relaxation
- **Sample Activities**: 9+ activities across different cities
- **Sample Trips**: 2 example trips (European Adventure, Tokyo Dreams)

---

## 🚧 Known Issues & Limitations

1. **Mock Data**: Currently using client-side mock data (no backend yet)
2. **Image URLs**: Using Unsplash placeholder images
3. **Authentication**: No real authentication (session stored in localStorage)
4. **Browser Compatibility**: Optimized for modern browsers
5. **Some routes**: Display placeholder content (Trips List, Discover, Budget, Profile)

---

## 🔮 Future Enhancements

- 🔌 Backend API integration (Node.js + Express + PostgreSQL)
- 🗺️ Interactive map integration (Google Maps / Mapbox)
- 🤖 AI-powered itinerary suggestions
- 📧 Email notifications for upcoming trips
- 💬 Real-time collaboration on shared itineraries
- 📱 Progressive Web App (PWA) support
- 🌍 Multi-language support (i18n)
- 💳 Payment integration for budget tracking
- 📸 Photo upload for trip memories
- 🎯 Gamification (badges, achievements)

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Built with ❤️ using Antigravity AI

---

## 🙏 Acknowledgments

- Design inspiration from modern travel apps (Airbnb, TripIt, Wanderlog)
- Icons by [Lucide](https://lucide.dev/)
- Images from [Unsplash](https://unsplash.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

<div align="center">

**Ready to explore the world? Start planning with GlobalTrotters! ✈️🌍**

</div>
