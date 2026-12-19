# Backend & Mock API

This directory contains the mock REST backend used by the Fitness & Workout Planner frontend during Phase 4.

## What it provides

A json-server (v0.17.4) instance with pre-loaded seed data in `db.json` for:

- `GET /users` – registered accounts (also supports `PATCH /users/:id` used by Edit Profile)
- `GET /workouts` – workout sessions
- `GET /exercises` – exercise library (6 seeded exercises)
- `GET /measurements` – body measurements (3 seeded measurements)
- `POST /auth/login` – demo login (validates email/password, returns a demo token + user without password)
- `POST /auth/register` – demo registration (rejects duplicate email with `409`, returns `201` with token + user)

Standard CRUD endpoints (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) are available for `workouts`, `exercises`, `measurements`, and `users`.

## Running the mock API

From this folder:

```bash
npm install
npm start
```

The API will be available at `http://localhost:3001`.

Expected console output:

```
Mock API running at http://localhost:3001
```

### Demo login credentials

| Email | Password |
|---|---|
| haifawehbe@gmail.com | Demo1234 |

## Quick endpoint checks

```bash
curl http://localhost:3001/exercises
curl http://localhost:3001/workouts
curl http://localhost:3001/measurements
```

```bash
# Login
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"haifawehbe@gmail.com","password":"Demo1234"}'
```

```powershell
# PowerShell equivalent
Invoke-RestMethod http://localhost:3001/auth/login -Method Post `
  -ContentType 'application/json' `
  -Body (@{ email = 'haifawehbe@gmail.com'; password = 'Demo1234' } | ConvertTo-Json)
```

## Data file

`db.json` holds the initial seed dataset. Changes made through the API (new workouts, measurements, deleted exercises, registrations, profile updates) are written back to this file while the server runs.

After testing the API manually, restore the clean seed with:

```bash
git restore backend/db.json
```

> `node_modules/` is ignored by `backend/.gitignore` and is not part of the source submission. Run `npm install` to recreate it.

## Notes

- `server.js` uses the relative path `db.json`, so always start it from the `backend/` folder.
- Authentication is a demo mock: tokens are stored in `db.json` under `auth.tokens` and in the browser's localStorage (`fwp_token`), but the mock API does not enforce tokens on CRUD routes.
- The frontend API base URL defaults to `http://localhost:3001` and can be overridden with the `VITE_API_URL` environment variable.
