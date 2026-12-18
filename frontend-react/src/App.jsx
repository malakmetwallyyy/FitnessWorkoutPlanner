
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import AppProvider from './context/AppContext'

import ProtectedLayout from './components/ProtectedLayout'
import PublicRoute from './components/PublicRoute'

import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import NotFound from './pages/NotFound'

import ExerciseLibrary from './pages/ExerciseLibrary'
import ExerciseDetails from './pages/ExerciseDetails'

import Login from './pages/Login'
import Register from './pages/Register'
import Measurements from './pages/Measurements'
import Workout from './pages/Workout'

function App() {
  return (
    <AppProvider>
      <BrowserRouter>

        <main className="w-full max-w-7xl min-w-0 mx-auto min-h-screen px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">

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

        </main>

      </BrowserRouter>
    </AppProvider>
  )
}

export default App
