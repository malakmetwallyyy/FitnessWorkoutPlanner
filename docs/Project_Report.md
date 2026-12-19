# Fitness & Workout Planner — Project Report

**Course:** SW 302 – User Interface Development  
**Institution:** Zewail City of Science, Technology and Innovation  
**Semester:** Fall 2026  
**Phase:** Phase 4 – Advanced Frontend Features & Data Integration (+ Bonus)

---

## 1. Project Overview

The Fitness & Workout Planner is a responsive single-page application (SPA) built with React, Vite, and Tailwind CSS v4. It helps users plan workout routines, explore an exercise library, log completed workouts, and track their fitness progress through an interactive dashboard.

The application follows a modern frontend architecture: reusable components, client-side routing with lazy loading, centralized global state through React Context, asynchronous API integration with a mock REST backend, form validation, loading and error states, offline resilience, and accessibility considerations.

---

## 2. Implemented Features

### Phase 3 (Core React Components)

- Migrated the static Phase 2 HTML prototype into a React SPA.
- Reusable components: Navbar, Footer, Button, InputField, DataCard, Modal, PageHeader, Toast, LoadingSpinner, ApiWarning, ExerciseCard, ProtectedLayout, PublicRoute, and others.
- Client-side routing with React Router v7, including dynamic routes (`/exercises/:id`), protected/public route guards, and a 404 fallback.
- Client-side state with React Context (`AppContext`) and localStorage persistence.
- Interactive forms with validation on Login, Register, Workout exercise picker, Measurements, and Edit Profile.
- Search, filter, sort, favourites, and delete operations on the Exercise Library.
- Reactive dashboard and home page summaries based on workout data.

### Phase 4 (Advanced Frontend Features & Data Integration)

- **Mock REST API:** json-server backend (`backend/`) with `db.json`, custom `/auth/login` and `/auth/register` endpoints, and REST routes for exercises, workouts, measurements, users, and auth.
- **API service layer:** `src/services/api.js` with a central `request()` helper using `fetch()`, `async/await`, `try/catch`, JSON headers, 500 ms simulated latency, clear error messages, and configurable base URL (`VITE_API_URL`).
- **End-to-end CRUD:**
  - **Create:** workouts (End Workout) and body measurements (Measurements form), plus account registration.
  - **Read:** exercises, workouts, and measurements loaded on startup via a parallel `Promise.all`; exercise details by route parameter.
  - **Update:** profile editing via `PATCH /users/:id` (merges fields, keeps password), plus context/service support for updating workouts, exercises, and measurements.
  - **Delete:** exercises from the Exercise Library with confirmation modal, optimistic UI update, toast feedback, and rollback on server rejection.
- **Global state & authentication:** React Context manages user session, token, workouts, exercises, measurements, loading, and error state. Private routes redirect unauthenticated users to Login and remember the intended destination. Session and token persist via localStorage; mock API tokens are issued by the auth endpoints.
- **Form validation:** client-side validators for login/register (required fields, email format, password strength and matching, age 12–100, no future birth date) and validation for the workout exercise picker; HTML5 constraints on Measurements and Edit Profile.
- **Loading, error, and offline handling:** loading spinners during async requests and lazy route loading; a non-blocking amber offline warning banner on data pages; local seed/localStorage fallback when the mock API is unreachable so the app never shows a blocked page.
- **UI polish & feedback:** toast notifications for successful/failed actions (login, register, workout saved, measurement saved, profile updated, exercise deleted), responsive desktop/mobile layouts, smooth transitions, and light/dark theme support.
- **Accessibility:** semantic HTML landmarks, linked labels, `aria-label` on icon buttons, `aria-pressed` on toggles, dialog semantics with Escape-to-close, live regions for toasts/status, visible focus outlines, and reduced-motion support.

---

## 3. Architecture

```
frontend-react/src/
  components/     Reusable UI components (Navbar, ToastProvider, ApiWarning, ExerciseCard…)
  context/        AppContext (global state), ThemeContext (light/dark)
  data/           Local seed data (also offline fallback)
  hooks/          Custom hooks (useDebounce, useFetch, useLocalStorage)
  pages/          Page components
  services/       API service layer (api.js + index.js re-exports)
  utils/          storage, validation, calculations
  App.jsx         Providers, routing, lazy loading, Suspense
```

**Data flow:** pages call Context functions → Context calls API service → API service calls `fetch()` → json-server responds → Context updates state → localStorage persists → UI re-renders. If the API is not running, Context keeps local data, exposes an offline warning, and persists changes locally.

**Lazy routes:** `Dashboard`, `ExerciseLibrary`, and `ExerciseDetails` are loaded with `React.lazy` + `Suspense`, producing separate production chunks.

**Backend:** `backend/server.js` creates a json-server instance with default middlewares, adds custom `POST /auth/login` and `POST /auth/register` handlers, and delegates all resource routes to `router` backed by `backend/db.json`.

---

## 4. Technologies Used

