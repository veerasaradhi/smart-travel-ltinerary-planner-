# Smart Travel Itinerary Planner - Frontend

Angular 16 frontend application for the Smart Travel Itinerary Planner.

## Features

- **Itinerary Management**: Create, view, edit, and delete travel itineraries
- **Activity Planning**: Add multiple activities to each itinerary with details like time, location, and cost
- **Dashboard**: View analytics and statistics about your travel plans
- **Modern UI**: Built with Angular Material for a beautiful and responsive interface

## Components

- `ItineraryListComponent` - Browse all saved itineraries
- `ItineraryDetailsComponent` - View detailed itinerary information and activities
- `ItineraryCreationComponent` - Create new itineraries with activities
- `ItineraryEditComponent` - Edit existing itineraries
- `DashboardComponent` - View analytics and statistics

## Routes

- `/itineraries` - List all itineraries
- `/itineraries/new` - Create a new itinerary
- `/itineraries/:id` - View itinerary details
- `/itineraries/:id/edit` - Edit an itinerary
- `/dashboard` - View dashboard and analytics

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Development

Run the development server:
```bash
npm start
```

The application will be available at `http://localhost:4200`

## Build

Build for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Configuration

Update the API URL in `src/app/services/itinerary.service.ts` if your backend is running on a different port or host.

## Technologies

- Angular 16
- Angular Material
- TypeScript
- RxJS
- Reactive Forms

