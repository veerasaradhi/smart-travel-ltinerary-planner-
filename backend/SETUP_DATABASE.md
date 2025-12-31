# Database Setup Instructions

## Option 1: Using MySQL Command Line (Recommended)

### Windows PowerShell/Command Prompt:
```bash
# Navigate to the project root (optional, but helpful)
cd C:\Users\avish\Downloads\smart-travel-itinerary

# Run the SQL file
mysql -u root -p travel_planner < backend\database\schema.sql
```

**Note:** You'll be prompted to enter your MySQL root password.

### Alternative (if the above doesn't work):
```bash
# First, connect to MySQL
mysql -u root -p

# Then inside MySQL, run:
USE travel_planner;
SOURCE backend/database/schema.sql;
```

## Option 2: Using MySQL Workbench or phpMyAdmin

1. Open MySQL Workbench or phpMyAdmin
2. Connect to your MySQL server
3. Create the database (if it doesn't exist):
   ```sql
   CREATE DATABASE IF NOT EXISTS travel_planner;
   ```
4. Select the `travel_planner` database
5. Open the file `backend/database/schema.sql`
6. Execute the SQL script

## Option 3: Copy and Paste SQL

1. Open `backend/database/schema.sql` in a text editor
2. Copy all the SQL content
3. Open MySQL command line or MySQL Workbench
4. Paste and execute the SQL

## Verify Database Setup

After running the schema, verify the tables were created:

```sql
USE travel_planner;
SHOW TABLES;
```

You should see:
- `itineraries`
- `activities`

## Troubleshooting

If you get "database doesn't exist" error:
```sql
CREATE DATABASE travel_planner;
```

Then run the schema.sql file again.

