# TaskFlow - Team Task Management API

A REST API for a software team to create, assign, track, update and delete tasks. Built with Node.js and Express.js for the backend programming project.

## Requirements
- Node.js 18 or newer
- npm
- Postman (for manual API testing)

## Install and run
```bash
npm install
npm start
```

The API starts at `http://localhost:3000`. Development mode is available with `npm run dev`.

## Run automated tests
```bash
npm test
```

The tests use Node.js's built-in test runner and the native Fetch API; no additional test framework is required.

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message and endpoint list |
| GET | `/tasks` | List all tasks |
| GET | `/tasks/:id` | Get one task by ID |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

### Example POST request
`POST http://localhost:3000/tasks`
```json
{
  "title": "Prepare sprint review",
  "description": "Collect the completed work and prepare the team review.",
  "priority": "high",
  "assignee": "Zeynep Aslan"
}
```

Allowed `priority` values: `low`, `medium`, `high`.
Allowed `status` values: `pending`, `in_progress`, `completed`.
`status` defaults to `pending` when a new task is created.

## Postman
Import `postman/TaskFlow-Postman-Collection.json` into Postman. The collection includes create, list, detail, update and delete requests, plus basic response assertions. Set `baseUrl` to `http://localhost:3000`. Run the requests in collection order so the create request stores the new task ID for subsequent requests.

## Logger middleware
Every incoming request is logged to the terminal with its ISO timestamp, HTTP method and endpoint, for example:
```text
[2026-12-14T10:30:00.000Z] POST /tasks
```

## Project structure
```text
MedRoutine-Backend/
├── docs/
│   ├── Project-Introduction.md
│   └── TaskFlow_Project-Introduction.docx
├── middleware/
│   └── logger.js
├── postman/
│   └── TaskFlow-Postman-Collection.json
├── routes/
│   └── tasks.js
├── tests/
│   └── tasks.test.js
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Scope note
Tasks are stored in an in-memory array for this training project and reset when the server process restarts. Advanced filters, search, pagination, authentication, database persistence and reporting routes are optional extensions and are not part of the required scope.