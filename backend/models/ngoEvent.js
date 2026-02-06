const { pool } = require('../config/db');

class NgoEvent {
    // Get all NGO events
    static async getAll() {
        const query = 'SELECT * FROM ngo_events ORDER BY date ASC';
        const [rows] = await pool.execute(query);
        return rows;
    }

    // Get event by ID
    static async getById(id) {
        const query = 'SELECT * FROM ngo_events WHERE id = ?';
        const [rows] = await pool.execute(query, [id]);
        return rows[0];
    }

    // Create new event (for admin)
    static async create(eventData) {
        const { title, description, date, location } = eventData;

        const query = `
            INSERT INTO ngo_events (title, description, date, location)
            VALUES (?, ?, ?, ?)
        `;

        const [result] = await pool.execute(query, [title, description, date, location]);
        return { id: result.insertId, ...eventData };
    }
}

module.exports = NgoEvent;
