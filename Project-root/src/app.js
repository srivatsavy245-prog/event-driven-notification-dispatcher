const express = require("express");
const morgan = require("morgan");

const eventRoutes = require("./routes/eventRoutes");

const app = express();

/* ------------------------- Middleware ------------------------- */

// Parse JSON requests
app.use(express.json());

// HTTP request logger
app.use(morgan("dev"));

/* ------------------------ Health Check ------------------------ */

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Event Dispatcher API is running."
    });
});

/* -------------------------- API Routes ------------------------ */

app.use("/api/v1/events", eventRoutes);

/* --------------------- Invalid JSON Handler ------------------- */

app.use((err, req, res, next) => {
    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        "body" in err
    ) {
        return res.status(400).json({
            error: "Invalid JSON payload"
        });
    }

    next(err);
});

/* -------------------- Generic Error Handler ------------------- */

app.use((err, req, res, next) => {
    console.error(err);

    return res.status(500).json({
        error: "Internal server error"
    });
});

/* -------------------------- 404 Handler ------------------------ */

app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

module.exports = app;