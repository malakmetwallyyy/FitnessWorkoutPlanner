# Testing & Running Guide

**Fitness & Workout Planner — SW 302 User Interface Development — Fall 2026**

A complete practical guide: how to install and run the project, how to run and verify the backend,
how to run the frontend, how to execute the automated tests, and a full set of manual test cases
and end-to-end scenarios you can follow (and show in the demo video).

---

## 1. Quick facts

| Item | Value |
|---|---|
| Repository root | `FitnessWorkoutPlanner_V4.1/` |
| Backend folder | `backend/` |
| Frontend folder | `frontend-react/` |
| Automated tests folder | `frontend-react/tests/` |
| Backend URL | `http://localhost:3001` |
| Frontend dev URL | `http://localhost:5173` |
| Demo login | `haifawehbe@gmail.com` / `Demo1234` |
| Prerequisites | Node.js 20+ (tested on Node 24), npm, Git |
| Test command | `cd frontend-react && npm test` |
| Expected tests | 8 test files, 34 tests, all passing |

> **Offline mode:** the frontend works even when the backend is stopped. It shows an amber
> "Offline mode" banner and keeps using local/`localStorage` data. Start the backend and reload for
> full API sync.

---

## 2. Installation and running (step by step)

Open **two terminals** from the repository root.

### Terminal 1 — start the mock API (backend)

```bash
cd backend
npm install
npm start
```

Expected console output:

```
Mock API running at http://localhost:3001
```

Quick check in a browser or terminal:

```bash
curl http://localhost:3001/exercises
```

You should get a JSON array with 6 exercises.

### Terminal 2 — start the React frontend

```bash
cd frontend-react
npm install
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173/`.

You will be redirected to `/login` because the app is protected. Click **"Use demo account"** to
fill `haifawehbe@gmail.com` / `Demo1234`, then click **Login**.

### Production build and preview (optional)

```bash
cd frontend-react
npm run build
npm run preview
```

`npm run build` outputs the production site to `frontend-react/dist/` (with separate lazy-loaded
chunks for Dashboard, Exercise Library, and Exercise Details).

### Changing the API URL (optional)

The API base URL defaults to `http://localhost:3001`. Override it at build/dev time with:

```bash
# PowerShell
$env:VITE_API_URL="https://your-api.example.com"; npm run dev

# bash
VITE_API_URL=https://your-api.example.com npm run dev
```

---

## 3. Backend verification guide

### 3.1 What the backend provides

- json-server REST routes for `users`, `workouts`, `exercises`, `measurements`.
- Custom auth routes in `backend/server.js`:
  - `POST /auth/login`
  - `POST /auth/register`
- Persistence in `backend/db.json` (changes are written back to this file while server runs).

### 3.2 API test cases

| ID | Method + URL | Request body / notes | Expected result |
|---|---|---|---|
| API-01 | `GET /exercises` | — | `200`, JSON array of 6 exercises |
| API-02 | `GET /exercises/1` | — | `200`, single exercise object (`Barbell Bench Press`) |
| API-03 | `POST /exercises` | JSON with name/category/targetMuscles/difficulty/equipment/description/instructions/safetyTips | `201`, created object with `id` |
| API-04 | `PUT /exercises/:id` | Updated JSON | `200`, updated object |
| API-05 | `DELETE /exercises/:id` | — | `200`, empty object; following `GET` returns `404` |
| API-06 | `GET /workouts` | — | `200`, seeded workouts array |
| API-07 | `POST /workouts` | Workout JSON (name, date, duration, completed, exercises, muscleGroups) | `201`, created workout stored in `db.json` |
| API-08 | `GET /measurements` | — | `200`, 3 seeded measurements |
| API-09 | `POST /measurements` | `{ "date": "2026-12-19", "weight": 75 }` | `201`, new measurement with generated `id` |
| API-10 | `PATCH /users/1` | `{ "name": "Haifa Updated" }` | `200`, user updated; `password` unchanged |
| API-11 | `POST /auth/login` | `{ "email": "haifawehbe@gmail.com", "password": "Demo1234" }` | `200`, `{ token: "demo-token-1", user }` (user has no password field) |
| API-12 | `POST /auth/login` | `{ "email": "haifawehbe@gmail.com", "password": "wrong" }` | `401`, `{ message: "Email or password is incorrect." }` |
| API-13 | `POST /auth/register` | New unique email + fullName/password/dob/gender/goal | `201`, `{ token, user }`; user appended to `db.json` |
| API-14 | `POST /auth/register` | Email that already exists | `409`, duplicate email message |

