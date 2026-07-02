const {
    markCompleted,
    markFailed
} = require("./notificationService");

const queue = [];

/**
 * Add task to queue
 */
function enqueue(task) {

    queue.push(task);

    console.log(`Task added. Queue Size: ${queue.length}`);
}

/**
 * Background worker
 */
async function startWorker() {

    console.log("Queue Worker Started");

    while (true) {

        if (queue.length === 0) {

            await sleep(200);
            continue;

        }

        const task = queue.shift();

        console.log(
            `Processing Notification ${task.notification_id}`
        );

        const delay = randomDelay();

        await sleep(delay);

        const failed = Math.random() < 0.1;

        if (failed) {

            markFailed(task.notification_id);

            console.log(
                `Notification ${task.notification_id} FAILED`
            );

        } else {

            markCompleted(task.notification_id);

            console.log(
                `Notification ${task.notification_id} COMPLETED`
            );

        }

    }

}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function randomDelay() {

    return Math.floor(
        Math.random() * 500
    ) + 500;

}

module.exports = {
    enqueue,
    startWorker
};