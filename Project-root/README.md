# Event-Driven Notification Dispatcher

## Project Overview

This project is a lightweight asynchronous notification system built using **Node.js**, **Express.js**, and **SQLite**.

The application exposes an API endpoint that accepts business events (such as `order_placed`). When an event is received, the application:

1. Validates the incoming request.
2. Stores the event in the SQLite `events` table.
3. Creates a notification record with `pending` status.
4. Pushes the notification task into an in-memory queue.
5. Immediately returns a **202 Accepted** response.
6. Processes the notification asynchronously in the background.
7. Updates the notification status as **completed** or **failed**.

The API does **not** wait for the notification processing to finish before responding to the client.

---

# Tech Stack

- Node.js
- Express.js
- SQLite
- better-sqlite3
- Morgan
- dotenv

---

# Project Structure

```
project-root/
│
├── src/
│   ├── app.js
│   ├── server.js
│   ├── controllers/
│   │   └── eventController.js
│   ├── services/
│   │   ├── eventService.js
│   │   ├── notificationService.js
│   │   └── queueWorker.js
│   ├── db/
│   │   ├── database.js
│   │   └── schema.sql
│   └── routes/
│       └── eventRoutes.js
│
├── notifications.db
├── package.json
├── README.md
├── .env.example
└── architecture-diagram.png
```

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd project-root
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the project root.

Example:

```env
PORT=3000
```

---

# SQLite Database Setup

The application automatically creates the SQLite database and required tables during startup.

No manual database setup is required.

Database file:

```
notifications.db
```

Tables created automatically:

- events
- notifications

---

# Running the Application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server starts on:

```
http://localhost:3000
```

---

# API Endpoint

## Create Event

**POST**

```
/api/v1/events
```

---

# Sample Request

```json
{
    "event_type": "order_placed",
    "recipient": "user@example.com",
    "data": {
        "order_id": 101
    }
}
```

---

# Sample Success Response

**HTTP Status**

```
202 Accepted
```

```json
{
    "message": "Event accepted for processing",
    "tracking_id": 1,
    "notification_id": 1,
    "status": "pending"
}
```

---

# Validation Error

**HTTP Status**

```
400 Bad Request
```

```json
{
    "error": "event_type and recipient are required"
}
```

---

# Invalid JSON Error

**HTTP Status**

```
400 Bad Request
```

```json
{
    "error": "Invalid JSON payload"
}
```

---

# Internal Server Error

**HTTP Status**

```
500 Internal Server Error
```

```json
{
    "error": "Internal server error"
}
```

---

# Asynchronous Queue Workflow

The application uses an **in-memory queue** to process notifications asynchronously.

Workflow:

1. Client sends a business event.
2. Event is stored in the `events` table.
3. Notification is created with status `pending`.
4. Notification task is pushed into the in-memory queue.
5. API immediately returns **202 Accepted**.
6. Background worker continuously monitors the queue.
7. Worker simulates notification processing with a random delay between **500 ms and 1000 ms**.
8. A **10% random failure rate** is simulated.
9. Notification status is updated to:
   - `completed`
   - or `failed`
10. If processing fails, `retry_count` is incremented.

---

# Database Tables

## events

| Column | Description |
|---------|-------------|
| id | Event ID |
| event_type | Type of event |
| payload | Event payload |
| created_at | Creation timestamp |

---

## notifications

| Column | Description |
|---------|-------------|
| id | Notification ID |
| event_id | Related Event ID |
| recipient | Notification recipient |
| channel | Notification channel (email) |
| status | pending/completed/failed |
| retry_count | Retry attempts |
| created_at | Creation timestamp |
| updated_at | Last updated timestamp |

---

# Assumptions

- Only **email** notification channel is supported.
- Queue is maintained in memory.
- Notification sending is simulated using a delay.
- Failure rate is randomly simulated (10%).
- Database is created automatically during application startup.

---

# Limitations

- Queue data is lost if the server restarts.
- No retry scheduling beyond incrementing `retry_count`.
- No authentication or authorization.
- No external messaging systems (Redis, RabbitMQ, Kafka, BullMQ) are used.
- Notification sending is simulated and does not send real emails.

---

# Future Improvements

- Add persistent queue support.
- Implement retry scheduling with exponential backoff.
- Support multiple notification channels (SMS, Push Notifications).
- Add authentication and authorization.
- Add logging framework.
- Add unit and integration tests.
- Containerize using Docker.
- Deploy to a cloud platform.

---


# output

![Output images](output1.png)
![Output images](output2.png)

---


# Author

**Y Srivatsav**

Backend Engineering Technical Assessment