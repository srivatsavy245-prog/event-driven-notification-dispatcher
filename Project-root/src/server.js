require("dotenv").config();

// Initialize SQLite database
require("./db/database");

const app = require("./app");

const { startWorker } = require("./services/queueWorker");

const PORT = process.env.PORT || 3000;

// Start Express server
app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

    // Start background notification worker
    startWorker();

});