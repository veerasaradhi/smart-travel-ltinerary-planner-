# Authentication Feature Documentation

## Overview

The login feature has been successfully added to the Smart Travel Itinerary Planner application. The system uses JWT (JSON Web Tokens) for authentication and bcrypt for password hashing.

## Backend Implementation

### Dependencies Added
- `bcrypt` - For password hashing
- `jsonwebtoken` - For JWT token generation and verification
- `@types/bcrypt` and `@types/jsonwebtoken` - TypeScript type definitions

### New Files Created
1. **Middleware** (`backend/src/middleware/auth.middleware.ts`)
   - `authenticateToken` - Verifies JWT tokens and protects routes

2. **Updated Controllers** (`backend/src/controllers/auth.controller.ts`)
   - `registerUser` - Now hashes passwords before storing
   - `loginUser` - New endpoint for user login with JWT token generation

### Updated Files
- `backend/src/routes/auth.routes.ts` - Added `/login` route
- `backend/src/routes/itinerary.routes.ts` - All routes now protected with authentication
- `backend/database/schema.sql` - Added `users` table

### API Endpoints

#### Authentication Endpoints (Public)
- `POST /api/auth/register` - Register a new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
  Response:
  ```json
  {
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
  ```

#### Protected Endpoints (Require JWT Token)
All itinerary endpoints now require authentication:
- `GET /api/itineraries` - Get all itineraries
- `GET /api/itineraries/:id` - Get single itinerary
- `POST /api/itineraries` - Create itinerary
- `PUT /api/itineraries/:id` - Update itinerary
- `DELETE /api/itineraries/:id` - Delete itinerary

**Header Required:**
```
Authorization: Bearer <JWT_TOKEN>
```

## Frontend Implementation

### New Files Created

1. **Auth Service** (`frontend/src/app/services/auth.service.ts`)
   - Manages authentication state
   - Handles login, logout, and token storage
   - Provides authentication status observable

2. **Login Component** (`frontend/src/app/components/login/`)
   - Beautiful login/register form with Angular Material
   - Toggle between login and registration modes
   - Form validation

3. **Auth Guard** (`frontend/src/app/guards/auth.guard.ts`)
   - Protects routes from unauthorized access
   - Redirects to login if not authenticated

4. **Auth Interceptor** (`frontend/src/app/interceptors/auth.interceptor.ts`)
   - Automatically adds JWT token to all HTTP requests
   - Excludes auth endpoints from token requirement

### Updated Files
- `app.module.ts` - Added LoginComponent, AuthInterceptor
- `app.routes.ts` - Added `/login` route, protected all other routes
- `app.component.ts` - Added logout functionality and auth state
- `app.component.html` - Shows/hides toolbar based on auth state

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Setup Instructions

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Update Database Schema
Run the updated `schema.sql` to create the users table:
```sql
-- Run this in MySQL
USE travel_planner;
SOURCE backend/database/schema.sql;
```

Or manually add the users table (see Database Schema section above).

### 3. Set JWT Secret (Optional but Recommended)
Create a `.env` file in the backend directory:
```env
JWT_SECRET=your-super-secret-key-change-in-production
```

Then update `backend/src/controllers/auth.controller.ts` and `backend/src/middleware/auth.middleware.ts` to use:
```typescript
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";
```

### 4. Restart Backend Server
```bash
cd backend
npm run dev
```

### 5. Frontend (Already Updated)
The frontend code is already updated. Just restart if needed:
```bash
cd frontend
npm run dev
```

## How to Use

### For Users

1. **First Time Users:**
   - Navigate to `http://localhost:4200`
   - You'll be redirected to the login page
   - Click "Register" to create an account
   - Fill in name, email, and password
   - After registration, login with your credentials

2. **Returning Users:**
   - Enter your email and password
   - Click "Login"
   - You'll be redirected to the itineraries page

3. **Logout:**
   - Click the "Logout" button in the toolbar
   - You'll be logged out and redirected to the login page

### Features

- ✅ Secure password hashing with bcrypt
- ✅ JWT token-based authentication
- ✅ Protected routes (all itinerary operations require login)
- ✅ Automatic token injection in HTTP requests
- ✅ Token stored in localStorage
- ✅ User session persists across page refreshes
- ✅ Beautiful login/register UI with Angular Material
- ✅ Form validation
- ✅ Error handling

## Security Notes

1. **JWT Secret**: Change the default JWT secret in production
2. **Password Requirements**: Currently minimum 6 characters (can be enhanced)
3. **Token Expiry**: Tokens expire after 7 days (configurable)
4. **HTTPS**: Use HTTPS in production for secure token transmission
5. **Password Storage**: Passwords are hashed using bcrypt (salt rounds: 10)

## Troubleshooting

### "Access denied" error when accessing itineraries
- Make sure you're logged in
- Check if the token is being sent in the Authorization header
- Verify the backend server is running

### "Invalid or expired token" error
- Logout and login again to get a new token
- Check if the JWT_SECRET matches between login and token verification

### Can't register/login
- Check backend server is running
- Verify database connection
- Check browser console for errors
- Verify users table exists in database

