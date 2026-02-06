const express = require('express');
const router = express.Router();
const NgoEventController = require('../controllers/ngoEventController');
const EventRegistrationController = require('../controllers/eventRegistrationController');

// NGO Events routes
router.get('/', NgoEventController.getAllEvents);
router.get('/:id', NgoEventController.getEventById);
router.post('/', NgoEventController.createEvent);

// Event Registration routes
router.post('/register', EventRegistrationController.registerForEvent);
router.get('/registrations', EventRegistrationController.getAllRegistrations);
router.get('/registrations/:event_id', EventRegistrationController.getRegistrationsByEvent);

module.exports = router;
