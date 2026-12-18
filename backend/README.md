# Backend & Mock API

This directory contains the mock REST backend used by the Fitness & Workout Planner frontend during Phase 4.

## What it provides

A json-server instance with pre-loaded data for:

- `GET /users` – registered accounts
- `GET /workouts` – workout sessions
- `GET /exercises` – exercise library
- `GET /measurements` – body measurements
- `POST /auth/login` – demo login (returns a token + user)
- `POST /auth/register` – demo registration

Standard CRUD endpoints (`GET`, `POST`, `PUT`, `DELETE`) are available for `workouts`, `exercises`, and `measurements`.

## Running the mock API

From this folder:

```bash
npm install
npm start
```

The API will be available at `http://localhost:3001`.

### Demo login credentials

| Email | Password |
|-------|----------|
| haifawehbe@gmail.com | Demo1234 |

## Data file

`db.json` holds the initial dataset. Changes made through the API are written back to this file while the server runs.
