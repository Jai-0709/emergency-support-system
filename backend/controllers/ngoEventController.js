const NgoEvent = require('../models/ngoEvent');

class NgoEventController {
    // Get all NGO events
    static async getAllEvents(req, res) {
        try {
            const events = await NgoEvent.getAll();

            res.json({
                success: true,
                count: events.length,
                data: events
            });

        } catch (error) {
            console.error('Error fetching NGO events:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch NGO events',
                error: error.message
            });
        }
    }

    // Get event by ID
    static async getEventById(req, res) {
        try {
            const { id } = req.params;
            const event = await NgoEvent.getById(id);

            if (!event) {
                return res.status(404).json({
                    success: false,
                    message: 'Event not found'
                });
            }

            res.json({
                success: true,
                data: event
            });

        } catch (error) {
            console.error('Error fetching event:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch event',
                error: error.message
            });
        }
    }

    // Create new event (for admin)
    static async createEvent(req, res) {
        try {
            const { title, description, date, location } = req.body;

            if (!title || !description || !date || !location) {
                return res.status(400).json({
                    success: false,
                    message: 'All fields are required'
                });
            }

            const event = await NgoEvent.create({
                title,
                description,
                date,
                location
            });

            res.status(201).json({
                success: true,
                message: 'Event created successfully',
                data: event
            });

        } catch (error) {
            console.error('Error creating event:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to create event',
                error: error.message
            });
        }
    }
}

module.exports = NgoEventController;
