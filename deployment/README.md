# Deployment & Setup

This directory contains setup and deployment documentation for the Fitness & Workout Planner.

## Local setup

### 1) Start the mock API (backend)

The frontend connects to a mock REST API on `http://localhost:3001`.

```bash
cd backend
npm install
npm start       # runs json-server with custom auth endpoints
```

The API will be available at `http://localhost:3001`.

### 2) Start the React frontend

```bash
cd frontend-react
npm install
npm run dev     # Vite dev server, usually http://localhost:5173
```

### Demo login credentials

| Email | Password |
|---|---|
| haifawehbe@gmail.com | Demo1234 |

## Live deployment (Bonus Track 4)

The frontend can be deployed to a static hosting provider such as **Vercel** or **Netlify**.

**SPA routing is already configured:**
- Vercel: `frontend-react/vercel.json` rewrites all routes to `/index.html`.
- Netlify: `frontend-react/public/_redirects` contains `/* /index.html 200` (copied into `dist/` on build).

### Vercel (recommended)

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Set the **Root Directory** to `frontend-react`.
4. Framework preset: Vite (or set Build command `npm run build`, Output directory `dist`).
5. (Optional) Add environment variable `VITE_API_URL` if you host the mock API separately.
6. Deploy. The live URL is shown in the Vercel dashboard.

### Netlify

1. Push the repository to GitHub.
2. Connect the repository in Netlify.
3. Set **Base directory** to `frontend-react`.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. (Optional) Add environment variable `VITE_API_URL`.
7. Deploy.

> **Offline/local data on the deployed site:** on a static host without a backend, the app shows a
> non-blocking amber "Offline mode" banner and continues working with local seed/localStorage data.
> For full API sync on the live site, host the mock API somewhere and set `VITE_API_URL`.

## CI / CD

A GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every push and pull request to `main`. It:

1. Installs frontend dependencies (Node 20 with npm cache).
2. Runs `npm run lint`.
3. Runs `npm run build` (production build with lazy-loaded chunks).
4. Runs `npm test` (Vitest + React Testing Library — 8 files, 34 tests).

## Live URL

Add the deployed frontend URL here after publishing:

- Production URL: `https://your-app.vercel.app` (replace with the real deployed URL)
