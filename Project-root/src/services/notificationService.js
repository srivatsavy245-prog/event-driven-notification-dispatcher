const db = require("../db/database");

/**
 * Create notification
 */
function createNotification(event_id, recipient) {

    const stmt = db.prepare(`
        INSERT INTO notifications
        (
            event_id,
            recipient,
            channel,
            status,
            retry_count
        )
        VALUES (?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
        event_id,
        recipient,
        "email",
        "pending",
        0
    );

    return result.lastInsertRowid;
}

/**
 * Mark notification completed
 */
function markCompleted(notification_id) {

    const stmt = db.prepare(`
        UPDATE notifications
        SET
            status = 'completed',
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    `);

    stmt.run(notification_id);
}

/**
 * Mark notification failed
 */
function markFailed(notification_id) {

    const stmt = db.prepare(`
        UPDATE notifications
        SET
            status = 'failed',
            retry_count = retry_count + 1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    `);

    stmt.run(notification_id);
}

module.exports = {
    createNotification,
    markCompleted,
    markFailed
};