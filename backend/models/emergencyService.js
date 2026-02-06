const { pool } = require('../config/db');

class EmergencyService {
    // Get all emergency services
    static async getAll() {
        const query = 'SELECT * FROM emergency_services ORDER BY type, city';
        const [rows] = await pool.execute(query);
        return rows;
    }

    // Get services by type and location
    static async getByTypeAndLocation(type, city, pincode) {
        let query = 'SELECT * FROM emergency_services WHERE 1=1';
        const params = [];

        if (type) {
            query += ' AND type = ?';
            params.push(type);
        }

        if (city) {
            query += ' AND city LIKE ?';
            params.push(`%${city}%`);
        }

        if (pincode) {
            query += ' AND pincode = ?';
            params.push(pincode);
        }

        query += ' ORDER BY city, name';

        const [rows] = await pool.execute(query, params);
        return rows;
    }

    // Get services by type only
    static async getByType(type) {
        const query = 'SELECT * FROM emergency_services WHERE type = ? ORDER BY city, name';
        const [rows] = await pool.execute(query, [type]);
        return rows;
    }
}

module.exports = EmergencyService;
