# Bonus Features — Complete Explanation & Evidence Guide

**Fitness & Workout Planner — SW 302 User Interface Development — Fall 2026**

This document explains every bonus track implemented in the project: what the track asks for,
how it was implemented, exactly which files to look at, why the implementation is correct, and
how to demonstrate it. It is written to be understood by a reviewer, a teammate, or any AI
assistant.

Related documents:
- `docs/Phase4_Explanation.md` — full Phase 4 explanation.
- `docs/Testing_and_Running_Guide.md` — setup, test cases, and verification scenarios.

---

## 1. Bonus tracks at a glance

| Track | Bonus area | Status | Core files |
|---|---|---|---|
| 1 | Performance & Code Splitting | Implemented | `src/App.jsx`, `src/components/ExerciseCard.jsx`, `src/pages/ExerciseLibrary.jsx` |
| 2 | Custom Hooks & URL State | Implemented | `src/hooks/useDebounce.js`, `useFetch.js`, `useLocalStorage.js`, `src/pages/ExerciseLibrary.jsx`, `src/pages/ExerciseDetails.jsx`, `src/components/KeyboardShortcuts.jsx` |
| 3 | Rich Interactive UX | Implemented | `src/context/ThemeContext.jsx`, `src/components/Navbar.jsx`, `src/components/KeyboardShortcuts.jsx`, `src/context/AppContext.jsx`, `src/components/ToastProvider.jsx`, `src/components/ConfirmModal.jsx`, `src/components/ApiWarning.jsx` |
| 4 | Testing & CI/CD (+ Deployment) | Implemented (live URL to be added after deploy) | `frontend-react/tests/` (8 files, 34 tests), `.github/workflows/ci.yml`, `frontend-react/vercel.json`, `frontend-react/public/_redirects`, `deployment/README.md` |

All bonus code is part of the main application (not isolated demo files), so the features can be
tested directly in the running app.

---

## 2. Track 1 — Performance & Code Splitting

### 2.1 Route-based code splitting (`React.lazy` + `Suspense`)

**File:** `frontend-react/src/App.jsx`

```jsx
import { lazy, Suspense } from 'react'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const ExerciseLibrary = lazy(() => import('./pages/ExerciseLibrary'))
const ExerciseDetails = lazy(() => import('./pages/ExerciseDetails'))
```

- The three data-heavy pages (`Dashboard`, `ExerciseLibrary`, `ExerciseDetails`) are **not**
  included in the initial bundle. Vite creates a separate chunk for each one and downloads it only
  when the user navigates to that route.
- `<Suspense fallback={<LoadingSpinner text="Loading page..." />}>` wraps the routes, so while a
  chunk is loading the user sees a spinner instead of a blank screen.

**Proof:** run `npm run build` in `frontend-react/`. The output lists separate chunks, for example:

```
dist/assets/Dashboard-*.js
dist/assets/ExerciseLibrary-*.js
dist/assets/ExerciseDetails-*.js
dist/assets/index-*.js
```

### 2.2 Memoized components (`React.memo`)

**File:** `frontend-react/src/components/ExerciseCard.jsx`

```jsx
import { memo } from 'react'
...
export default memo(ExerciseCard)
```

- Each card receives `exercise`, `isFavourite`, `onToggleFavourite`, and `onDelete`.
- With `React.memo`, a card only re-renders when its own props change. When the user types in the
  search box or toggles a single favourite, unchanged cards skip re-rendering.
- For `React.memo` to be effective, callback props must be stable — that is handled in Track 1.3.

### 2.3 Memoized filtering/sorting and stable callbacks (`useMemo` + `useCallback`)

**File:** `frontend-react/src/pages/ExerciseLibrary.jsx`

```jsx
const toggleFavourite = useCallback((id) => { ... }, [setFavourites])
const handleDelete = useCallback((id) => { setDeleteId(id) }, [])
const confirmDelete = useCallback(async () => { ... }, [deleteId, deleteExercise, showToast])

const filteredExercises = useMemo(() => {
  // search + category + favourites filter, then sort by name or difficulty
}, [exercises, debouncedSearch, category, sort, showFavourites, favourites])
```

- `useMemo` recomputes the visible list only when one of its real inputs changes, not on every
  keystroke-related or unrelated re-render.
