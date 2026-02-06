const Donor = require('../models/donor');

class DonorController {
    // Register a new donor
    static async registerDonor(req, res) {
        try {
            const { name, blood_group, phone, area, city, pincode, last_donation_date } = req.body;

            // Validate required fields
            if (!name || !blood_group || !phone || !area || !city || !pincode) {
                return res.status(400).json({
                    success: false,
                    message: 'All fields are required except last donation date'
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

            // Create donor
            const donor = await Donor.create({
                name,
                blood_group,
                phone,
                area,
                city,
                pincode,
                last_donation_date: last_donation_date || null
            });

            res.status(201).json({
                success: true,
                message: 'Donor registered successfully',
                data: donor
            });

        } catch (error) {
            console.error('Error registering donor:', error);

            // Handle duplicate phone number
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({
                    success: false,
                    message: 'This phone number is already registered'
                });
            }

            res.status(500).json({
                success: false,
                message: 'Failed to register donor',
                error: error.message
            });
        }
    }

    // Get all donors
    static async getAllDonors(req, res) {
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

    // Check donor eligibility
    static async checkEligibility(req, res) {
        try {
            const { phone } = req.params;
            const eligibility = await Donor.checkEligibility(phone);

            res.json({
                success: true,
                data: eligibility
            });
        } catch (error) {
            console.error('Error checking eligibility:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to check eligibility',
                error: error.message
            });
        }
    }
}

module.exports = DonorController;
