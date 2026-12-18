import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import ThemeProvider from './context/ThemeContext'
import AppProvider from './context/AppContext'
import ToastProvider from './components/ToastProvider'
import LoadingSpinner from './components/LoadingSpinner'
import KeyboardShortcuts from './components/KeyboardShortcuts'

import ProtectedLayout from './components/ProtectedLayout'
import PublicRoute from './components/PublicRoute'

import Home from './pages/Home'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import NotFound from './pages/NotFound'

import Login from './pages/Login'
import Register from './pages/Register'
import Measurements from './pages/Measurements'
import Workout from './pages/Workout'

// Lazy-loaded pages (code splitting) – data-heavy pages load on demand
const Dashboard = lazy(() => import('./pages/Dashboard'))
const ExerciseLibrary = lazy(() => import('./pages/ExerciseLibrary'))
const ExerciseDetails = lazy(() => import('./pages/ExerciseDetails'))

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppProvider>
          <BrowserRouter>

            <KeyboardShortcuts />

            <main className="w-full max-w-7xl min-w-0 mx-auto min-h-screen px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">

              <Suspense fallback={
                <div className="mx-auto max-w-7xl py-12">
                  <LoadingSpinner text="Loading page..." />
                </div>
              }>

                <Routes>

                  {/* Pages for users who are not logged in */}
                  <Route element={<PublicRoute />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                  </Route>

                  {/* Pages that require login */}
                  <Route element={<ProtectedLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/workout" element={<Workout />} />

                    <Route path="/exercises" element={<ExerciseLibrary />} />
                    <Route path="/exercises/:id" element={<ExerciseDetails />} />

                    <Route path="/measurements" element={<Measurements />} />

                    <Route path="/profile" element={<Profile />} />
                    <Route path="/edit-profile" element={<EditProfile />} />

                    <Route path="*" element={<NotFound />} />
                  </Route>

                </Routes>

              </Suspense>

            </main>

          </BrowserRouter>
        </AppProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}

export default App