### 3.3 PowerShell examples (Windows)

```powershell
# GET
Invoke-RestMethod http://localhost:3001/exercises

# Login (valid)
Invoke-RestMethod http://localhost:3001/auth/login -Method Post `
  -ContentType 'application/json' `
  -Body (@{ email = 'haifawehbe@gmail.com'; password = 'Demo1234' } | ConvertTo-Json)

# Login (invalid → 401)
try {
  Invoke-RestMethod http://localhost:3001/auth/login -Method Post `
    -ContentType 'application/json' `
    -Body (@{ email = 'haifawehbe@gmail.com'; password = 'wrong' } | ConvertTo-Json)
} catch {
  $_.Exception.Response.StatusCode.value__
}

# Create a measurement
$body = @{ date = '2026-12-19'; weight = 75; height = 170; waist = 80; chest = 95; calories = 2200 } | ConvertTo-Json
Invoke-RestMethod http://localhost:3001/measurements -Method Post -ContentType 'application/json' -Body $body
```

### 3.4 curl examples (Git Bash / WSL / macOS / Linux)

```bash
curl http://localhost:3001/exercises

curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"haifawehbe@gmail.com","password":"Demo1234"}'

curl -X POST http://localhost:3001/measurements \
  -H "Content-Type: application/json" \
  -d '{"date":"2026-12-19","weight":75,"height":170,"waist":80,"chest":95,"calories":2200}'

curl -X DELETE http://localhost:3001/exercises/7
```

### 3.5 Resetting the database after API tests

API tests (login, register, create/delete) modify `backend/db.json`. To restore the clean seed:

```bash
git restore backend/db.json
```

(Or use `git checkout -- backend/db.json`.) Then restart the backend if it is running.

---

## 4. Running and verifying the frontend

### 4.1 Startup checklist

1. Backend terminal shows `Mock API running at http://localhost:3001`.
2. Frontend terminal shows Vite ready at `http://localhost:5173`.
3. Open `http://localhost:5173/` → redirected to `/login`.
4. Click **Use demo account** then **Login** → toast "Welcome back." → Home page loads.
5. During the first ~0.5 seconds a loading spinner appears (simulated API latency).

### 4.2 What to check on every page

| Page | What to verify |
|---|---|
| Login | Field validation messages; wrong credentials error; demo button; success redirect; protected-route return (`/dashboard` → login → back to `/dashboard`) |
| Register | Validation (short name, invalid email, weak/mismatched password, future/out-of-range DOB); successful registration logs in and lands on Home |
| Home | Welcome with user name; this week's stats cards; next workout or empty state; current routine links; offline banner if API down |
| Dashboard | Total Workouts, Total Duration, Current Streak, weekly activity bars, muscle-group progress bars all render; values change after adding a workout |
| Workout | Timer increments every second; rest timer; editable set weight/reps/done; add set; remove exercise; exercise picker validation; End Workout saves and navigates to Dashboard |
| Exercise Library | Search, category filter, sort, favourites; URL query updates; refresh keeps view; delete confirm modal; optimistic delete + success toast |
| Exercise Details | Correct exercise by ID; favourite & routine toggles persist; instructions and safety tips; unknown ID shows "Exercise Not Found" |
| Measurements | Required weight/date validation; save adds row in table (newest first); toast + success banner; optional fields display "—" |
| Profile | Displays updated name/email/age/gender/goal; links to Edit Profile and Measurements |
| Edit Profile | Change fields → Save → toast → Profile reflects changes |
| Unknown URL | Protected 404 page for logged-in users |

---

## 5. Automated tests

### 5.1 Commands

```bash
cd frontend-react
npm test              # runs all tests once (vitest run)
npm run test:watch    # interactive watch mode
npm run lint          # ESLint (should be clean)
npm run build         # Vite production build
```

Expected test summary:

```
Test Files  8 passed (8)
     Tests  34 passed (34)
```

### 5.2 Test suite breakdown

| File | Focus | Tests |
|---|---|---|
| `tests/storage.test.js` | `saveData`, `getData`, `removeData` | 3 |
| `tests/validation.test.js` | `validateLogin`, `validateRegister`, `isValidEmail`, `isValidPassword` | 8 |
| `tests/useLocalStorage.test.js` | localStorage custom hook | 3 |
| `tests/useDebounce.test.js` | debounce hook with fake timers | 3 |
| `tests/useFetch.test.js` | fetch hook success / HTTP error / refetch | 3 |
| `tests/theme.test.jsx` | ThemeContext light/dark + persistence | 4 |
| `tests/ExerciseCard.test.jsx` | card rendering + favourite/delete callbacks | 4 |
| `tests/AppContext.test.jsx` | API initial load, optimistic delete success/rollback/offline, offline startup, profile update PATCH | 6 |

