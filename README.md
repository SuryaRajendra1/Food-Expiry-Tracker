# 🥬 FreshTracker - Food Expiry Tracker System

A comprehensive food expiry tracking application built with React, TypeScript, Tailwind CSS, and Supabase.

## ✨ Features

### 🔐 Authentication
- Email/password signup and signin
- Password reset functionality
- Secure user sessions with Supabase Auth

### 📊 Dashboard
- Visual overview of all food items
- Real-time status tracking (Fresh, Expiring Soon, Expired)
- Interactive analytics with charts and statistics
- Category-based organization

### 🍎 Food Item Management
- Add, edit, and delete food items
- Photo upload support with placeholder images
- Comprehensive item details (name, category, quantity, unit, expiry date)
- Smart status calculation based on expiry dates

### 🔍 Search & Filtering
- Real-time search functionality
- Filter by category and status
- Advanced filtering options

### 📈 Analytics
- Food waste statistics
- Category breakdown charts
- Visual waste percentage tracking
- Expiry trends analysis

### 🔔 Notifications
- Browser push notifications
- Configurable reminder settings
- Automatic expiry alerts

### 👤 Profile Management
- User profile customization
- Notification preferences
- Account settings

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or later)
- A Supabase account

### Setup

1. **Clone and Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Supabase**
   - Click "Connect to Supabase" in the top right of the Bolt interface
   - Or manually set up your Supabase project and update `.env.local`

3. **Run the Application**
   ```bash
   npm run dev
   ```

4. **Database Setup**
   - The database schema will be automatically created via migrations
   - Tables: `profiles`, `food_items`
   - Row Level Security (RLS) policies included

## 🏗️ Architecture

### Frontend
- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks + Context
- **Routing**: React Router (ready for multi-page expansion)
- **Charts**: Recharts for analytics visualization
- **Icons**: Lucide React

### Backend & Database
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime
- **File Storage**: Supabase Storage (ready for cloud integration)

### Key Components
- `AuthProvider` - Authentication context and state management
- `Dashboard` - Main application interface
- `FoodItemCard` - Individual food item display
- `AddItemModal` - Add/edit food item interface
- `AnalyticsPanel` - Data visualization and statistics
- `ProfileModal` - User profile and settings

## 📱 Mobile Support

For mobile app development, you would create a separate React Native/Expo project that connects to the same Supabase backend:

```bash
npx create-expo-app FreshTrackerMobile --template typescript
cd FreshTrackerMobile
npx expo install @supabase/supabase-js
```

The same database schema and APIs can be used across both web and mobile platforms.

## 🚀 Deployment

### Web App
- **Recommended**: Deploy to Vercel or Netlify
- Build command: `npm run build`
- Output directory: `dist`

### Database
- Supabase provides hosted PostgreSQL
- Automatic backups and scaling
- Built-in API generation

## 🔧 Environment Variables

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 🎨 Design System

- **Primary Colors**: Emerald (#059669) and Teal (#0D9488)
- **Status Colors**: Green (fresh), Orange (expiring), Red (expired)
- **Typography**: Inter font family with proper hierarchy
- **Spacing**: 8px grid system
- **Components**: Card-based layout with subtle shadows and rounded corners

## 📦 Core Dependencies

- `@supabase/supabase-js` - Database and authentication
- `react-hot-toast` - User notifications
- `date-fns` - Date manipulation and formatting
- `recharts` - Chart and analytics visualization
- `lucide-react` - Icon library

## 🔄 Real-time Features

- Live updates when food items are added/modified
- Real-time status changes as dates approach
- Automatic expiry notifications

## 🔒 Security

- Row Level Security (RLS) enabled for all tables
- Users can only access their own data
- Secure authentication with Supabase Auth
- Protected API endpoints

## 📊 Analytics Features

- Food waste percentage tracking
- Category distribution charts
- Expiry timeline visualization
- Most wasted food categories
- Usage statistics and trends

This system provides a solid foundation for tracking food expiry dates and reducing food waste through better organization and timely notifications.