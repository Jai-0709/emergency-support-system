const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/adminController');

// Admin routes
router.get('/donors', AdminController.getDonors);
router.get('/blood-requests', AdminController.getBloodRequests);
router.get('/event-registrations', AdminController.getEventRegistrations);
router.get('/stats', AdminController.getDashboardStats);

module.exports = router;