### 5.3 CI verification

- `.github/workflows/ci.yml` runs on every push/PR to `main`:
  1. `npm install` (Node 20, npm cache)
  2. `npm run lint`
  3. `npm run build`
  4. `npm test`
- Check the repository **Actions** tab → `CI / CD` → latest run should be green.

---

## 6. Manual test cases

Legend — **Type:** F = Functional, U = UI/UX, I = Integration/API, E = Error/Edge, R = Responsive/Accessibility.

### 6.1 Authentication & routing

| ID | Scenario | Steps | Expected result | Type |
|---|---|---|---|---|
| TC-01 | Protected route redirect | Logged out, open `/dashboard` | Redirect to `/login` | F |
| TC-02 | Return after login | From TC-01, login with demo account | Redirected back to `/dashboard` | F |
| TC-03 | Login validation | Submit empty form; then enter `abc` as email | Inline errors for required fields / invalid email | F |
| TC-04 | Invalid credentials | Enter valid email + wrong password | Form error "Email or password is incorrect." | E |
| TC-05 | Demo login | Click "Use demo account" → Login | Fields filled; success toast; lands on Home | F |
| TC-06 | Register validation | Submit empty; then short name, weak password, mismatched confirm, future DOB | Clear inline validation messages; no account created | F |
| TC-07 | Register success | Fill valid data with unique email → Create Account | Toast "Account created."; logged in; redirected to Home | F |
| TC-08 | Logout | Click Log out in Navbar | Redirect to `/login`; protected pages inaccessible | F |
| TC-09 | Public route guard | Logged in, navigate to `/login` | Redirected to `/` | F |
| TC-10 | 404 page | Logged in, open `/does-not-exist` | "Page Not Found" with link home | E |

### 6.2 Home & Dashboard

| ID | Scenario | Steps | Expected result | Type |
|---|---|---|---|---|
| TC-11 | Home summary | Login and open `/` | Welcome name, 3 stat cards, next workout (or "No Upcoming Workouts"), current routine card | F |
| TC-12 | Dashboard stats | Open `/dashboard` | Total Workouts, Total Duration, Current Streak cards and both charts render | F |
| TC-13 | Dashboard update | Complete a workout, return to Dashboard | Total Workouts and Total Duration increase; weekly/week chart shows duration | I |
| TC-14 | Loading states | Reload while backend is running | Spinner shows briefly before content | U |

### 6.3 Exercise Library & Details

| ID | Scenario | Steps | Expected result | Type |
|---|---|---|---|---|
| TC-15 | Search (debounced) | Type `bench` in search box | Results filter ~300 ms after typing stops; URL gets `?search=bench` | F |
| TC-16 | Category filter | Select `Chest` | Only Chest exercises shown; URL `category=Chest` | F |
| TC-17 | Sort | Select `Sort by Difficulty` | Order changes Beginner → Intermediate → Advanced; URL `sort=difficulty` | F |
| TC-18 | URL state survives refresh | Set search/category/sort, press F5 | Same filters and results restored from URL | F |
| TC-19 | Empty state | Search `zzzzzz` | "No exercises found. Try changing your search or filters." | E |
| TC-20 | Favourites persist | Click heart on a card; filter "View Favourites"; refresh | Only favourite shown; heart stays active after refresh | F |
| TC-21 | Delete cancel | Click Delete → Cancel (or press Escape) | Modal closes, exercise remains | U |
| TC-22 | Delete success (optimistic) | Click Delete → Delete | Card disappears immediately, success toast, exercise removed from backend `db.json` | I |
| TC-23 | Exercise details | Click View Details on a card | Details page shows correct name, category, muscles, equipment, difficulty, instructions, safety tips | F |
| TC-24 | Details not found | Open `/exercises/9999` | "Exercise Not Found" with Back to Exercise Library link | E |
| TC-25 | Details favourite/routine | Toggle Add to Routine and Add to Favourites; refresh | Button labels/state persist (localStorage) | F |

### 6.4 Workout logging

