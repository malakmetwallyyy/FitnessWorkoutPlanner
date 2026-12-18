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
|-------|----------|
| haifawehbe@gmail.com | Demo1234 |

## Live deployment (Track 4 - Bonus)

The frontend can be deployed to a static hosting provider such as **Vercel** or **Netlify**.

### Vercel (recommended)

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Set the **Root Directory** to `frontend-react`.
4. Add build command: `npm run build`
5. Add output directory: `dist`
6. Deploy. The live URL is shown in the Vercel dashboard.

### Netlify

1. Push the repository to GitHub.
2. Connect the repository in Netlify.
3. Set **Base directory** to `frontend-react`.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy.

## CI / CD

A GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every push and pull request. It:

1. Installs frontend dependencies.
2. Runs `npm run build` (production build).
3. Runs `npm test` (Vitest + React Testing Library).

## Live URL

Add your deployed frontend URL here after publishing:

- Production URL: `https://your-app.vercel.app` (example)
