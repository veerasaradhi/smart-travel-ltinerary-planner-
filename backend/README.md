# Smart Travel Itinerary Planner - Backend

Express.js backend API for the Smart Travel Itinerary Planner.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up the database:**
   - Make sure MySQL is running
   - Update database credentials in `src/database/db.ts` (or use environment variables)
   - Run the schema SQL file:
     ```bash
     mysql -u root -p < database/schema.sql
     ```
   Or manually execute the SQL in `database/schema.sql`

3. **Start the development server:**
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:3000`

## API Endpoints

### Itineraries

- `GET /api/itineraries` - Get all itineraries
- `GET /api/itineraries/:id` - Get itinerary by ID
- `POST /api/itineraries` - Create new itinerary
- `PUT /api/itineraries/:id` - Update itinerary
- `DELETE /api/itineraries/:id` - Delete itinerary

### Authentication (existing)

- `POST /auth/register` - Register new user

## Database Schema

### itineraries
- id (INT, PRIMARY KEY)
- title (VARCHAR)
- description (TEXT)
- destination (VARCHAR)
- start_date (DATE)
- end_date (DATE)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### activities
- id (INT, PRIMARY KEY)
- itinerary_id (INT, FOREIGN KEY)
- name (VARCHAR)
- description (TEXT)
- start_time (TIME)
- end_time (TIME)
- location (VARCHAR)
- cost (DECIMAL)
- notes (TEXT)
- created_at (TIMESTAMP)

## Environment Variables

Consider using environment variables for database credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=travel_planner
```

Then update `src/database/db.ts` to use `process.env` variables.

