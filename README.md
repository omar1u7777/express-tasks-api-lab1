# Express Tasks API

REST API for managing tasks, built with Express and MariaDB.

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and fill in your database credentials.

Create the database table by running `sql/create-task-table.sql` in MariaDB.

## Run

```bash
npm start
```

Server starts on `http://localhost:3000`.

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/v1/tasks | Get all tasks |
| GET | /api/v1/tasks/:id | Get task by id |
| POST | /api/v1/tasks | Create a task |
| PATCH | /api/v1/tasks/:id | Update a task |
| PUT | /api/v1/tasks/:id | Replace a task |
| DELETE | /api/v1/tasks/:id | Delete a task |

## Test

```bash
npm test
```
