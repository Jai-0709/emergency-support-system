const { pool } = require('../config/db');

class BloodRequest {
    // Create a new blood request
    static async create(requestData) {
        const { blood_group, city, pincode, urgency } = requestData;

        const query = `
            INSERT INTO blood_requests (blood_group, city, pincode, urgency)
            VALUES (?, ?, ?, ?)
        `;

        try {
            const [result] = await pool.execute(query, [
                blood_group, city, pincode, urgency || 'medium'
            ]);
            return { id: result.insertId, ...requestData, status: 'pending' };
        } catch (error) {
            throw error;
        }
    }

    // Get all blood requests
    static async getAll() {
        const query = 'SELECT * FROM blood_requests ORDER BY created_at DESC';
        const [rows] = await pool.execute(query);
        return rows;
    }

    // Get request by ID
    static async getById(id) {
        const query = 'SELECT * FROM blood_requests WHERE id = ?';
        const [rows] = await pool.execute(query, [id]);
        return rows[0];
    }

    // Update request status
    static async updateStatus(id, status) {
        const query = 'UPDATE blood_requests SET status = ? WHERE id = ?';
        await pool.execute(query, [status, id]);
        return { id, status };
    }
}

module.exports = BloodRequest;