- `useCallback` keeps `handleDelete` / `toggleFavourite` / `confirmDelete` references stable, so
  `ExerciseCard`'s `React.memo` is not defeated by new function props on every render.

### 2.4 How to demonstrate Track 1

1. Run `npm run build` and show the separate chunks in `dist/assets/`.
2. Open DevTools → Network → JS filter; navigate to Dashboard/Exercise Library and show the
   chunk being fetched on demand.
3. Open React DevTools (optional) → enable "Highlight updates when components render"; search in
   Exercise Library and show unchanged cards do not re-render.

---

## 3. Track 2 — Custom Hooks & URL State

Three reusable custom hooks live in `frontend-react/src/hooks/` and are re-exported from
`src/hooks/index.js`.

### 3.1 `useDebounce(value, delay)`

**File:** `src/hooks/useDebounce.js`

```js
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(handler)
  }, [value, delay])
  return debouncedValue
}
```

- Returns a value that only updates after the user stops changing the input for `delay` ms.
- Cleans up the previous timer on every change, so intermediate values are skipped.
- **Used in:** `ExerciseLibrary.jsx` with `useDebounce(search, 300)`. Filtering uses
  `debouncedSearch`, so the list filters once after the user pauses typing instead of on every
  character.
- **Tests:** `tests/useDebounce.test.js` (initial value, delayed update, rapid changes cancel
  earlier timers using fake timers).

### 3.2 `useLocalStorage(key, initialValue)`

**File:** `src/hooks/useLocalStorage.js`

- Behaves like `useState`, but lazily reads the initial value from `localStorage` (JSON parsed,
  safe fallback on errors) and writes every update back to `localStorage` inside `useEffect`.
- **Used in:**
  - `ExerciseLibrary.jsx` → `useLocalStorage('exerciseFavourites', [])` for favourites.
  - `ExerciseDetails.jsx` → favourites and `exerciseRoutine` list.
- **Tests:** `tests/useLocalStorage.test.js` (initial value, persistence, reading existing value).

### 3.3 `useFetch(url, options)`

**File:** `src/hooks/useFetch.js`

- A reusable data-fetching hook returning `{ data, loading, error, refetch }`.
- Uses `AbortController` to cancel the in-flight request on unmount or URL/options change.
- Tracks the request key so `loading` is `true` until the state matches the current request
  (prevents stale data flashes).
- Throws a readable error for non-OK responses; ignores abort errors.
- **Used as:** the project's generic API-read hook (available for any component that needs a
  one-off fetch). The main app reads collections through `AppContext` + `services/api.js`; the
  hook is fully implemented and tested in `tests/useFetch.test.js` (success, error status,
  refetch).

### 3.4 URL state with `useSearchParams`

**File:** `src/pages/ExerciseLibrary.jsx`

- Initial state is read from the URL query string:

```js
const [searchParams, setSearchParams] = useSearchParams()
const [search, setSearch] = useState(searchParams.get('search') || '')
const [category, setCategory] = useState(searchParams.get('category') || 'All')
const [sort, setSort] = useState(searchParams.get('sort') || 'name')
```

- A `useEffect` writes the applied search (debounced), category, and sort back to the URL with
  `setSearchParams(params, { replace: true })`.
- Result: the current library view is shareable/bookmarkable and survives a page refresh, e.g.:

```
http://localhost:5173/exercises?search=bench&category=Chest&sort=difficulty
```

- `replace: true` avoids filling the browser history with one entry per keystroke.

### 3.5 How to demonstrate Track 2

1. Go to Exercise Library, type `bench` slowly → list updates 300 ms after typing stops; URL gains
   `?search=bench`. Refresh the page → search text and filtered list are restored.
2. Change category to `Chest` and sort to `Difficulty` → URL contains `category=Chest&sort=difficulty`;
   refresh keeps the view.
3. Mark favourites, refresh → favourites remain (localStorage via hook).
4. Run `npm test` → hook test suites pass.

---

## 4. Track 3 — Rich Interactive UX

### 4.1 Light / dark theme with persistence

**Files:** `src/context/ThemeContext.jsx`, `src/components/Navbar.jsx`, `src/index.css`

