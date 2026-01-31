# Trip Table

**Table Name**: trips

## Columns
- **id**: UUID, Primary Key
- **customer_id**: UUID, Foreign Key → users.id
- **vehicle_id**: UUID, Foreign Key → vehicles.id
- **start_date**: DATE (not null)
- **end_date**: DATE (not null)
- **location**: VARCHAR (not null)
- **distance_km**: DECIMAL (not null)
- **passengers**: INT (not null)
- **tripCost**: DECIMAL (nullable initially)
- **isCompleted**: BOOLEAN DEFAULT false
- **created_at**: TIMESTAMP DEFAULT now()

## Constraints
- Vehicle must be available when creating trip.
- Passengers must not exceed vehicle.allowed_passengers.
- Trip cost is calculated only when trip ends.

## Relationships
- **customer_id** → users table (customer → trips).
- **vehicle_id** → vehicles table (vehicle → trips).
