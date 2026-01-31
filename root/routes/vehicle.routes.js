const express = require('express');
const router = express.Router();
const { addVehicle, assignDriver, getVehicle } = require('../controllers/vehicle.controller');
const rateLimiter = require('../middlewares/rateLimiter');

// Vehicle routes
router.post('/add', rateLimiter, addVehicle);              // Owner adds vehicle
router.patch('/assign-driver/:vehicleId', assignDriver);   // Owner assigns driver
router.get('/:vehicleId', getVehicle);                     // Get vehicle details

module.exports = router;
