const express = require('express');
const router = express.Router();
const DonorController = require('../controllers/donorController');

// Register a new donor
router.post('/', DonorController.registerDonor);

// Get all donors
router.get('/', DonorController.getAllDonors);

// Check donor eligibility
router.get('/eligibility/:phone', DonorController.checkEligibility);

module.exports = router;
