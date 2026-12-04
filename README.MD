# Task Manager

A full-stack task manager built with React, Node.js, Express and vanilla CSS.

## Features

- Create, edit and delete tasks.
- Toggle task completion and filter by status.
- Assign priorities: low, medium or high.
- Infinite animated carousel with responsive layout.

## Setup

Requires Node.js 24 (recommended) and npm.

Clone the repository or download the source code.

### Backend

```bash
cd backend
npm install
npm start
```

Runs at http://localhost:4000.

### Frontend

In a separate terminal, from the project root:

```bash
cd frontend
npm install
npm start
```

Runs at http://localhost:3000.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| PATCH | `/api/tasks/:id/toggle` | Toggle completion |

## Design Decisions

- Tasks are stored in memory and reset when the backend restarts.
- Input validation and error handling are managed through Express middleware.
- The carousel uses React and CSS transitions without external carousel libraries, rendering only the previous, current and next cards for multiple tasks.
- HTTP requests are handled using the native Fetch API.

## Development Time

| Phase | Time Spent |
| --- | --- |
| Backend | ... minutes |
| Frontend | ... minutes |
| Styling | ... minutes |
| Testing and debugging | ... minutes |
| Total | ... minutes |