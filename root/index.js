const express = require('express');
const app = express();
require('dotenv').config();

const logger = require('./middlewares/logger');
const notFound = require('./middlewares/notFound');

// Middlewares
app.use(express.json());
app.use(logger);

// Routes
const userRoutes = require('./routes/user.routes');
const vehicleRoutes = require('./routes/vehicle.routes');
const tripRoutes = require('./routes/trip.routes');

app.use('/users', userRoutes);
app.use('/vehicles', vehicleRoutes);
app.use('/trips', tripRoutes);

// Analytics route (example)
const supabase = require('./config/supabase');
app.get('/analytics', async (req, res) => {
  try {
    const [customers, owners, drivers, vehicles, trips] = await Promise.all([
      supabase.from('users').select('*', { count: 'exact' }).eq('role', 'customer'),
      supabase.from('users').select('*', { count: 'exact' }).eq('role', 'owner'),
      supabase.from('users').select('*', { count: 'exact' }).eq('role', 'driver'),
      supabase.from('vehicles').select('*', { count: 'exact' }),
      supabase.from('trips').select('*', { count: 'exact' }),
    ]);

    res.json({
      total_customers: customers.count,
      total_owners: owners.count,
      total_drivers: drivers.count,
      total_vehicles: vehicles.count,
      total_trips: trips.count,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Handle undefined routes
app.use(notFound);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
