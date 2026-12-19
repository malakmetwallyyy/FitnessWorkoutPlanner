# Fitness & Workout Planner 🏋️

A responsive React web application designed to help users plan workouts, explore exercises, record workout activities, and track their fitness progress through an interactive dashboard.

## About the Project

The Fitness & Workout Planner aims to make workout management easier by helping users organize workout routines, record exercise activities, browse an exercise library, and monitor their fitness progress.

This project is being developed as part of **SW 302 – User Interface Development Course** at Zewail City of Science, Technology and Innovation, Fall 2026.

## Features

- **User Authentication:** Register, log in, and log out using the mock REST API authentication endpoints with a local fallback.
- **Home Page:** View a welcome message, weekly workout summary, current streak, and upcoming workout.
- **Workout Dashboard:** View workout statistics, weekly activity, muscle-group summaries, and progress visualizations.
- **Exercise Library:** Search (debounced), filter, sort, manage favourites, and browse exercises with URL-synced state.
- **Exercise Details:** View exercise instructions, target muscles, equipment, difficulty, and safety tips.
- **Workout Logging:** Start workouts, pick or add exercises, manage sets (weight, reps, done), use workout/rest timers, and record completed sessions.
- **User Profile:** View and edit personal information and fitness goals (persisted locally and via API `PATCH /users/:id`).
- **Progress Tracking:** Add and view body measurements and monitor fitness progress.
- **Data Persistence:** localStorage keeps user, workouts, exercises, measurements, favourites, and theme between visits.
- **API Integration:** Mock REST backend (json-server) with `fetch()` service layer, async/await, loading/error states, toast notifications, and optimistic delete with rollback.
- **Offline Resilience:** If the mock API is not running, the app keeps working with local data and shows a non-blocking offline warning banner.
- **Bonus Features:** Code splitting + memoization, custom hooks + URL state, light/dark theme + keyboard shortcuts + optimistic UX, and Vitest tests + GitHub Actions CI + deployment configs.
- **Responsive Design:** Desktop, tablet, and mobile layouts with accessible components.

## Technologies

- **React 19** — reusable components, hooks, Context, lazy loading
- **Vite 8** — development server and production build tool
- **JavaScript (ES6+)** — application logic and data handling
- **Tailwind CSS v4** — styling, dark mode, responsive layouts
- **React Router v7** — client-side routing, protected routes, URL search params
- **Browser localStorage** — client-side persistence
- **json-server 0.17** — mock REST backend for Phase 4 API integration
- **Vitest + React Testing Library** — automated tests (8 files, 34 tests)
- **GitHub Actions** — CI (lint + build + tests)

## Team Members

| Name | ID | Role |
|---|---|---|
| Malak Metwally | 202401538 | Team Representative |
| Mariam Sherif | 202401189 | Team Member |
| Osama Mohsen | 202401039 | Team Member |

## Repository Structure

| Folder | Description |
|---|---|
| `/backend` | Mock REST API (json-server) with `db.json`, `server.js`, and auth endpoints |
| `/docs` | Project report, Phase 4 & Bonus explanations, testing/running guide, PDFs, and submission checklist |
| `/frontend` | Phase 2 static HTML prototype |
| `/frontend-react` | Phase 3 + Phase 4 React + Vite + Tailwind source code and tests |
| `/tests` | Testing overview (actual Vitest tests are in `frontend-react/tests/`) |
| `/deployment` | Deployment instructions and live hosting info |
| `.github/workflows/ci.yml` | GitHub Actions CI workflow |

## Running the Application Locally

### Prerequisites

- Node.js 20+ (tested on Node 24)
- npm
- Git

### 1) Start the mock API (backend)

```bash
cd backend
npm install
npm start
```

The API runs at `http://localhost:3001`.

### 2) Start the React frontend

```bash
cd frontend-react
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173/`).

### Demo login credentials

| Email | Password |
|---|---|
| haifawehbe@gmail.com | Demo1234 |

## Data and Authentication

The application uses the mock REST backend for exercises, workouts, measurements, auth, and profile updates. When the API is not running, the app falls back to local mock data (plus an offline warning banner) so it still works.

React Context (`AppContext`) shares application data and actions between pages. Browser localStorage preserves user information, workouts, exercises, measurements, favourites, and theme between sessions.

## Scripts (in `frontend-react/`)

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build (lazy routes split into chunks) |
| `npm run preview` | Preview production build |
| `npm test` | Run Vitest test suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |

## Project Status

**Phase 4 — Advanced Frontend Features & Data Integration**

The application is integrated with a mock REST API, performs CRUD operations end-to-end (create workouts and measurements, read collections, update profile, delete exercises), uses centralized global state via React Context, validates forms, handles loading/error/offline states, and shows toast notifications across pages.

## UI/UX Design

The UI/UX design and wireframes for the Fitness & Workout Planner were created using Figma.

[View Figma Design](https://www.figma.com/make/bKcGDnDMRCkYMR5HI5lGav/Fitness-Workout-Planner-UI?p=f&t=FjZDvHs9df5HIZQs-0&preview-route=%2Flogin)

## Bonus Features Implemented

| Track | Feature | Files | How to test |
|---|---|---|---|
| **1** | Performance & Code Splitting | `frontend-react/src/App.jsx` (`React.lazy` + `Suspense`), `frontend-react/src/components/ExerciseCard.jsx` (`React.memo`), `frontend-react/src/pages/ExerciseLibrary.jsx` (`useMemo`, `useCallback`) | Open the app; routes load on demand. `npm run build` shows separate chunks. Exercise cards re-render only when their own data changes. |
| **2** | Custom Hooks & URL State | `frontend-react/src/hooks/useDebounce.js`, `useFetch.js`, `useLocalStorage.js`; used in `ExerciseLibrary.jsx` (`useDebounce`, `useLocalStorage`, `useSearchParams`) and `ExerciseDetails.jsx` | Type in the search bar (debounced 300 ms). Filter/sort exercises; the URL updates and survives refresh. Favourites persist. |
| **3** | Rich Interactive UX | `frontend-react/src/context/ThemeContext.jsx` (light/dark + localStorage), `frontend-react/src/components/KeyboardShortcuts.jsx` (Ctrl+K opens library + focuses search), optimistic delete with rollback in `AppContext.jsx`, toast notifications | Toggle theme in the Navbar. Press Ctrl+K. Delete an exercise (optimistic UI + toast + rollback on error). Stop backend to see offline banner. |
| **4** | Testing & CI/CD | `frontend-react/tests/` (8 files, 34 tests), `.github/workflows/ci.yml` (lint + build + test), `frontend-react/vercel.json`, `frontend-react/public/_redirects` | Run `npm test` in `frontend-react`. Check GitHub Actions runs on push/PR. Deploy to Vercel/Netlify. |

## Documentation

- Phase 4 explanation (MD + PDF): `docs/Phase4_Explanation.md`, `docs/Phase4_Explanation.pdf`
- Bonus explanation (MD + PDF): `docs/Bonus_Explanation.md`, `docs/Bonus_Explanation.pdf`
- Testing & running guide (MD + PDF, includes test cases, scenarios, video plan): `docs/Testing_and_Running_Guide.md`, `docs/Testing_and_Running_Guide.pdf`
- Project report: `docs/Project_Report.md`, `docs/Project_Report.pdf`
- Submission checklist (what to upload where): `docs/Submission_Checklist.md`
- Backend README: `backend/README.md`
- Deployment README: `deployment/README.md`
