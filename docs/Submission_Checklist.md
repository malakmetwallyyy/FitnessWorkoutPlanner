# Submission Checklist — Phase 4 & Bonus

This file lists exactly what to upload in each section of the submission form and what is still
required before submitting.

---

## 1. What to upload in the **Phase 4** section

| Order | File / item | Path in repository | Notes |
|---|---|---|---|
| 1 | **Project Report (PDF)** | `docs/Project_Report.pdf` | Formal 5–7 page report (updated for Phase 4) |
| 2 | **Phase 4 Explanation (PDF)** | `docs/Phase4_Explanation.pdf` | Full explanation of features, architecture, data flow, files, verification |
| 3 | **Testing & Running Guide (PDF)** | `docs/Testing_and_Running_Guide.pdf` | How to run frontend/backend, test cases, scenarios, demo video plan |
| 4 | **Demo video (5–8 minutes)** | *To record* — not in the repository | Record using the plan in `Testing_and_Running_Guide.pdf` section 8; upload video file or share link |
| 5 | **Live deployment URL** | *To add after deploying* | Vercel/Netlify URL (configs are ready); also paste it in `deployment/README.md` |
| 6 | **GitHub repository link** (if requested) | Repository URL | Make sure latest changes are pushed and Actions run is green |
| 7 | **Source code ZIP** (only if form asks for an archive) | Repository root | Exclude `node_modules/`, `dist/`, `.git/` — include `package-lock.json` files |

> Suggested file names when uploading (copy/rename if the form expects specific names):
> `FitnessWorkoutPlanner_Phase4_Report.pdf`, `FitnessWorkoutPlanner_Phase4_Explanation.pdf`,
> `FitnessWorkoutPlanner_Testing_and_Running_Guide.pdf`.

---

## 2. What to upload in the **Bonus** section

| Order | File / item | Path in repository | Notes |
|---|---|---|---|
| 1 | **Bonus Explanation (PDF)** | `docs/Bonus_Explanation.pdf` | Explains all 4 bonus tracks, files, implementation, and how each is demonstrated |
| 2 | **Testing & Running Guide (PDF)** | `docs/Testing_and_Running_Guide.pdf` | Automated test breakdown (8 files / 34 tests), API test matrix, bonus verification |
| 3 | **Phase 4 Explanation (PDF)** (optional supporting doc) | `docs/Phase4_Explanation.pdf` | Context for reviewers |
| 4 | **CI evidence screenshot** (recommended) | *To capture* | Screenshot of green GitHub Actions `CI / CD` run |
| 5 | **Live deployment link** (recommended) | *To add after deploying* | Used for Bonus Track 4 (Deployment) |
| 6 | **Build output / test output screenshots** (optional) | *To capture* | `npm run build` chunk list + `npm test` 34 passing |

**Bonus code locations (already in the repository; attach only if the form asks for individual files):**

- **Track 1 — Performance & Code Splitting:**
  `frontend-react/src/App.jsx`, `frontend-react/src/components/ExerciseCard.jsx`,
  `frontend-react/src/pages/ExerciseLibrary.jsx`
- **Track 2 — Custom Hooks & URL State:**
  `frontend-react/src/hooks/useDebounce.js`, `useFetch.js`, `useLocalStorage.js`,
  `frontend-react/src/pages/ExerciseLibrary.jsx`, `frontend-react/src/pages/ExerciseDetails.jsx`,
  `frontend-react/src/components/KeyboardShortcuts.jsx`
- **Track 3 — Rich Interactive UX:**
  `frontend-react/src/context/ThemeContext.jsx`, `frontend-react/src/components/Navbar.jsx`,
  `frontend-react/src/components/KeyboardShortcuts.jsx`, `frontend-react/src/components/ToastProvider.jsx`,
  `frontend-react/src/components/ConfirmModal.jsx`, `frontend-react/src/components/ApiWarning.jsx`,
  `frontend-react/src/context/AppContext.jsx`
- **Track 4 — Testing & CI/CD:**
  `frontend-react/tests/` (8 files), `.github/workflows/ci.yml`, `frontend-react/vercel.json`,
  `frontend-react/public/_redirects`, `deployment/README.md`

---

## 3. Status of missing / remaining items

| Item | Status | Action needed |
|---|---|---|
| Demo video (5–8 min) | **Missing** | Record and upload; follow the timeline in `docs/Testing_and_Running_Guide.pdf` section 8 |
| Live deployment URL | **Missing (placeholder)** | Deploy `frontend-react` to Vercel or Netlify (configs ready); paste URL in `deployment/README.md` and submission form |
| Green GitHub Actions CI run | **To verify after push** | Push changes to `main`; check Actions tab and capture screenshot |
| `docs/Project_Report.pdf` | **Regenerated in this update** | Upload latest version from `docs/` |
| PDFs of explanation + guide | **Generated in this update** | Upload from `docs/` |
| `backend/db.json` clean seed data | **Done** | No test-created workouts/measurements remain |
| `backend/node_modules` tracked in git | **Fixed (untracked + ignored)** | Commit the staged removal; do not include `node_modules` in ZIP |
| Root `tests/` folder | **Explained** | Actual tests are in `frontend-react/tests/` (8 files, 34 tests); `tests/README.md` points there |
| Deployment SPA rewrites | **Added** | `frontend-react/vercel.json` + `frontend-react/public/_redirects` |
| Bonus Track 2 hooks actually used | **Fixed** | `useDebounce` + `useLocalStorage` used in real pages; `useFetch` tested |
| Bonus Track 3 optimistic delete | **Fixed & tested** | Optimistic update + rollback on server error + offline local fallback; 3 tests cover it |

---

## 4. Final commands before submitting

```bash
# Frontend checks
cd frontend-react
npm run lint
npm run build
npm test          # expect 8 test files, 34 tests passed

# Backend smoke test (in another terminal)
cd ../backend
npm start         # expect: Mock API running at http://localhost:3001
```

Then:
1. Deploy `frontend-react` to Vercel/Netlify and paste the live URL into `deployment/README.md`.
2. Record the demo video using the plan in `docs/Testing_and_Running_Guide.pdf`.
3. Commit and push all changes; confirm GitHub Actions is green; capture a screenshot.
4. Upload the files listed in sections 1 and 2 above.