| ID | Scenario | Steps | Expected result | Type |
|---|---|---|---|---|
| TC-26 | Timers | Open `/workout`, wait a few seconds; click "Start 90-second rest" | Workout timer increments every second; rest timer counts down from 90 | F |
| TC-27 | Edit sets | Change weight/reps, tick Done, click + Add Set | Values update; new set appends with previous weight/reps copied; Done toggles | F |
| TC-28 | Exercise picker validation | Click + Add Another Exercise → submit without choosing | Error "Choose an exercise from the list or type a custom name." | E |
| TC-29 | Pick library/custom exercise | Choose library exercise; then add custom exercise; try duplicate | Added with one empty set; duplicate rejected with message | F |
| TC-30 | Remove exercise | With 2+ exercises, click Remove on one | Exercise removed, remaining kept | F |
| TC-31 | End workout | Click End Workout | Workout saved via API (or locally offline), success toast, redirected to Dashboard, new workout reflected in stats | I |

### 6.5 Measurements & Profile

| ID | Scenario | Steps | Expected result | Type |
|---|---|---|---|---|
| TC-32 | Measurement validation | Submit empty weight/date | Browser required-field validation blocks submit | F |
| TC-33 | Add measurement | Fill weight 77, date today, optional fields → Save Measurement | Toast "Measurement saved.", success banner, new row at top of table, saved in `db.json` | I |
| TC-34 | Optional fields display | Add measurement with only weight/date | Missing optional cells show "—" | F |
| TC-35 | Edit profile | Edit Profile → change name/goal/age → Save Changes | Toast "Profile updated."; Profile shows new values; `PATCH /users/1` updates `db.json` when API running | I |
| TC-36 | Profile link navigation | Profile → View Measurements; Profile → Edit Profile | Correct pages open | F |

### 6.6 Error handling, offline mode & bonus features

| ID | Scenario | Steps | Expected result | Type |
|---|---|---|---|---|
| TC-37 | Offline startup fallback | Stop backend, reload frontend | Amber offline banner on pages; local seed/localStorage data still displayed; app usable | E |
| TC-38 | Offline delete | With backend stopped, delete an exercise | Removed from UI locally; offline message; no crash | E |
| TC-39 | API warning on pages | With backend stopped, visit Home, Dashboard, Exercise Library, Exercise Details, Workout, Measurements | Banner appears without hiding page content | E |
| TC-40 | Theme toggle + persistence | Toggle Dark in Navbar; refresh; toggle Light | Entire app switches theme; choice survives refresh (`fwp_theme`) | U |
| TC-41 | Keyboard shortcut | Press Ctrl+K (or Cmd+K) anywhere | Navigates to Exercise Library and focuses the search input | U |
| TC-42 | Toast auto-dismiss | Trigger a toast (e.g., login) and wait 5 s | Toast appears top-right and disappears automatically | U |
| TC-43 | Responsive mobile | DevTools 375 px width | Navbar collapses to Menu button; menu opens/closes; cards single column; no horizontal overflow | R |
| TC-44 | Responsive desktop | 1280 px width | Exercise cards 3 columns; tables/forms laid out properly | R |
| TC-45 | Accessibility basics | Tab through Login, open delete modal, press Escape | Visible focus outlines; labels/aria-labels present; Escape closes modal | R |

---

## 7. End-to-end scenarios

### Scenario A — New user journey
1. Open app logged out → redirected to Login.
2. Go to Register, try invalid data → inline errors.
3. Register with valid unique email → account created, toast, Home opens.
4. Go to Exercise Library, search `press`, open Exercise Details, add to routine and favourite.
5. Go to Workout, add exercise, log set, End Workout.
6. Open Dashboard → new workout counted.
7. Open Measurements → add measurement.
8. Edit Profile → change goal → Profile shows updated goal.
9. Log out → log back in with new credentials.
**Expected:** all steps succeed; data persists via backend (and localStorage fallback).

### Scenario B — Exercise Library full flow
1. Open Exercise Library.
2. Type `squat` → after ~300 ms only Barbell Squats shown; URL has `search=squat`.
3. Clear search, choose category `Back` → Pull-Ups and Deadlift; URL updates.
4. Sort by Difficulty → order changes.
5. Refresh page → view restored from URL.
6. Favourite Deadlift → filter View Favourites → only Deadlift; refresh → still favourite.
7. Delete Deadlift (confirm) → card disappears instantly, success toast; `GET /exercises` no longer includes it.
**Expected:** URL state, favourites persistence, optimistic delete all work.

