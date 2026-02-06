const BloodRequest = require('../models/bloodRequest');
const Donor = require('../models/donor');
const SmsService = require('../utils/smsService');

class BloodRequestController {
    // Create a new blood request and notify donors
    static async createRequest(req, res) {
        try {
            const { blood_group, city, pincode, urgency } = req.body;

            // Validate required fields
            if (!blood_group || !city || !pincode) {
                return res.status(400).json({
                    success: false,
                    message: 'Blood group, city, and pincode are required'
                });
            }

            // Validate blood group
            const validBloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
            if (!validBloodGroups.includes(blood_group)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid blood group'
                });
            }

            // Create blood request
            const request = await BloodRequest.create({
                blood_group,
                city,
                pincode,
                urgency: urgency || 'medium'
            });

            // Find eligible donors
            const eligibleDonors = await Donor.findEligibleDonors(blood_group, city, pincode);

            // Send SMS notifications to donors
            let smsResults = [];
            if (eligibleDonors.length > 0) {
                const location = `${city}, ${pincode}`;
                smsResults = await SmsService.notifyDonors(eligibleDonors, blood_group, location);
            }

            res.status(201).json({
                success: true,
                message: 'Blood request created successfully',
                data: {
                    request,
                    eligibleDonors: eligibleDonors.length,
                    donors: eligibleDonors,
                    notifications: smsResults
                }
            });

        } catch (error) {
            console.error('Error creating blood request:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to create blood request',
                error: error.message
            });
        }
    }

    // Get all blood requests
    static async getAllRequests(req, res) {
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

    // Update request status
    static async updateStatus(req, res) {
        try {
            const { id } = req.params;
            const { status } = req.body;

            const validStatuses = ['pending', 'fulfilled', 'cancelled'];
            if (!validStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid status'
                });
            }

            const result = await BloodRequest.updateStatus(id, status);
            res.json({
                success: true,
                message: 'Request status updated',
                data: result
            });

        } catch (error) {
            console.error('Error updating request status:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to update request status',
                error: error.message
            });
        }
    }
}

module.exports = BloodRequestController;
