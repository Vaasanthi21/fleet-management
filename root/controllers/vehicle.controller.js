const supabase = require('../config/supabase');

exports.addVehicle = async (req, res) => {
  try {
    const { name, registration_number, allowed_passengers, rate_per_km, owner_id } = req.body;

    const { data, error } = await supabase
      .from('vehicles')
      .insert([{ name, registration_number, allowed_passengers, rate_per_km, owner_id }]);

    if (error) return res.status(400).json({ error: error.message });

    res.status(201).json({ message: 'Vehicle added successfully', vehicle: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.assignDriver = async (req, res) => {
  try {
    const { vehicleId } = req.params;
    const { driver_id } = req.body;

    const { data, error } = await supabase
      .from('vehicles')
      .update({ driver_id })
      .eq('id', vehicleId);

    if (error) return res.status(400).json({ error: error.message });

    res.json({ message: 'Driver assigned successfully', vehicle: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getVehicle = async (req, res) => {
  try {
    const { vehicleId } = req.params;

    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .eq('id', vehicleId)
      .single();

    if (error) return res.status(404).json({ error: 'Vehicle not found' });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
