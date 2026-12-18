# Fitness & Workout Planner (React frontend)

React + Vite + Tailwind CSS v4 frontend for the Fitness & Workout Planner project (SW 302 course project).

## Features

- React 19 + Vite + Tailwind CSS v4
- React Router for client-side routing (with lazy-loaded routes and Suspense)
- React Context for global state (auth, workouts, exercises, measurements)
- Mock REST API integration (json-server on port 3001) with full CRUD
- Form validation with field-level error messages
- Loading spinners, skeleton placeholders, empty states, and toast notifications
- Protected routes (redirect unauthenticated users to Login)
- Light/dark theme persisted via Context + localStorage
- Keyboard shortcuts (Ctrl+K to open Exercise Library)
- Custom hooks: useDebounce, useFetch, useLocalStorage
- Code splitting (React.lazy) and memoization (React.memo, useMemo, useCallback)
- Responsive desktop and mobile layouts

## Technologies

- React 19
- Vite
- Tailwind CSS v4
- React Router v7
- json-server (mock backend)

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

## Demo login credentials

| Email | Password |
|-------|----------|
| haifawehbe@gmail.com | Demo1234 |

## Scripts

- `npm run dev` – start Vite dev server
- `npm run build` – production build
- `npm test` – run Vitest tests
- `npm run test:watch` – run Vitest in watch mode

## Project Structure

```
src/
  components/     Reusable UI components (Button, Modal, Navbar, Toast, etc.)
  context/        AppContext (global state), ThemeContext (dark mode)
  hooks/          Custom hooks (useDebounce, useFetch, useLocalStorage)
  pages/          Page components (Home, Dashboard, ExerciseLibrary, ...)
  services/       API service layer (fetch + async/await)
  utils/          storage, validation, calculations
  App.jsx         Routing and app shell
  main.jsx        Entry point
```
