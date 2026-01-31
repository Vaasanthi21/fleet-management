const express = require('express');
const router = express.Router();
const { createTrip, updateTrip, getTrip, deleteTrip, endTrip } = require('../controllers/trip.controller');

// Trip routes
router.post('/create', createTrip);              // Customer creates trip
router.patch('/update/:tripId', updateTrip);     // Update trip
router.get('/:tripId', getTrip);                 // Get trip details
router.delete('/delete/:tripId', deleteTrip);    // Delete trip
router.patch('/end/:tripId', endTrip);           // End trip (calculate cost, mark complete)

module.exports = router;