- `ThemeProvider` holds `theme` (`"light"` or `"dark"`).
- Initial value priority:
  1. `localStorage.getItem('fwp_theme')` if `"light"` or `"dark"`;
  2. otherwise the OS preference via `matchMedia('(prefers-color-scheme: dark)')`.
- On every theme change: removes both classes from `<html>`, adds the active class, sets
  `colorScheme`, and saves `fwp_theme` to `localStorage`.
- `index.css` defines CSS variables for `html.light` / `html.dark` and a Tailwind v4 custom dark
  variant: `@custom-variant dark (&:where(.dark, .dark *));` so `dark:` utilities follow the
  class instead of only the OS setting.
- `Navbar` has a Light/Dark segmented toggle (`aria-pressed`, sun/moon icons).
- **Tests:** `tests/theme.test.jsx` — default light, toggle to dark + class + persistence, toggle
  back, respect saved theme.

### 4.2 Keyboard shortcuts & focus management

**Files:** `src/components/KeyboardShortcuts.jsx`, `src/pages/ExerciseLibrary.jsx`,
`src/components/ConfirmModal.jsx`

- Global `Ctrl+K` / `Cmd+K` listener: calls `navigate('/exercises', { state: { focusSearch: true } })`.
- `ExerciseLibrary` watches `location`; when `state.focusSearch` is true it focuses the search
  input via `useRef` (`searchInputRef.current?.focus()`). So `Ctrl+K` opens the library **and**
  puts the cursor in the search box.
- `ConfirmModal` closes on `Escape`.
- Listener is removed on unmount (cleanup in `useEffect`).

### 4.3 Toast notifications

**Files:** `src/components/ToastProvider.jsx`, `src/components/Toast.jsx`

- `ToastProvider` wraps the app (inside `ThemeProvider`, outside `AppProvider`).
- `showToast(message, type)` accepts `'success' | 'error' | 'info'`, assigns a unique id, renders
  a fixed top-right stack, and auto-dismisses each toast after 5 seconds.
- Toasts include an icon, message, and dismiss button; the container uses live region semantics.
- Used by Login, Register, Workout (saved), Measurements (saved), EditProfile (updated),
  ExerciseLibrary (deleted / delete failed).

### 4.4 Optimistic UI with rollback

**Files:** `src/context/AppContext.jsx`, `src/pages/ExerciseLibrary.jsx`

`deleteExercise(id)` in `AppContext`:

1. Keeps a snapshot `previousExercises`.
2. Removes the exercise from state **immediately** (UI updates before network response).
3. Calls `api.deleteExercise(id)` (`DELETE /exercises/:id`, with 500 ms simulated latency).
4. On success → returns `true`; library shows success toast.
5. On server rejection → restores `previousExercises`, stores the error message, returns `false`;
   library shows error toast "Could not delete the exercise. It was restored."
6. On network failure (API offline) → keeps the deletion locally, sets an offline warning, returns
   `true`; the app stays usable in offline mode.

In `ExerciseLibrary`, `confirmDelete` closes the modal immediately, awaits the result, and shows the
matching toast. This is optimistic UI with rollback on failure.

**Tests:** `tests/AppContext.test.jsx` covers:
- optimistic delete success;
- rollback when API rejects (`Request failed (500)`);
- local deletion kept when API is offline.

### 4.5 Offline / error UX polish

- `ApiWarning` is a non-blocking amber banner (`role="status"`, `aria-live="polite"`) shown on
  Home, Dashboard, Exercise Library, and Exercise Details when the API is unreachable. Content
  still renders from local/localStorage data.
- Loading spinners on initial load and lazy routes; smooth Tailwind transitions; visible focus
  outlines; reduced-motion media query in `index.css`.
- Responsive mobile menu in Navbar.

### 4.6 How to demonstrate Track 3

1. Toggle Light/Dark in Navbar → whole app changes; refresh → choice persists.
2. Press `Ctrl+K` on any page → navigates to Exercise Library and search box is focused; type to
   search.
3. Delete an exercise (with backend running) → card disappears instantly, success toast; refresh
   to confirm it is gone from backend/`db.json`.
4. Optional rollback demo: stop backend after load, then simulate server error is covered by
   automated test; or show the test case.
