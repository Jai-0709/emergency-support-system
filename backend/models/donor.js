const { pool } = require('../config/db');

class Donor {
    // Register a new donor
    static async create(donorData) {
        const { name, blood_group, phone, area, city, pincode, last_donation_date } = donorData;

        const query = `
            INSERT INTO donors (name, blood_group, phone, area, city, pincode, last_donation_date)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        try {
            const [result] = await pool.execute(query, [
                name, blood_group, phone, area, city, pincode, last_donation_date
            ]);
            return { id: result.insertId, ...donorData };
        } catch (error) {
            throw error;
        }
    }

    // Get all donors
    static async getAll() {
        const query = 'SELECT * FROM donors ORDER BY created_at DESC';
        const [rows] = await pool.execute(query);
        return rows;
    }

    // Find eligible donors by blood group and location
    static async findEligibleDonors(blood_group, city, pincode) {
        // Donors are eligible if they donated more than 90 days ago or never donated
        const query = `
            SELECT * FROM donors 
            WHERE blood_group = ? 
            AND (city = ? OR pincode = ?)
            AND (
                last_donation_date IS NULL 
                OR DATEDIFF(CURDATE(), last_donation_date) >= 90
            )
            ORDER BY 
                CASE WHEN pincode = ? THEN 0 ELSE 1 END,
                last_donation_date ASC
        `;

        const [rows] = await pool.execute(query, [blood_group, city, pincode, pincode]);
        return rows;
    }

    // Check if donor is eligible (90-day gap)
    static async checkEligibility(phone) {
        const query = `
            SELECT last_donation_date,
                   DATEDIFF(CURDATE(), last_donation_date) as days_since_donation
            FROM donors 
            WHERE phone = ?
        `;

        const [rows] = await pool.execute(query, [phone]);

        if (rows.length === 0) {
            return { eligible: true, message: 'New donor' };
        }

        const donor = rows[0];
        if (!donor.last_donation_date) {
            return { eligible: true, message: 'Never donated before' };
        }

        const daysSince = donor.days_since_donation;
        if (daysSince >= 90) {
            return { eligible: true, message: `Last donated ${daysSince} days ago` };
        } else {
            const daysRemaining = 90 - daysSince;
            return {
                eligible: false,
                message: `Please wait ${daysRemaining} more days before donating again`
            };
        }
    }
}

module.exports = Donor;
