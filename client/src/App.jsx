
import { Routes, Route } from 'react-router-dom'

import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

import PatientDashboard from './pages/PatientDashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import AdminDashboard from './pages/AdminDashboard'

import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Patient Protected Route */}
      <Route element={<ProtectedRoute allowedRoles={['patient']} />}>
        <Route
          path="/patient/dashboard"
          element={<PatientDashboard />}
        />
      </Route>

      {/* Doctor Protected Route */}
      <Route element={<ProtectedRoute allowedRoles={['doctor']} />}>
        <Route
          path="/doctor/dashboard"
          element={<DoctorDashboard />}
        />
      </Route>

      {/* Admin Protected Route */}
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
      </Route>

    </Routes>
  )
}

export default App
