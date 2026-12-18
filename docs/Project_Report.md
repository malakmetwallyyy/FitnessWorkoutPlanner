# Fitness & Workout Planner — Project Report

**Course:** SW 302 – User Interface Development  
**Institution:** Zewail City of Science, Technology and Innovation  
**Semester:** Fall 2026  
**Phase:** Phase 4 – Advanced Frontend Features & Data Integration (+ Bonus)

---

## 1. Project Overview

The Fitness & Workout Planner is a responsive single-page application (SPA) built with React, Vite, and Tailwind CSS v4. It helps users plan workout routines, explore an exercise library, log completed workouts, and track their fitness progress through an interactive dashboard.

The application follows a modern frontend architecture: reusable components, client-side routing, centralized global state, asynchronous API integration with a mock REST backend, form validation, loading and error states, and accessibility considerations.

---

## 2. Implemented Features

### Phase 3 (Core React Components)

- Migrated the static Phase 2 HTML prototype into a React SPA.
- Reusable components: Navbar, Footer, Button, InputField, DataCard, Modal, PageHeader, SearchBar, SegmentedControl, FilterBar, ProtectedLayout, PublicRoute.
- Client-side routing with React Router, including dynamic routes (`/exercises/:id`) and a 404 fallback.
- Client-side state with React Context (AppContext) and localStorage persistence.
- Interactive forms with validation on Login, Register, and Add/Edit pages.
- Search, filter, sort, and add/edit/delete operations on the Exercise Library.
- Reactive dashboard with summary counters and charts.

### Phase 4 (Advanced Frontend Features & Data Integration)

- **Mock REST API:** json-server backend (`backend/`) with `db.json` and custom `/auth/login` and `/auth/register` endpoints.
- **API service layer:** `src/services/api.js` with `fetch()`, `async/await`, `try/catch`, and simulated network latency.
- **End-to-end CRUD:** create workouts/measurements/exercises, read collections and single records, update profiles, delete exercises with confirmation.
- **Global state & authentication:** React Context manages user session, workouts, exercises, and measurements; private routes redirect unauthenticated users to Login; session persisted via localStorage.
- **Form validation:** client-side validation with field-level error messages (required fields, email/password formats, numeric/date constraints).
- **Error & loading handling:** API/network failures show user-friendly alerts; loading spinners and skeleton placeholders during async requests; empty-state views when lists return no results.
- **UI polish:** toast notifications for CRUD actions, smooth Tailwind transitions, responsive desktop and mobile layouts.
- **Accessibility:** semantic HTML, linked `<label>` elements, `aria-label` on icon buttons, keyboard navigation.

---

## 3. Architecture

```
frontend-react/src/
  components/     Reusable UI components
  context/        AppContext (global state), ThemeContext (dark mode)
  hooks/          Custom hooks (useDebounce, useFetch, useLocalStorage)
  pages/          Page components
  services/       API service layer (fetch + async/await)
  utils/          storage, validation, calculations
  App.jsx         Routing and app shell
```

Data flow: pages call Context functions → Context calls API service → API service calls `fetch()` → json-server responds → Context updates state → localStorage persists → UI re-renders.

---

## 4. Technologies Used

- React 19, Vite, Tailwind CSS v4
- React Router v7 (routing + lazy code splitting + Suspense)
- json-server (mock REST backend)
- Vitest + React Testing Library (tests)
- GitHub Actions (CI/CD)

---

## 5. Bonus Features Implemented

| Track | Feature | Location |
|---|---|---|
| 1 | Performance & Code Splitting | `App.jsx` (`React.lazy` + `Suspense`), `ExerciseCard.jsx` (`React.memo`), `ExerciseLibrary.jsx` (`useMemo`, `useCallback`) |
| 2 | Custom Hooks & URL State | `src/hooks/useDebounce.js`, `useFetch.js`, `useLocalStorage.js`; `ExerciseLibrary.jsx` (`useSearchParams`) |
| 3 | Rich Interactive UX | `ThemeContext.jsx` (light/dark + localStorage), `KeyboardShortcuts.jsx` (Ctrl+K), optimistic delete with rollback |
| 4 | Testing & CI/CD | `/tests/` (4 test files), `.github/workflows/ci.yml` |

---

## 6. Technical Challenges & Solutions

**Challenge:** The mock API might not be running during evaluation.  
**Solution:** The Context layer tries the API first and falls back to local mock data, so the app always works.

**Challenge:** Unnecessary re-renders when filtering a long exercise list.  
**Solution:** `useMemo` for filtered results and `React.memo` on exercise cards.

**Challenge:** Users lose filter state on page refresh.  
**Solution:** `useSearchParams` syncs search, category, and sort with the browser URL.

**Challenge:** Deleting an item should feel instant.  
**Solution:** Optimistic UI update in Context with automatic rollback and an error toast if the API request fails.

---

## 7. Team Contributions

| Member | Role | Contribution |
|---|---|---|
| Malak Metwally | Team Representative | Project coordination, UI/UX design, Figma, submission |
| Mariam Sherif | Team Member | React components, pages, routing |
| Osama Mohsen | Team Member | API integration, Context state, bonus features (hooks, theme, tests, CI/CD), documentation |

All team members understand the full codebase and can explain any part of the deliverable.

---

## 8. Conclusion

The Fitness & Workout Planner is a complete, responsive, and accessible frontend application that meets the Phase 4 requirements and implements all four bonus tracks. It is ready for demonstration and evaluation.
