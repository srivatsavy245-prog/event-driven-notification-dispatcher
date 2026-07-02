const db = require("../db/database");

/**
 * Save an event into the events table.
 * @param {string} event_type
 * @param {object} data
 * @returns {number} event_id
 */
function createEvent(event_type, data) {

    const stmt = db.prepare(`
        INSERT INTO events (event_type, payload)
        VALUES (?, ?)
    `);

    const result = stmt.run(
        event_type,
        JSON.stringify(data || {})
    );

    return result.lastInsertRowid;
}

module.exports = {
    createEvent
};