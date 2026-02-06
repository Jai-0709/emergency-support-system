const express = require('express');
const router = express.Router();
const EmergencyServiceController = require('../controllers/emergencyServiceController');

// Get emergency services with optional filters (type, city, pincode)
router.get('/', EmergencyServiceController.getServices);

// Get services by type
router.get('/type/:type', EmergencyServiceController.getByType);

module.exports = router;
