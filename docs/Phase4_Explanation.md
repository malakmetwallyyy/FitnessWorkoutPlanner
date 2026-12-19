# Phase 4 — Advanced Frontend Features & Data Integration

**Complete explanation (for students, reviewers, and AI assistants)**

| Item | Value |
|---|---|
| Course | SW 302 – User Interface Development |
| Institution | Zewail City of Science, Technology and Innovation |
| Semester | Fall 2026 |
| Project | Fitness & Workout Planner |
| Phase | Phase 4 — Advanced Frontend Features & Data Integration |
| Frontend | React 19 + Vite + Tailwind CSS v4 + React Router v7 |
| Backend | Mock REST API (json-server 0.17.4) on `http://localhost:3001` |
| Frontend URL | `http://localhost:5173` |
| Demo login | `haifawehbe@gmail.com` / `Demo1234` |

---

## 1. What this document is

This file explains **everything implemented for Phase 4** in the Fitness & Workout Planner:
what each requirement means, where it is implemented, how the pieces connect, and how to verify
each feature. It is written so that a human reviewer or any AI assistant can read this single file
and understand the whole Phase 4 implementation without opening the code first.

Related documents:
- `docs/Bonus_Explanation.md` — detailed explanation of the four bonus tracks.
- `docs/Testing_and_Running_Guide.md` — setup, API verification, test cases, and manual scenarios.
- `docs/Project_Report.md` — formal project report.

---

## 2. Phase 4 goals and how they are met

| Phase 4 goal | How it is implemented | Main files | How to verify |
|---|---|---|---|
| Mock REST API | json-server backend with `db.json` seed data plus custom `/auth/login` and `/auth/register` endpoints | `backend/server.js`, `backend/db.json`, `backend/package.json` | Run `npm start` in `backend/`; open `http://localhost:3001/exercises` |
| API service layer | Central `request()` helper using `fetch()`, `async/await`, `try/catch`, JSON headers, 500 ms simulated latency, and clear error messages | `frontend-react/src/services/api.js`, `src/services/index.js` | Watch loading spinners for ~0.5 s; stop backend to see the offline banner |
| End-to-end CRUD | Create workouts and measurements; read exercises, workouts, measurements; update profile (PATCH `/users/:id`); delete exercises (DELETE) | `AppContext.jsx`, `Workout.jsx`, `Measurements.jsx`, `EditProfile.jsx`, `ExerciseLibrary.jsx` | Follow the CRUD scenarios in `Testing_and_Running_Guide.md` |
| Global state management | React Context (`AppContext`) holds user, session, token, workouts, exercises, measurements, loading, and error state | `src/context/AppContext.jsx` | Log in, add a workout/measurement, navigate between pages — all pages stay in sync |
| Authentication & route protection | Demo auth via API with local fallback; protected routes redirect unauthenticated users to `/login` and remember the intended page | `AppContext.jsx`, `PublicRoute.jsx`, `ProtectedLayout.jsx`, `Login.jsx`, `Register.jsx` | Visit `/dashboard` while logged out → redirected to `/login`; after login you return to `/dashboard` |
| Form validation | Login/Register validators, workout exercise-picker validation, HTML5 required/min/max checks, inline error messages | `src/utils/validation.js`, `Login.jsx`, `Register.jsx`, `Workout.jsx`, `Measurements.jsx` | Submit empty/invalid forms and check error messages |
| Loading states | Full-page spinner while initial API data loads, plus page-level loading UI in Home, Dashboard, Exercise Library, Exercise Details | `LoadingSpinner.jsx`, pages | Reload with backend running: spinner appears for ~0.5 s |
| Error handling | Non-blocking `ApiWarning` banner on Home, Dashboard, Exercise Library, Exercise Details, Workout, and Measurements when API is unreachable; local mock data keeps the UI working; optimistic delete rolls back if the server rejects | `ApiWarning.jsx`, `AppContext.jsx`, pages | Stop backend and reload → banner appears but pages still show data |
| Toasts | Global toast system for success/error feedback (login, register, workout saved, measurement saved, profile updated, exercise deleted) | `ToastProvider.jsx`, `Toast.jsx` | Trigger any of those actions; toast appears top-right and auto-dismisses |
| Responsive design | Tailwind responsive grids, mobile menu in Navbar, responsive tables and forms | Tailwind classes across components/pages | Resize browser to 375 px, 768 px, 1280 px |
| Accessibility | Semantic HTML, labels, `aria-label`, `aria-pressed`, `aria-live`, focus-visible outlines, Escape closes modal, reduced-motion support | Components, `index.css` | Tab through the app; press Escape in delete modal; use Ctrl+K |