5. Stop backend and reload → offline banner appears but Home/Dashboard/Exercise Library still show
   data.

---

## 5. Track 4 — Testing & CI/CD

### 5.1 Automated tests (Vitest + React Testing Library)

**Config:** `frontend-react/vite.config.js` (`test.environment: 'jsdom'`, globals, setup file),
`frontend-react/vitest.setup.js` (`@testing-library/jest-dom`).
**Location:** `frontend-react/tests/`

| Test file | Type | What it verifies | Tests |
|---|---|---|---|
| `storage.test.js` | Unit | Save/get/remove localStorage utilities | 3 |
| `validation.test.js` | Unit | Login/register validation, email/password rules, password matching | 8 |
| `useLocalStorage.test.js` | Hook | Initial value, persistence, reading stored value | 3 |
| `useDebounce.test.js` | Hook | Initial value, delayed update, cancelling rapid changes (fake timers) | 3 |
| `useFetch.test.js` | Hook | Successful load, HTTP error message, refetch | 3 |
| `theme.test.jsx` | Context/UI | Default light, toggle dark + class + persistence, toggle back, saved theme | 4 |
| `ExerciseCard.test.jsx` | Component | Renders name/category/link; favourite & delete callbacks | 4 |
| `AppContext.test.jsx` | Integration | API initial load, optimistic delete success/rollback/offline, startup offline fallback, profile update via API | 6 |

**Total: 8 test files, 34 tests — all passing.**

Commands:

```bash
cd frontend-react
npm test              # run once (vitest run)
npm run test:watch    # watch mode
npm run lint          # ESLint
npm run build         # production build
```

### 5.2 GitHub Actions CI

**File:** `.github/workflows/ci.yml`

- Trigger: `push` and `pull_request` to `main`.
- Job `build-and-test` on `ubuntu-latest`, Node 20 with npm cache.
- Steps: checkout → setup Node → `npm install` in `frontend-react` → `npm run lint` →
  `npm run build` → `npm test`.

**How to verify:** push a commit / open a PR to `main`, open the repository's **Actions** tab, and
check the `CI / CD` workflow run is green. (Optional evidence: screenshot of the green run.)

### 5.3 Deployment readiness

- `frontend-react/vercel.json` — rewrites all paths to `/index.html` so refreshing deep links such
  as `/dashboard` or `/exercises` works on Vercel.
- `frontend-react/public/_redirects` — `/* /index.html 200` for Netlify (Vite copies it to `dist/`).
- `deployment/README.md` — step-by-step Vercel/Netlify instructions (root/base directory
  `frontend-react`, build `npm run build`, output `dist`).
- `frontend-react/src/services/api.js` — API base URL configurable with `VITE_API_URL`; defaults
  to `http://localhost:3001`.
- Deployed static site works even without a hosted backend thanks to local data + offline fallback
  (banner shown). For full API sync, the mock backend must be running or hosted separately and
  `VITE_API_URL` set.

**Live URL:** add the deployed URL to `deployment/README.md` and the submission form after
deploying.

### 5.4 How to demonstrate Track 4

1. Run `npm test` → show 8 files / 34 tests passing.
2. Show `.github/workflows/ci.yml` and the green Actions run.
3. Run `npm run lint` and `npm run build` cleanly.
4. Show the live deployed URL (after deploying) including refresh on a deep link.

---

## 6. Bonus evidence checklist for submission

| Track | Evidence to include / show in video |
|---|---|
| 1 | `npm run build` output with separate chunks; `App.jsx` lazy imports; `ExerciseCard` memo; `ExerciseLibrary` `useMemo`/`useCallback`; Network tab chunk load |
| 2 | Hook files; Exercise Library debounced search; URL params update + refresh; favourites persist; hook tests green |
| 3 | Theme toggle + persistence; `Ctrl+K` focuses search; delete confirm → optimistic removal → toast; offline banner; rollback test green |
| 4 | Test run output (8 files / 34 tests); CI workflow file + green Actions run; live deployment URL; deep-link refresh |

**Files to attach in the Bonus section:** `docs/Bonus_Explanation.pdf` (this document),
`docs/Testing_and_Running_Guide.pdf`, and optionally screenshots of the CI run and deployed app.
The source code itself is already in the repository paths listed above.
