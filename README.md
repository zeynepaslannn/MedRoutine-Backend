# MedRoutine – Medication & Daily Routine Management API

MedRoutine is a beginner-friendly REST API project developed with Node.js and Express.js. It helps users organize reminders they enter themselves, such as medication reminders, skincare routines, and other daily tasks. It does not provide medical advice or recommend medication doses.

## Technologies
- Node.js
- Express.js
- REST API
- JSON
- Middleware
- Postman (for endpoint testing)

## Requirements
- Node.js (LTS recommended)
- npm
- Postman (optional, for testing)

## Installation
1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open the terminal in the project folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the server:

   ```bash
   npm start
   ```

6. Open `http://localhost:3000` in your browser.

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | List all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

### Example POST body
```json
{
  "title": "Evening skincare routine",
  "description": "Complete the personal evening care routine.",
  "category": "routine",
  "scheduledTime": "20:30",
  "priority": "medium"
}
```

Allowed categories: `medication`, `routine`, `other`.
Allowed priorities: `low`, `medium`, `high`.
Allowed statuses: `pending`, `completed`.

## Middleware
The logger middleware records each incoming request's HTTP method, endpoint, and timestamp in the terminal.

## Data Storage Note
This first version uses an in-memory array to keep the project focused on the course requirements. Data is reset when the server restarts. A database can be added as an optional extension later.

## Project Structure
```text
MedRoutine-Backend/
├── middleware/
│   └── logger.js
├── routes/
│   └── tasks.js
├── docs/
│   └── Project-Introduction.md
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
└── server.js
```
