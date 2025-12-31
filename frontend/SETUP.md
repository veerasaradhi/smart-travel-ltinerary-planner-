# Frontend Setup Guide

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── dashboard/              # Dashboard with analytics
│   │   │   ├── itinerary-creation/     # Create new itineraries
│   │   │   ├── itinerary-details/      # View itinerary details
│   │   │   ├── itinerary-edit/         # Edit existing itineraries
│   │   │   └── itinerary-list/         # Browse all itineraries
│   │   ├── models/
│   │   │   └── itinerary.model.ts      # TypeScript interfaces
│   │   ├── services/
│   │   │   └── itinerary.service.ts    # API service
│   │   ├── app.component.*              # Main app component
│   │   ├── app.module.ts                # Angular module
│   │   └── app.routes.ts                # Route configuration
│   ├── environments/
│   │   ├── environment.ts               # Development config
│   │   └── environment.prod.ts          # Production config
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## Installation Steps

1. **Navigate to frontend directory:**
   ```bash
   cd smart-travel-itinerary/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   - Open browser to `http://localhost:4200`

## Features Implemented

### ✅ All Required Components

1. **ItineraryListComponent** (`/itineraries`)
   - Displays all saved itineraries in a card grid
   - Quick actions: View, Edit, Delete
   - Empty state with call-to-action
   - Responsive design

2. **ItineraryDetailsComponent** (`/itineraries/:id`)
   - Full itinerary information display
   - Expandable activity panels
   - Date range visualization
   - Edit and delete actions

3. **ItineraryCreationComponent** (`/itineraries/new`)
   - Comprehensive form with validation
   - Dynamic activity addition/removal
   - Date pickers for trip dates
   - Time inputs for activities
   - Cost tracking per activity

4. **ItineraryEditComponent** (`/itineraries/:id/edit`)
   - Pre-populated form with existing data
   - Same functionality as creation
   - Updates existing itinerary

5. **DashboardComponent** (`/dashboard`)
   - Statistics cards (Total Itineraries, Activities, Budget, etc.)
   - Most popular destination
   - Upcoming trips list
   - Analytics and insights

### ✅ Angular Material Integration

- Material Design components throughout
- Consistent theming (Indigo-Pink theme)
- Responsive layouts
- Accessible UI components

### ✅ Routing

All specified routes are configured:
- `/itineraries` → ItineraryListComponent
- `/itineraries/new` → ItineraryCreationComponent
- `/itineraries/:id` → ItineraryDetailsComponent
- `/itineraries/:id/edit` → ItineraryEditComponent
- `/dashboard` → DashboardComponent

### ✅ Services & Models

- `ItineraryService` - Handles all API communication
- TypeScript interfaces for type safety
- Environment-based API configuration

## Backend Integration

The frontend expects the backend API to be available at:
- Development: `http://localhost:3000/api/itineraries`

**Note:** You'll need to create the backend API endpoints to match the service calls:
- `GET /api/itineraries` - Get all itineraries
- `GET /api/itineraries/:id` - Get single itinerary
- `POST /api/itineraries` - Create itinerary
- `PUT /api/itineraries/:id` - Update itinerary
- `DELETE /api/itineraries/:id` - Delete itinerary

## Customization

### Change API URL

Edit `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://your-backend-url:port/api'
};
```

### Change Theme

Edit `src/styles.scss`:
```scss
@import '@angular/material/prebuilt-themes/your-theme.css';
```

Available themes: `deeppurple-amber`, `indigo-pink`, `pink-bluegrey`, `purple-green`

## Build for Production

```bash
npm run build
```

Output will be in `dist/smart-travel-itinerary/`

## Next Steps

1. Ensure backend API endpoints are implemented
2. Update API URL in environment files if needed
3. Test all CRUD operations
4. Add authentication if required
5. Deploy to production server

