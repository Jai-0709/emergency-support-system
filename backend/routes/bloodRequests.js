const express = require('express');
const router = express.Router();
const BloodRequestController = require('../controllers/bloodRequestController');

// Create a new blood request
router.post('/', BloodRequestController.createRequest);

// Get all blood requests
router.get('/', BloodRequestController.getAllRequests);

// Update request status
router.patch('/:id/status', BloodRequestController.updateStatus);

module.exports = router;
