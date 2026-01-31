# Vehicle Table

**Table Name**: vehicles

## Columns
- **id**: UUID, Primary Key
- **name**: VARCHAR (not null)
- **registration_number**: VARCHAR (unique, not null)
- **allowed_passengers**: INT (not null)
- **isAvailable**: BOOLEAN DEFAULT true
- **driver_id**: UUID, Foreign Key → users.id (nullable initially)
- **rate_per_km**: DECIMAL (not null)
- **owner_id**: UUID, Foreign Key → users.id (not null)
- **created_at**: TIMESTAMP DEFAULT now()

## Constraints
- Registration number must be unique.
- Owner must exist in users table with role = 'owner'.
- Driver must exist in users table with role = 'driver'.

## Relationships
- **owner_id** → users table (owner → vehicles).
- **driver_id** → users table (driver → vehicle).
- **vehicle_id** → trips table (vehicle → trips).
