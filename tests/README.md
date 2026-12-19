# Testing

The automated test suites for the Fitness & Workout Planner live in:

```
frontend-react/tests/
```

## Running the tests

```bash
cd frontend-react
npm test              # run once (vitest run)
npm run test:watch    # watch mode
```

Expected result: **8 test files, 34 tests, all passing**.

## Test files

| File | Focus |
|---|---|
| `storage.test.js` | localStorage utilities (`saveData`, `getData`, `removeData`) |
| `validation.test.js` | Login/register validation rules |
| `useLocalStorage.test.js` | `useLocalStorage` custom hook |
| `useDebounce.test.js` | `useDebounce` custom hook (fake timers) |
| `useFetch.test.js` | `useFetch` custom hook (success, error, refetch) |
| `theme.test.jsx` | Light/dark `ThemeContext` + persistence |
| `ExerciseCard.test.jsx` | Memoized exercise card rendering and callbacks |
| `AppContext.test.jsx` | API data loading, optimistic delete success/rollback/offline, offline startup fallback, profile update |

## Manual test cases and scenarios

Full manual test cases (TC-01 … TC-45), API test matrix, end-to-end scenarios, and the demo video
plan are in `docs/Testing_and_Running_Guide.md` (and `docs/Testing_and_Running_Guide.pdf`).

## CI

`.github/workflows/ci.yml` runs lint, build, and tests on push/PR to `main`.
