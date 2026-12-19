# Fitness & Workout Planner (React frontend)

React + Vite + Tailwind CSS v4 frontend for the Fitness & Workout Planner project (SW 302 course project).

## Features

- React 19 + Vite + Tailwind CSS v4
- React Router v7 for client-side routing (lazy-loaded routes + Suspense fallback)
- React Context for global state (auth, workouts, exercises, measurements, loading, errors)
- Mock REST API integration (json-server on port 3001) with `fetch()` service layer
- CRUD flows: create workouts & measurements, read data, update profile (`PATCH /users/:id`), delete exercises
- Form validation with field-level error messages
- Loading spinners, empty states, toast notifications, and non-blocking offline warning banner
- Optimistic delete with rollback on server error (keeps local deletion when offline)
- Protected routes (redirect unauthenticated users to Login, then return to intended page)
- Light/dark theme persisted via Context + localStorage
- Keyboard shortcuts (Ctrl/Cmd+K opens Exercise Library and focuses search; Escape closes modals)
- Custom hooks: `useDebounce` (used in library search), `useLocalStorage` (used for favourites/routine), `useFetch`
- Code splitting (`React.lazy`) and memoization (`React.memo`, `useMemo`, `useCallback`)
- URL-synced exercise filtering/sorting via `useSearchParams`
- Responsive desktop and mobile layouts, accessibility-friendly markup
- Automated tests with Vitest + React Testing Library (8 files, 34 tests)

## Technologies

- React 19
- Vite 8
- Tailwind CSS v4
- React Router v7
- json-server (mock backend, in `../backend`)
- Vitest + React Testing Library

## Running Locally

1. Open a terminal in this folder:
   ```bash
   cd frontend-react
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the mock API (from the `backend/` folder, in another terminal):
   ```bash
   cd ../backend
   npm install
   npm start
   ```

4. Start the frontend:
   ```bash
   cd ../frontend-react
   npm run dev
   ```

5. Open the URL shown in the terminal (usually `http://localhost:5173/`).

> The app also runs without the backend: it shows an amber offline banner and uses local data.

## Demo login credentials

| Email | Password |
|---|---|
| haifawehbe@gmail.com | Demo1234 |

## Scripts

- `npm run dev` – start Vite dev server
- `npm run build` – production build (outputs lazy chunks in `dist/assets/`)
- `npm run preview` – preview production build
- `npm test` – run Vitest tests once (8 files, 34 tests)
- `npm run test:watch` – run Vitest in watch mode
- `npm run lint` – run ESLint

## Environment variables (optional)

- `VITE_API_URL` – base URL of the mock API (default `http://localhost:3001`)

## Project Structure

```
src/
  components/     Reusable UI components (Navbar, Button, Toast, ApiWarning, ExerciseCard, …)
  context/        AppContext (global state), ThemeContext (light/dark)
  data/           Local seed data (also used as offline fallback)
  hooks/          Custom hooks (useDebounce, useFetch, useLocalStorage)
  pages/          Page components (Home, Dashboard, ExerciseLibrary, Workout, …)
  services/       API service layer (api.js + index.js re-exports)
  utils/          storage, validation, calculations
  App.jsx         Routing, providers, lazy loading
  main.jsx        Entry point
tests/            Vitest + React Testing Library test suites
public/           Static assets + _redirects (Netlify SPA fallback)
vercel.json       Vercel SPA rewrite config
vite.config.js    Vite + Tailwind + Vitest config
```