---

## 3. Architecture and data flow

```
┌─────────────────────────────────────────────────────────────────────┐
│  React frontend (frontend-react/)                                   │
│                                                                     │
│  Pages (Home, Dashboard, ExerciseLibrary, Workout, Measurements…)   │
│        │  read state / call actions via useContext(AppContext)      │
│        ▼                                                            │
│  AppContext (global state + auth + CRUD actions + localStorage)     │
│        │  calls functions from services/index.js                    │
│        ▼                                                            │
│  services/api.js  →  fetch(BASE_URL + endpoint)                     │
└─────────────────────────────────────────────────────────────────────┘
                              │ HTTP JSON
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│  Mock REST API (backend/server.js — json-server)                    │
│  custom routes: POST /auth/login, POST /auth/register               │
│  resource routes: /exercises, /workouts, /measurements, /users      │
│  persistence: backend/db.json                                       │
└─────────────────────────────────────────────────────────────────────┘
```

**Startup flow**

1. `main.jsx` renders `<App />` inside `StrictMode`.
2. `App.jsx` wraps the app with `ThemeProvider` → `ToastProvider` → `AppProvider` → `BrowserRouter`.
3. `AppProvider` initialises state from `localStorage` (if present) or local seed data.
4. `AppProvider` runs `loadInitialData()`: it calls `getExercises()`, `getWorkouts()`, and
   `getMeasurements()` in parallel (`Promise.all`).
   - If the API responds, the state is replaced with server data.
   - If the API is unreachable, `error` is set to an offline message and the local seed data stays
     in place. Pages show a warning banner (`ApiWarning`) **and still render normally**.
5. Every state change is persisted back to `localStorage` by small `useEffect` hooks.

**CRUD flow example (delete exercise, optimistic UI)**

1. User clicks Delete on an exercise card → `ConfirmModal` opens.
2. On confirm, `ExerciseLibrary` calls `deleteExercise(id)` from `AppContext`.
3. `AppContext.deleteExercise` removes the item from state **immediately** (optimistic update).
4. It calls `api.deleteExercise(id)` → `DELETE /exercises/:id`.
5. On success: success toast is shown. On a server error: the previous list is restored and the
   page shows an error toast. If the API is simply offline, the deletion is kept locally so the app
   remains usable without the backend (offline/local mode).

---

## 4. Backend — mock REST API

Location: `backend/`

- `server.js` creates a json-server instance with default middlewares and JSON body parser.
- `db.json` is the database file with collections: `users`, `workouts`, `exercises`,
  `measurements`, `auth.tokens`.
- Custom endpoints:
  - `POST /auth/login` — validates email/password against `users`, returns
    `{ token: "demo-token-<id>", user }` (password removed) or `401` with a message.
  - `POST /auth/register` — checks duplicate email (`409` if taken), creates the user with a
    calculated age, appends a token, returns `201` with `{ token, user }`.
