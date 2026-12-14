# TaskFlow - Team Task Management API

## Project Purpose
TaskFlow is a REST API for a software company that needs a simple way to coordinate work across its team. The system allows tasks to be created, assigned to team members, listed, viewed, updated and deleted. The project demonstrates the Node.js and Express.js backend concepts covered in the five-day training program.

## Scenario
A software company wants to follow the work assigned to its employees. Team members and project coordinators need to see each task's description, responsible assignee, priority and current status. The API provides a central task resource for these operations.

## Main Features
- Create a task with a title, description, priority and assignee.
- List all tasks.
- Retrieve a task by its ID.
- Update task details, priority, assignee or status.
- Delete a task.
- Validate required task fields and allowed priority/status values.
- Log each request's HTTP method, endpoint and timestamp through logger middleware.

## Task Data Model
Each task contains `id`, `title`, `description`, `priority`, `assignee`, `status`, `createdAt` and `updatedAt`. Priority values are `low`, `medium` and `high`. Status values are `pending`, `in_progress` and `completed`.

## REST API Design
| Method | Endpoint | Purpose | Success response |
|---|---|---|---|
| GET | `/tasks` | List tasks | 200 OK |
| GET | `/tasks/:id` | Get task details | 200 OK |
| POST | `/tasks` | Create a task | 201 Created |
| PUT | `/tasks/:id` | Update a task | 200 OK |
| DELETE | `/tasks/:id` | Delete a task | 200 OK |

Invalid request data returns `400 Bad Request`. A valid ID that does not match a task returns `404 Not Found`.

## Middleware
The logger middleware runs for incoming requests and records the HTTP method, original endpoint and ISO timestamp in the Node.js terminal.

## Data Storage and Scope
This training version stores tasks in an in-memory array. Records created or updated during a session are reset when the server restarts. Database persistence, authentication, advanced filters, pagination, validation middleware and reporting endpoints are optional extensions and are outside the required five-day scope.