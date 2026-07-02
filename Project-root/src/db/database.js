const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

try {
    console.log("Loading database...");

    // Database path
    const dbPath = path.join(__dirname, "../../notifications.db");
    console.log("Database Path:", dbPath);

    // Create/Open database
    const db = new Database(dbPath);

    // Schema path
    const schemaPath = path.join(__dirname, "schema.sql");
    console.log("Schema Path:", schemaPath);

    // Read schema
    const schema = fs.readFileSync(schemaPath, "utf8");

    // Execute SQL
    db.exec(schema);

    console.log("SQLite database connected.");
    console.log("Tables initialized.");

    module.exports = db;

} catch (err) {
    console.error("Database initialization failed!");
    console.error(err);
    process.exit(1);
}