### Scenario C — Offline resilience
1. Stop the backend process (Ctrl+C).
2. Reload frontend.
3. Verify amber offline banner appears while pages still show local data.
4. Add a measurement and complete a workout → saved locally, toasts appear.
5. Delete an exercise → removed locally with offline warning.
6. Start backend again, reload → server data loads again (local-only changes remain in localStorage until synced).
**Expected:** app never shows a blank/blocked page; clear offline feedback.

### Scenario D — Optimistic delete rollback (automated + manual idea)
1. Automated proof: `tests/AppContext.test.jsx` "rolls back an optimistic delete when the API rejects the request".
2. Manual idea: with backend running, the item is removed immediately; if the server returned an error, the item would be restored and an error toast shown.
**Expected:** `deleteExercise` returns `false`, exercises list restored, error stored.

### Scenario E — Responsive & accessibility pass
1. 375 px: menu toggle, single-column cards, workout inputs readable, table scrolls horizontally.
2. 768 px / 1280 px: 2/3-column grids.
3. Keyboard only: tab to controls (focus visible), Ctrl+K shortcut, Escape in modal.
4. Toggle dark mode: contrast remains readable on all pages.
**Expected:** usable and legible at all sizes; keyboard accessible.

---

## 8. Suggested demo video plan (5–8 minutes)

Use this while the backend and frontend are both running, and keep a second browser tab on the
GitHub Actions page and one on the deployed site.

| Time | Demo content |
|---|---|
| 0:00–0:40 | Intro: project name, team, stack, architecture (frontend React + Context + API layer → json-server) |
| 0:40–1:30 | Protected routes: open `/dashboard` logged out → redirect to Login; demo login; show return to Dashboard; validation on Login/Register |
| 1:30–2:15 | Home & Dashboard: stats, streak, charts; mention reactive Context + loading spinner |
| 2:15–3:15 | Exercise Library: debounced search, category, sort, URL updates + refresh, favourites persist, Ctrl+K focus shortcut |
| 3:15–3:55 | Exercise Details: instructions, safety tips, add to routine; then delete exercise in Library → confirm → optimistic removal → success toast; show `backend/db.json` updated |
| 3:55–4:45 | Workout page: timer, rest timer, sets, add set, exercise picker validation, custom exercise, End Workout → Dashboard updated |
| 4:45–5:20 | Measurements form + table; Edit Profile → Profile updated (show PATCH `/users/1` in Network tab / db.json) |
| 5:20–6:10 | Bonus tracks: light/dark theme persistence, custom hooks files (debounce/localStorage/fetch), code splitting build chunks (show `npm run build` output or dist assets), optimistic delete explanation |
| 6:10–7:00 | Testing & CI/CD: run `npm test` → 8 files / 34 tests passing; show `.github/workflows/ci.yml` and green Actions run; show deployed URL refreshing on a deep link |
| 7:00–7:40 | Offline mode: stop backend, reload → amber banner, pages still work; wrap-up |

---

## 9. Troubleshooting

| Problem | Cause / fix |
|---|---|
| Port 3001 or 5173 already in use | Stop the other process, or change backend port in `server.js` and set `VITE_API_URL` for frontend |
| Amber "Offline mode" banner | Backend is not running or not reachable at `http://localhost:3001`; start `backend/` and reload |
| API errors after testing | Test data changed `backend/db.json`; run `git restore backend/db.json` and restart backend |
| Stale local data | DevTools → Application → Local Storage → delete keys starting with `fwp_`, `workouts_v4`, `exercises_v4`, `measurements_v4`, `exerciseFavourites`, `exerciseRoutine`; or clear site data and reload |
| Tests not found / weird failure | Run from `frontend-react/` so `vite.config.js` test settings apply; run `npm install` first |
| Deep link 404 on deployed site | Ensure `vercel.json` (Vercel) or `public/_redirects` (Netlify) is present and redeploy |
| Backend doesn't write `db.json` | Ensure you run from `backend/` (`npm start`) because `server.js` uses relative path `db.json` |

---

## 10. Submission readiness checklist

- [ ] `npm test` in `frontend-react` → 8 files, 34 tests pass
- [ ] `npm run lint` → no errors
- [ ] `npm run build` → succeeds
- [ ] Backend + frontend run locally; demo login works
- [ ] GitHub Actions CI run is green
- [ ] Live deployment URL added to `deployment/README.md` and submission form
- [ ] Demo video recorded (5–8 min) using the plan in section 8
- [ ] Upload Phase 4 documents and bonus documents (see `docs/Submission_Checklist.md`)
