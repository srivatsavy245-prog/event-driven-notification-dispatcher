const { createEvent } = require("../services/eventService");
const { createNotification } = require("../services/notificationService");
const { enqueue } = require("../services/queueWorker");

exports.createEvent = (req, res) => {
    try {

        const { event_type, recipient, data } = req.body;

        // Validate request
        if (!event_type || !recipient) {
            return res.status(400).json({
                error: "event_type and recipient are required"
            });
        }

        // Save event
        const event_id = createEvent(
            event_type,
            data || {}
        );

        // Save notification
        const notification_id = createNotification(
            event_id,
            recipient
        );

        // Push notification into background queue
        enqueue({
            event_id,
            notification_id
        });

        // Immediate response
        return res.status(202).json({
            message: "Event accepted for processing",
            tracking_id: event_id,
            notification_id,
            status: "pending"
        });

    } catch (error) {

        console.error("Controller Error:", error);

        return res.status(500).json({
            error: "Internal server error"
        });

    }
};