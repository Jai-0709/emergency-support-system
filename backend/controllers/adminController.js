const Donor = require('../models/donor');
const BloodRequest = require('../models/bloodRequest');
const EventRegistration = require('../models/eventRegistration');

class AdminController {
    // Get all donors for admin panel
    static async getDonors(req, res) {
        try {
            const donors = await Donor.getAll();
            res.json({
                success: true,
                count: donors.length,
                data: donors
            });
        } catch (error) {
            console.error('Error fetching donors:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch donors',
                error: error.message
            });
        }
    }

    // Get all blood requests for admin panel
    static async getBloodRequests(req, res) {
        try {
            const requests = await BloodRequest.getAll();
            res.json({
                success: true,
                count: requests.length,
                data: requests
            });
        } catch (error) {
            console.error('Error fetching blood requests:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch blood requests',
                error: error.message
            });
        }
    }

    // Get all event registrations for admin panel
    static async getEventRegistrations(req, res) {
        try {
            const registrations = await EventRegistration.getAll();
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

    // Get dashboard statistics
    static async getDashboardStats(req, res) {
        try {
            const donors = await Donor.getAll();
            const requests = await BloodRequest.getAll();
            const registrations = await EventRegistration.getAll();

            res.json({
                success: true,
                data: {
                    totalDonors: donors.length,
                    totalBloodRequests: requests.length,
                    totalEventRegistrations: registrations.length,
                    pendingRequests: requests.filter(r => r.status === 'pending').length
                }
            });
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to fetch dashboard statistics',
                error: error.message
            });
        }
    }
}

module.exports = AdminController;
