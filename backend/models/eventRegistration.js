const { pool } = require('../config/db');

class EventRegistration {
    // Register for an event
    static async create(registrationData) {
        const { name, phone, event_id } = registrationData;

        const query = `
            INSERT INTO event_registrations (name, phone, event_id)
            VALUES (?, ?, ?)
        `;

        try {
            const [result] = await pool.execute(query, [name, phone, event_id]);
            return { id: result.insertId, ...registrationData };
        } catch (error) {
            // Check for duplicate registration
            if (error.code === 'ER_DUP_ENTRY') {
                throw new Error('You have already registered for this event');
            }
            throw error;
        }
    }

    // Get all registrations
    static async getAll() {
        const query = `
            SELECT er.*, ne.title as event_title, ne.date as event_date
            FROM event_registrations er
            JOIN ngo_events ne ON er.event_id = ne.id
            ORDER BY er.created_at DESC
        `;
        const [rows] = await pool.execute(query);
        return rows;
    }

    // Get registrations by event
    static async getByEvent(event_id) {
        const query = `
            SELECT * FROM event_registrations 
            WHERE event_id = ?
            ORDER BY created_at DESC
        `;
        const [rows] = await pool.execute(query, [event_id]);
        return rows;
    }

    // Check if user already registered
    static async checkDuplicate(phone, event_id) {
        const query = `
            SELECT * FROM event_registrations 
            WHERE phone = ? AND event_id = ?
        `;
        const [rows] = await pool.execute(query, [phone, event_id]);
        return rows.length > 0;
    }
}

module.exports = EventRegistration;
