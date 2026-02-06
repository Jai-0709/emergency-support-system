const EmergencyService = require('../models/emergencyService');

class EmergencyServiceController {
    // Get emergency services with optional filters
    static async getServices(req, res) {
        try {
            const { type, city, pincode } = req.query;

            let services;

            if (type || city || pincode) {
                services = await EmergencyService.getByTypeAndLocation(type, city, pincode);
            } else {
                services = await EmergencyService.getAll();
            }

            res.json({
                success: true,
                count: services.length,
                data: services
            });

        } catch (error) {
            console.error('Error fetching emergency services:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch emergency services',
                error: error.message
            });
        }
    }

    // Get services by type only
    static async getByType(req, res) {
        try {
            const { type } = req.params;

            const validTypes = ['hospitals', 'police', 'fire', 'ambulance'];
            if (!validTypes.includes(type)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid service type'
                });
            }

            const services = await EmergencyService.getByType(type);

            res.json({
                success: true,
                count: services.length,
                data: services
            });

        } catch (error) {
            console.error('Error fetching services by type:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch services',
                error: error.message
            });
        }
    }
}

module.exports = EmergencyServiceController;
