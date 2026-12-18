# Fitness & Workout Planner 🏋️

A responsive React web application designed to help users plan workouts, explore exercises, record workout activities, and track their fitness progress through an interactive dashboard.

## About the Project

The Fitness & Workout Planner aims to make workout management easier by helping users organize workout routines, record exercise activities, browse an exercise library, and monitor their fitness progress.

This project is being developed as part of **SW 302 – User Interface Development Course** at Zewail City of Science, Technology and Innovation, Fall 2026.

## Features

- **User Authentication:** Register, log in, and log out using the application's demo authentication system (mock API).
- **Home Page:** View a welcome message, weekly workout summary, current streak, and upcoming workout.
- **Workout Dashboard:** View workout statistics, activity summaries, and progress visualizations.
- **Exercise Library:** Browse, search, filter, sort, and explore available exercises.
- **Exercise Details:** View exercise descriptions, instructions, target muscles, equipment, and safety tips.
- **Workout Logging:** Start workouts, select exercises, manage sets, and record completed workout sessions.
- **User Profile:** View and edit personal information and fitness goals.
- **Progress Tracking:** Add and view body measurements and monitor fitness progress.
- **Data Persistence:** Save application data using browser localStorage so it remains available after refreshing the page.
- **Responsive Design:** Access the application on desktop, tablet, and mobile devices.
- **Reusable Components:** Use shared React components to maintain consistent layouts and styling.
- **API Integration:** Connects to a mock REST backend (json-server) with full CRUD operations and async error handling.

## Technologies

- **React:** Building reusable UI components and managing application state.
- **Vite:** Development server and build tool.
- **JavaScript (ES6+):** Application functionality and data handling.
- **Tailwind CSS v4:** Styling and responsive layouts.
- **React Router:** Navigation and routing between application pages.
- **Recharts:** Data visualization and workout charts.
- **Browser localStorage:** Client-side data persistence.
- **json-server:** Mock REST backend for Phase 4 API integration.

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
| `/docs` | Project documentation, wireframes, reports, and bonus evidence |
| `/frontend` | Phase 2 static HTML prototype |
| `/frontend-react` | Phase 3 + Phase 4 React + Vite + Tailwind source code |
| `/tests` | Automated component and hook tests (Vitest + React Testing Library) |
| `/deployment` | Deployment instructions and live hosting info |

## Running the Application Locally

### Prerequisites

- Node.js
- npm
- Git

### 1) Start the mock API (backend)

```bash
cd FitnessWorkoutPlanner
cd backend
npm install
npm start
```

The API runs at `http://localhost:3001`.

### 2) Start the React frontend

```bash
cd FitnessWorkoutPlanner
cd frontend-react
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173/`).

## Data and Authentication

The application uses the mock REST backend for exercises, workouts, and measurements. When the API is not running, the app falls back to local mock data so it still works.

React Context is used to share application data and functions between pages. Browser localStorage is used to preserve user information, workouts, exercises, and measurements between sessions.

### Demo login credentials

| Email | Password |
|-------|----------|
| haifawehbe@gmail.com | Demo1234 |

## Project Status

**Phase 4 — Advanced Frontend Features & Data Integration**

The application is integrated with a mock REST API, performs end-to-end CRUD operations (create, read, update, delete), uses centralized global state via React Context, validates forms, handles loading and error states, and shows toast notifications across all pages.

## UI/UX Design

The UI/UX design and wireframes for the Fitness & Workout Planner were created using Figma.

[View Figma Design](https://www.figma.com/make/bKcGDnDMRCkYMR5HI5lGav/Fitness-Workout-Planner-UI?p=f&t=FjZDvHs9df5HIZQs-0&preview-route=%2Flogin)

## Bonus Features Implemented

| Track | Feature | Files | How to test |
|---|---|---|---|
| **1** | Performance & Code Splitting | `frontend-react/src/App.jsx` (`React.lazy` + `Suspense`), `frontend-react/src/components/ExerciseCard.jsx` (`React.memo`), `frontend-react/src/pages/ExerciseLibrary.jsx` (`useMemo`, `useCallback`) | Open the app; routes load on demand. Exercise cards re-render only when their own data changes. |
| **2** | Custom Hooks & URL State | `frontend-react/src/hooks/useDebounce.js`, `useFetch.js`, `useLocalStorage.js`; `frontend-react/src/pages/ExerciseLibrary.jsx` (`useSearchParams`) | Type in the search bar (debounced). Filter/sort exercises; the URL updates and survives refresh. |
| **3** | Rich Interactive UX | `frontend-react/src/context/ThemeContext.jsx` (light/dark + localStorage), `frontend-react/src/components/KeyboardShortcuts.jsx` (Ctrl+K), optimistic delete in `AppContext` | Toggle theme in the Navbar. Press Ctrl+K to jump to Exercise Library. Delete an exercise (optimistic UI with toast + rollback on error). |
| **4** | Testing & CI/CD | `/tests/` (4 test files), `.github/workflows/ci.yml`, live deployment via Vercel/Netlify | Run `npm test` in `frontend-react`. Check GitHub Actions runs on push/PR. |

## Documentation

- Project report: `/docs/` (PDF, 5–7 pages)
- Demo video: 5–8 minute walkthrough (submitted via the Phase 4 Google Form)
- Backend README: `/backend/README.md`
- Deployment README: `/deployment/README.md`