- React 19, Vite 8, Tailwind CSS v4
- React Router v7 (routing, protected routes, lazy code splitting + Suspense, `useSearchParams`)
- json-server 0.17 (mock REST backend on port 3001)
- Browser localStorage (client-side persistence)
- Vitest 3 + React Testing Library + jsdom (8 test files, 34 tests)
- ESLint 10
- GitHub Actions (CI: lint + build + test)
- Vercel / Netlify deployment configuration (`vercel.json`, `public/_redirects`)

---

## 5. Bonus Features Implemented

| Track | Feature | Location | Evidence |
|---|---|---|---|
| 1 | Performance & Code Splitting | `src/App.jsx` (`React.lazy` + `Suspense`), `src/components/ExerciseCard.jsx` (`React.memo`), `src/pages/ExerciseLibrary.jsx` (`useMemo`, `useCallback`) | `npm run build` lists separate chunks for Dashboard, Exercise Library, and Exercise Details |
| 2 | Custom Hooks & URL State | `src/hooks/useDebounce.js`, `useFetch.js`, `useLocalStorage.js`; hooks used in `ExerciseLibrary.jsx` (debounced search, favourites, `useSearchParams` URL sync) and `ExerciseDetails.jsx` | Search filters after 300 ms; URL updates with search/category/sort and survives refresh; hook unit tests |
| 3 | Rich Interactive UX | `src/context/ThemeContext.jsx` (light/dark + localStorage), `src/components/KeyboardShortcuts.jsx` (Ctrl/Cmd+K opens library + focuses search), toast notifications, optimistic delete with rollback in `AppContext.jsx`, offline warning banner | Theme persists on reload; Ctrl+K focuses search; delete updates UI immediately; tests cover rollback/offline |
| 4 | Testing & CI/CD | `frontend-react/tests/` (8 files, 34 tests), `.github/workflows/ci.yml` (lint + build + test), deployment configs (`frontend-react/vercel.json`, `public/_redirects`) | `npm test` passes; CI runs on push/PR to `main`; static deployment supports deep links |

---

## 6. Technical Challenges & Solutions

**Challenge:** The mock API might not be running during evaluation, but the app should still be usable.  
**Solution:** Context initialises from localStorage/seed data; if the API is unreachable, data stays available, an amber non-blocking warning banner is shown on data pages, and CRUD actions fall back to local updates.

**Challenge:** Unnecessary re-renders when filtering or interacting with a list of exercise cards.  
**Solution:** `useMemo` for filtered/sorted results, `useCallback` for stable event handlers, and `React.memo` on `ExerciseCard`.

**Challenge:** Users lose filter state on page refresh or cannot share a filtered view.  
**Solution:** `useSearchParams` syncs search (debounced), category, and sort with the browser URL; initial state reads from URL params.

**Challenge:** Deleting an item should feel instant, but failures must be visible and recoverable.  
**Solution:** Optimistic UI update in Context removes the item immediately; if the server rejects the request, the previous list is restored and an error toast is shown. When the API is offline, the deletion is kept locally to preserve offline usability.

**Challenge:** Updating a profile via `PUT` could overwrite the stored password because the frontend user object has no password field.  
**Solution:** Added `updateUser` service using `PATCH /users/:id` so only changed fields are merged; local state/localStorage is updated immediately and the API call is best-effort for offline mode.

**Challenge:** Deep links on static hosting (e.g., `/dashboard`) return 404 after refresh.  
**Solution:** Added Vercel rewrite configuration (`vercel.json`) and Netlify `_redirects` in `public/`.

---

## 7. Testing & Verification

- Automated suite: `cd frontend-react && npm test` → **8 test files, 34 tests passed**.
- Coverage areas: localStorage utilities, login/register validation, `useLocalStorage`, `useDebounce`, `useFetch`, ThemeContext persistence, ExerciseCard rendering/callbacks, and AppContext API integration (initial load, optimistic delete success/rollback/offline, offline startup, profile update).
- Lint: `npm run lint` passes with no errors.
- Build: `npm run build` succeeds and produces lazy chunks.
- Manual test cases and scenarios are documented in `docs/Testing_and_Running_Guide.pdf`.
- CI workflow runs lint, build, and tests on push/pull requests to `main`.

---

## 8. Team Contributions

| Member | Role | Contribution |
|---|---|---|
| Malak Metwally | Team Representative | Project coordination, UI/UX design, Figma, submission |
| Mariam Sherif | Team Member | React components, pages, routing |
| Osama Mohsen | Team Member | API integration, Context state, bonus features (hooks, theme, keyboard shortcuts, tests, CI/CD), documentation |

All team members understand the full codebase and can explain any part of the deliverable.

---

## 9. Conclusion

The Fitness & Workout Planner is a complete, responsive, and accessible frontend application that meets the Phase 4 requirements and implements all four bonus tracks. It integrates with a mock REST API through a clean service layer, manages global state through React Context, handles loading/error/offline states gracefully, and is backed by automated tests and a CI workflow ready for deployment.
