const EventRegistration = require('../models/eventRegistration');

class EventRegistrationController {
    // Register for an event
    static async registerForEvent(req, res) {
        try {
            const { name, phone, event_id } = req.body;

            // Validate required fields
            if (!name || !phone || !event_id) {
                return res.status(400).json({
                    success: false,
                    message: 'Name, phone, and event ID are required'
                });
            }

            // Check for duplicate registration
            const isDuplicate = await EventRegistration.checkDuplicate(phone, event_id);
            if (isDuplicate) {
                return res.status(400).json({
                    success: false,
                    message: 'You have already registered for this event'
                });
            }

            // Create registration
            const registration = await EventRegistration.create({
                name,
                phone,
                event_id
            });

            res.status(201).json({
                success: true,
                message: 'Successfully registered for the event',
                data: registration
            });

        } catch (error) {
            console.error('Error registering for event:', error);

            if (error.message.includes('already registered')) {
                return res.status(400).json({
                    success: false,
                    message: error.message
                });
            }

            res.status(500).json({
                success: false,
                message: 'Failed to register for event',
                error: error.message
            });
        }
    }

    // Get all registrations
    static async getAllRegistrations(req, res) {
        try {
            const registrations = await EventRegistration.getAll();

            res.json({
                success: true,
                count: registrations.length,
                data: registrations
            });

        } catch (error) {
            console.error('Error fetching registrations:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch registrations',
                error: error.message
            });
        }
    }

    // Get registrations by event
    static async getRegistrationsByEvent(req, res) {
        try {
            const { event_id } = req.params;
            const registrations = await EventRegistration.getByEvent(event_id);

            res.json({
                success: true,
                count: registrations.length,
                data: registrations
            });

        } catch (error) {
            console.error('Error fetching event registrations:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch event registrations',
                error: error.message
            });
        }
    }
}

module.exports = EventRegistrationController;
