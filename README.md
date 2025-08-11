# The Cappuccino - Restaurant & Games

A modern web application for The Cappuccino restaurant that combines delicious food with interactive games and rewards.

## Features

### 🏠 Landing Page

- Beautiful, modern landing page showcasing the restaurant's features
- Clear call-to-action with "Get Started" button
- Information about games, rewards, and restaurant services
- Step-by-step guide on how the system works

### 🔐 User Authentication

- Simple username-based authentication system
- Users must provide a username before accessing features
- Username can be changed later in profile settings
- Session management using localStorage

### 🎮 Games & Rewards System

- **Games Page**: Daily games to earn points

  - Coffee Quiz, Memory Match, Word Scramble, Daily Trivia
  - Points system for completed games
  - Progress tracking and completion status

- **Rewards Page**: Dedicated rewards management
  - Points to coupons conversion (100 points = 1 coupon)
  - Available coupons display
  - Special member offers and promotions

### 👤 User Profile Management

- **Profile Page**: Separate profile management
  - Editable user information (name, phone, email)
  - Statistics overview (points, coupons, member since)
  - Username management

### 🍽️ Restaurant Information

- Menu display with categories
- Current advertisements and promotions
- Special offers and discounts

### 🔒 Admin Panel (Hidden)

- **Admin Authentication**: Password-protected access
  - Default password: `admin123`
  - Hidden from main navigation
  - Accessible via `/admin-auth` route
- **Admin Dashboard**: Restaurant management tools
  - Menu item management
  - Game configuration
  - Advertisement management

## Page Structure

- `/` - Landing page
- `/auth` - User authentication (username setup)
- `/user` - Games page
- `/rewards` - Rewards and coupons page
- `/profile` - User profile management
- `/restaurant` - Restaurant menu and information
- `/admin-auth` - Admin authentication
- `/admin` - Admin dashboard (requires authentication)

## Navigation

The application features consistent navigation across all pages:

- **Restaurant** - Menu and restaurant information
- **Games** - Daily games and point earning
- **Rewards** - Coupons and rewards management
- **Profile** - User account management

## Technical Details

- Built with Next.js 14 and React
- TypeScript for type safety
- Tailwind CSS for styling
- Responsive design for all devices
- Client-side authentication (localStorage)
- Component-based architecture

## Getting Started

1. **Landing Page**: Visit the homepage to learn about features
2. **Authentication**: Click "Get Started" to create a username
3. **Games**: Play daily games to earn points
4. **Rewards**: Convert points to coupons and view special offers
5. **Profile**: Manage your account information

## Admin Access

To access the admin panel:

1. Navigate to `/admin-auth`
2. Enter password: `admin123`
3. Access full restaurant management features

## Development

This application demonstrates modern web development practices:

- Separation of concerns with dedicated pages
- User authentication flow
- Responsive design patterns
- Component reusability
- Clean navigation structure

---

**Developed by AziKazi** ☕🎮