- All json-server REST routes work on every collection (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`).

**Endpoints used by the frontend**

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/login` | Log in with email + password |
| POST | `/auth/register` | Create a new account |
| GET | `/exercises` | Load exercise library (startup) |
| POST | `/exercises` | Create exercise (available in the service/context API, no dedicated UI form) |
| PUT | `/exercises/:id` | Update exercise (available in the service/context API) |
| DELETE | `/exercises/:id` | Delete exercise from Exercise Library |
| GET | `/workouts` | Load workouts (startup) |
| POST | `/workouts` | Save a completed workout from active workout page |
| PUT | `/workouts/:id` | Update workout (service/context) |
| DELETE | `/workouts/:id` | Delete workout (service/context) |
| GET | `/measurements` | Load measurements (startup) |
| POST | `/measurements` | Save a new body measurement |
| PUT | `/measurements/:id` | Update measurement (service/context) |
| PATCH | `/users/:id` | Update profile fields (merges fields, keeps password) |

**Running the backend**

```bash
cd backend
npm install
npm start
# Mock API running at http://localhost:3001
```

Optional: the frontend API base URL can be changed at build time with `VITE_API_URL`
(default: `http://localhost:3001`).

---

## 5. API service layer

Files: `frontend-react/src/services/api.js` and `frontend-react/src/services/index.js`

- `BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'`
- `SIMULATED_DELAY = 500` ms so loading states are visible during the demo.
- `request(endpoint, options)`:
  - waits 500 ms;
  - calls `fetch(url, { ...options, headers: { 'Content-Type': 'application/json' } })`;
  - throws a clear `Error` for non-2xx responses (uses JSON `message` if available);
  - converts network failures into:
    `"Network error: unable to reach the API. Is the mock server running?"`;
  - returns `null` for `204` responses, otherwise parses JSON.
- Exported service functions:
  - Exercises: `getExercises`, `getExercise`, `createExercise`, `updateExercise`, `deleteExercise`
  - Workouts: `getWorkouts`, `getWorkout`, `createWorkout`, `updateWorkout`, `deleteWorkout`
  - Measurements: `getMeasurements`, `createMeasurement`, `updateMeasurement`, `deleteMeasurement`
  - Users/Auth: `updateUser`, `loginUser`, `registerUser`
- `services/index.js` re-exports every function so pages/context import from one place.

---

## 6. Global state, authentication, and persistence

File: `frontend-react/src/context/AppContext.jsx`

**State kept in Context**

| State | Initial value | Purpose |
|---|---|---|
| `users` | `localStorage('fwp_users')` or `[demoUser]` | Registered accounts available for local fallback |
| `sessionId` | `localStorage('fwp_session')` | ID of the logged-in account |
| `token` | `localStorage('fwp_token')` | Demo token returned by login/register |
| `workouts` | `localStorage('workouts_v4')` or seed workouts | Workout sessions |
| `exercises` | `localStorage('exercises_v4')` or seed exercises | Exercise library |
| `measurements` | `localStorage('measurements_v4')` or seed measurements | Body measurements |
| `loading` | `true` initially, `false` after initial load | Loading spinner state |
| `error` | `null` or API error message | Offline/error banner |

**Derived values:** `currentAccount` (found by `sessionId`), `user` (password stripped),
`isAuthenticated`.

**Auth functions**

- `login(email, password)`: tries `POST /auth/login` first; on success stores session/token and
  adds the user to `users` if missing. If the API is unavailable or rejects, it falls back to
  matching email/password in local `users`. Returns `null` on success or an error message string.
- `register(values)`: tries `POST /auth/register`; falls back to local account creation if the API
  is down. Prevents duplicate emails in local mode. Returns `null` or an error message.
- `logout()`: clears `sessionId` and `token`, removes `fwp_token`.
- `updateUser(changes)`: updates local state immediately (persisted to `localStorage`) and sends a
  best-effort `PATCH /users/:id` to the API.

**Persistence keys in localStorage**

| Key | Contents |
|---|---|
| `fwp_users` | Array of accounts |
| `fwp_session` | Logged-in account ID |
| `fwp_token` | Demo auth token |
| `workouts_v4` | Workouts array |
| `exercises_v4` | Exercises array |
| `measurements_v4` | Measurements array |
| `fwp_theme` | `"light"` or `"dark"` |
| `exerciseFavourites` | Array of favourite exercise IDs |
| `exerciseRoutine` | Array of routine exercise IDs |

**CRUD actions in Context**

- `addWorkout`, `updateWorkout`, `deleteWorkout`
- `addExercise`, `updateExercise`, `deleteExercise` (optimistic delete with rollback when the
  server rejects; local success when the API is offline)
- `addMeasurement`, `updateMeasurement`, `deleteMeasurement`
- On API failure for add/update/delete actions, Context falls back to a local record
  (`id: Date.now()`) and updates the UI so the application remains usable.

**Route protection**

- `ProtectedLayout.jsx`: if `user` is null → `<Navigate to="/login" replace state={{ from: location.pathname }} />`.
  Otherwise renders Navbar + `<Outlet />` + Footer.
- `PublicRoute.jsx`: if `user` exists → redirect to `/`. Otherwise render Login/Register.
- `Login.jsx` reads `location.state?.from` and navigates back there after a successful login.

**Demo credentials**

| Email | Password |
|---|---|
| `haifawehbe@gmail.com` | `Demo1234` |

The Login page also has a **"Use demo account"** button that fills these credentials.

---

## 7. Routing and code splitting

File: `frontend-react/src/App.jsx`

| Route | Page | Access | Loading strategy |
|---|---|---|---|
| `/login` | Login | Public only | Eager |
| `/register` | Register | Public only | Eager |
| `/` | Home | Protected | Eager |
| `/dashboard` | Dashboard | Protected | `React.lazy` (separate chunk) |
| `/workout` | Workout | Protected | Eager |
| `/exercises` | ExerciseLibrary | Protected | `React.lazy` (separate chunk) |
| `/exercises/:id` | ExerciseDetails | Protected | `React.lazy` (separate chunk) |
| `/measurements` | Measurements | Protected | Eager |
| `/profile` | Profile | Protected | Eager |
| `/edit-profile` | EditProfile | Protected | Eager |
| `*` | NotFound | Protected layout | Eager |

`Suspense` wraps the routes with a centered `LoadingSpinner` as fallback. The production build
splits `Dashboard`, `ExerciseLibrary`, and `ExerciseDetails` into separate JS chunks (see the
`dist/assets/` output after `npm run build`).

---

## 8. Pages and what each one does

| Page | File | Key behaviour |
|---|---|---|
| Login | `src/pages/Login.jsx` | Validates fields (`validateLogin`), calls `login()`, shows field/form errors, demo button, success toast, redirects back to intended page |
| Register | `src/pages/Register.jsx` | Validates full name, DOB (age 12–100), email, password (8+ chars, letters + numbers), confirm password; calls `register()`; success toast → Home |
| Home | `src/pages/Home.jsx` | Welcome message, this week's completed workouts count and total duration, current streak, next upcoming workout, current routine card; offline warning banner |
| Dashboard | `src/pages/Dashboard.jsx` | Completed workouts total, total duration, current streak, weekly activity bar chart, muscle-group progress bars; offline warning banner |
| Exercise Library | `src/pages/ExerciseLibrary.jsx` | Debounced search, category filter, sort by name/difficulty, favourites filter, URL sync, delete with confirm modal + optimistic UI, empty state, loading spinner, offline banner |
| Exercise Details | `src/pages/ExerciseDetails.jsx` | Finds exercise by `:id`, image/category/name/target muscles/equipment/difficulty, add to routine + favourite toggles (localStorage), step-by-step instructions, safety tips, not-found state |
| Workout | `src/pages/Workout.jsx` | Live workout timer, rest timer (90 s), set rows with weight/reps/done, add/remove sets, exercise picker from library or custom name with validation, End Workout saves via `addWorkout()` and navigates to Dashboard with toast |
| Measurements | `src/pages/Measurements.jsx` | Form for date/weight/height/waist/chest/calories (HTML validation), saves via `addMeasurement()`, success banner + toast, sorted table of previous measurements |
| Profile | `src/pages/Profile.jsx` | Displays user name, email, age, gender, current goal, profile image, link to Edit Profile and Measurements |
| Edit Profile | `src/pages/EditProfile.jsx` | Edits name, email, age, gender, goal; calls `updateUser()` (local + PATCH API best effort), toast, returns to Profile |
| NotFound | `src/pages/NotFound.jsx` | Friendly 404 with link back home |

---

## 9. Forms and validation

File: `frontend-react/src/utils/validation.js`

- `isRequired(value)` — non-empty trimmed string.
- `isValidEmail(email)` — regex `^[^\s@]+@[^\s@]+\.[^\s@]+$`.
- `isValidPassword(password)` — at least 8 characters.
- `passwordsMatch(password, confirmPassword)`.
- `calculateAge(dob)` — full-year age calculation accounting for month/day.
- `validateLogin({ email, password })` — required email + valid format; required password.
- `validateRegister(values)` — full name ≥ 3 chars; DOB required, not future, age 12–100; valid
  unique-format email; password ≥ 8 chars with letters and numbers; confirm password matches.

Form UX:
- `InputField` displays label, input, optional hint, and field error with `aria-invalid` / error text.
- Errors clear as the user edits that field.
- `Workout` exercise picker validates: must choose/enter a name and cannot add duplicates.
- `Measurements` and `EditProfile` use HTML5 `required`, `min`, `type` constraints.

---

## 10. Loading, error, toast, and offline handling

| Mechanism | File | Behaviour |
|---|---|---|
| Loading spinner | `components/LoadingSpinner.jsx` | Animated spinner with `role="status"` and text; used on initial load and lazy route Suspense fallback |
| API warning banner | `components/ApiWarning.jsx` | Amber non-blocking banner (`role="status"`, `aria-live="polite"`) showing `error`; rendered on Home, Dashboard, Exercise Library, Exercise Details, Workout, and Measurements while content still renders from local data |
| Offline fallback | `AppContext.jsx` | On startup failure keeps local seed/localStorage data; add/update actions create local records when API fails; `deleteExercise` distinguishes offline (keep local deletion) from server rejection (rollback + error) |
| Optimistic delete | `AppContext.jsx` + `ExerciseLibrary.jsx` | Item disappears instantly; success toast on success; rollback + error toast on server rejection |
| Toast system | `components/ToastProvider.jsx`, `Toast.jsx` | `showToast(message, type)` with success/error/info icons, auto-dismiss after 5 s, close button |
| Route guards | `ProtectedLayout.jsx`, `PublicRoute.jsx` | Redirect unauthenticated users to Login, authenticated users away from Login/Register |
| 404 | `NotFound.jsx` | Catch-all `*` route |

---

## 11. Accessibility and responsive design

- Semantic landmarks: `<header>`, `<nav aria-label="Main navigation">`, `<main>`, `<footer>`,
  `<article>`, `<section>`.
- Every input has a label or `aria-label`; icon-only buttons have descriptive `aria-label`.
- Toggle buttons use `aria-pressed`; modal uses `role="dialog"`, `aria-modal`, `aria-labelledby`.
- Toasts use live regions; loading spinner uses `role="status"`.
- Visible focus styles via `:focus-visible` outline in `index.css`.
- Escape closes `ConfirmModal`; Ctrl/Cmd+K opens Exercise Library and focuses search.
- `prefers-reduced-motion` disables animations/transitions.
- Responsive Tailwind layouts: mobile menu in Navbar, 1/2/3-column grids, horizontal scroll for
  the measurements table, wrapping forms and buttons.

---

## 12. Project structure (Phase 4 relevant)

```
FitnessWorkoutPlanner_V4.1/
├─ backend/
│  ├─ db.json              # Mock database (users, workouts, exercises, measurements, auth)
│  ├─ server.js            # json-server + /auth/login + /auth/register
│  └─ package.json         # npm start → node server.js
├─ frontend-react/
│  ├─ public/              # media + _redirects for Netlify SPA routing
│  ├─ src/
│  │  ├─ components/       # Reusable UI: Navbar, Button, InputField, Modal, Toast, ApiWarning…
│  │  ├─ context/          # AppContext (global state), ThemeContext (light/dark)
│  │  ├─ data/             # Local seed data (also used as offline fallback)
│  │  ├─ hooks/            # useDebounce, useFetch, useLocalStorage
│  │  ├─ pages/            # Route pages
│  │  ├─ services/         # api.js fetch layer + index.js re-exports
│  │  ├─ utils/            # storage.js, validation.js, calculations.js
│  │  ├─ App.jsx           # Routing + lazy loading + providers
│  │  └─ main.jsx          # Entry point
│  ├─ tests/               # Vitest + React Testing Library (8 files, 34 tests)
│  ├─ vercel.json          # SPA rewrite for Vercel
│  └─ vite.config.js       # Vite + Tailwind + Vitest config
├─ .github/workflows/ci.yml # GitHub Actions: lint + build + tests
├─ docs/                   # Reports, explanations, guides
└─ deployment/README.md    # Deployment instructions
```

---

## 13. Verification checklist for Phase 4

- [ ] Backend starts and `GET http://localhost:3001/exercises` returns 6 exercises.
- [ ] `POST /auth/login` with demo credentials returns a token and user.
- [ ] Frontend loads with spinner, then shows Home with data.
- [ ] Visiting a protected route while logged out redirects to Login; after login returns to it.
- [ ] Register a new account, log out, log back in (API or local fallback).
- [ ] Exercise Library: search (debounced), filter, sort, URL params update, refresh preserves view.
- [ ] Favourite an exercise; refresh — favourite persists.
- [ ] Delete an exercise: confirm modal → optimistic removal → toast → backend `db.json` updated.
- [ ] Add a workout from Workout page: timer, sets, add exercise validation, End Workout → Dashboard shows it.
- [ ] Add a measurement: validation, saved row appears in table and in `db.json`.
- [ ] Edit profile: change fields → Profile shows changes; `db.json` user updated when API is running.
- [ ] Stop backend and reload: offline banner appears; pages still show local data.
- [ ] With backend stopped, delete an exercise: removed locally with offline message (kept locally).
- [ ] Server error case (covered by automated test): optimistic delete rolls back with error toast.
- [ ] `npm test` passes 8 files / 34 tests; `npm run lint` clean; `npm run build` succeeds.
- [ ] GitHub Actions workflow shows green run on push/PR to `main`.
