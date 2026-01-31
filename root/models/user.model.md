# User Table

**Table Name**: users

## Columns
- **id**: UUID, Primary Key
- **name**: VARCHAR (not null)
- **email**: VARCHAR (unique, not null)
- **password**: VARCHAR (not null, raw storage for evaluation)
- **role**: ENUM('customer', 'owner', 'driver') (not null)
- **created_at**: TIMESTAMP DEFAULT now()

## Constraints
- Email must be unique.
- Role must be one of: customer, owner, driver.

## Relationships
- **owner_id** → vehicles table (one owner can have many vehicles).
- **driver_id** → vehicles table (one driver can be assigned to one vehicle).
- **customer_id** → trips table (one customer can create many trips).
