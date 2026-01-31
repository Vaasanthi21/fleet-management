const supabase = require('../config/supabase');

exports.createTrip = async (req, res) => {
  try {
    const { customer_id, vehicle_id, start_date, end_date, location, distance_km, passengers } = req.body;

    // 1. Fetch vehicle
    const { data: vehicle, error: vehicleError } = await supabase
      .from('vehicles')
      .select('*')
      .eq('id', vehicle_id)
      .single();

    if (vehicleError) return res.status(400).json({ error: vehicleError.message });

    // 2. Check availability
    if (!vehicle.isavailable) {
      return res.status(400).json({ error: 'Vehicle not available' });
    }

    // 3. Check passenger limit
    if (passengers > vehicle.allowed_passengers) {
      return res.status(400).json({ error: 'Passenger limit exceeded' });
    }

    // 4. Insert trip
    const { data, error } = await supabase
      .from('trips')
      .insert([{ customer_id, vehicle_id, start_date, end_date, location, distance_km, passengers }]);

    if (error) return res.status(400).json({ error: error.message });

    // 5. Update vehicle availability
    await supabase.from('vehicles').update({ isAvailable: false }).eq('id', vehicle_id);

    res.status(201).json({ message: 'Trip created successfully', trip: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateTrip = async (req, res) => {
  try {
    const { tripId } = req.params;
    const updates = req.body;

    const { data, error } = await supabase
      .from('trips')
      .update(updates)
      .eq('id', tripId);

    if (error) return res.status(400).json({ error: error.message });

    res.json({ message: 'Trip updated successfully', trip: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTrip = async (req, res) => {
  try {
    const { tripId } = req.params;

    const { data, error } = await supabase
      .from('trips')
      .select('*')
      .eq('id', tripId)
      .single();

    if (error) return res.status(404).json({ error: 'Trip not found' });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTrip = async (req, res) => {
  try {
    const { tripId } = req.params;

    const { error } = await supabase
      .from('trips')
      .delete()
      .eq('id', tripId);

    if (error) return res.status(400).json({ error: error.message });

    res.json({ message: 'Trip deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.endTrip = async (req, res) => {
  try {
    const { tripId } = req.params;

    const { data: trip, error: tError } = await supabase
      .from('trips')
      .select('*')
      .eq('id', tripId)
      .single();

    if (tError || !trip) return res.status(404).json({ error: 'Trip not found' });

    const { data: vehicle } = await supabase
      .from('vehicles')
      .select('*')
      .eq('id', trip.vehicle_id)
      .single();

    const tripcost = trip.distance_km * vehicle.rate_per_km;

    const { data, error } = await supabase
      .from('trips')
      .update({ iscompleted: true, tripcost })
      .eq('id', tripId);

    await supabase.from('vehicles').update({ isAvailable: true }).eq('id', trip.vehicle_id);

    if (error) return res.status(400).json({ error: error.message });

    res.json({ message: 'Trip ended successfully', trip: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
