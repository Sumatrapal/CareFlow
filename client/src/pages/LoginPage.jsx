import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  HeartPulse,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react'
import axios from 'axios'

function LoginPage() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
const [loading, setLoading] = useState(false)
const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  })

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  
const handleSubmit = async (event) => {
  event.preventDefault()

  setError('')
  setLoading(true)

  try {
    const response = await axios.post(
      'http://localhost:5000/api/auth/login',
      {
        email: formData.email,
        password: formData.password,
      }
    )

    const { token, user } = response.data

    // Clear any previous login information
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')

    // Remember me: persistent storage or session storage
    const storage = formData.remember
      ? localStorage
      : sessionStorage

    storage.setItem('token', token)
    storage.setItem('user', JSON.stringify(user))

    // Redirect according to user role
    const dashboardRoutes = {
      patient: '/patient/dashboard',
      doctor: '/doctor/dashboard',
      admin: '/admin/dashboard',
    }

    const dashboard = dashboardRoutes[user.role]

    if (!dashboard) {
      throw new Error('Invalid user role')
    }

    navigate(dashboard)

  } catch (error) {
    console.error('Login error:', error)

    setError(
      error.response?.data?.message ||
      error.message ||
      'Unable to login. Please try again.'
    )
  } finally {
    setLoading(false)
  }
}


  return (
    <div className="min-h-screen bg-[#F7F3ED]">

      {/* Header */}
      <header className="border-b border-[#E7DDD3] bg-[#FFFDF9]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">

          <Link
            to="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7F1D2D] text-white">
              <HeartPulse size={20} />
            </div>

            <div>
              <p className="font-bold tracking-tight text-[#5F1725]">
                CareFlow
              </p>

              <p className="text-[11px] text-[#756A6C]">
                Healthcare Management
              </p>
            </div>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-[#756A6C] transition hover:text-[#7F1D2D]"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

        </div>
      </header>

      {/* Main */}
      <main className="flex min-h-[calc(100vh-73px)] items-center justify-center px-6 py-12">

        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="mb-8 text-center">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1E2E5] text-[#7F1D2D]">
              <HeartPulse size={27} />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#241A1C]">
              Welcome back
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#756A6C]">
              Sign in to your CareFlow account
            </p>

          </div>

          {/* Login Card */}
          <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-7 shadow-[0_20px_50px_rgba(95,23,37,0.08)] sm:p-8">

            <form onSubmit={handleSubmit}>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#3A2C2F]"
                >
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-[#DCCFC7] bg-white px-4 py-3 text-sm text-[#241A1C] outline-none transition placeholder:text-[#A69A99] focus:border-[#7F1D2D] focus:ring-4 focus:ring-[#7F1D2D]/10"
                />
              </div>

              {/* Password */}
              <div className="mt-5">

                <div className="mb-2 flex items-center justify-between">

                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-[#3A2C2F]"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-xs font-semibold text-[#7F1D2D] transition hover:text-[#5F1725]"
                    onClick={() => {
                      console.log('Forgot password clicked')
                    }}
                  >
                    Forgot password?
                  </button>

                </div>

                <div className="relative">

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-xl border border-[#DCCFC7] bg-white px-4 py-3 pr-12 text-sm text-[#241A1C] outline-none transition placeholder:text-[#A69A99] focus:border-[#7F1D2D] focus:ring-4 focus:ring-[#7F1D2D]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#8E8080] transition hover:bg-[#F7F3ED] hover:text-[#7F1D2D]"
                    aria-label={
                      showPassword
                        ? 'Hide password'
                        : 'Show password'
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* Remember me */}
              <div className="mt-5 flex items-center">

                <label className="flex cursor-pointer items-center gap-2">

                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-[#DCCFC7] accent-[#7F1D2D]"
                  />

                  <span className="text-sm text-[#756A6C]">
                    Remember me
                  </span>

                </label>

              </div>
{error && (
  <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
    {error}
  </div>
)}
              {/* Submit */}
             <button
  type="submit"
  disabled={loading}
  className="mt-7 flex w-full items-center justify-center rounded-xl bg-[#7F1D2D] px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#7F1D2D]/15 transition hover:bg-[#5F1725] focus:outline-none focus:ring-4 focus:ring-[#7F1D2D]/20 disabled:cursor-not-allowed disabled:opacity-70"
>
  {loading ? 'Signing in...' : 'Sign in'}
</button>

            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-4">

              <div className="h-px flex-1 bg-[#E7DDD3]" />

              <span className="text-xs text-[#9A8D8D]">
                New to CareFlow?
              </span>

              <div className="h-px flex-1 bg-[#E7DDD3]" />

            </div>

            {/* Register */}
            <Link
              to="/register"
              className="flex w-full items-center justify-center rounded-xl border border-[#DCCFC7] bg-white px-5 py-3.5 text-sm font-semibold text-[#5F1725] transition hover:bg-[#F9F2EC]"
            >
              Create an account
            </Link>

          </div>

          {/* Security note */}
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#8E8080]">

            <ShieldCheck
              size={15}
              className="text-[#7F1D2D]"
            />

            Secure access for your healthcare workspace

          </div>

        </div>

      </main>

    </div>
  )
}

export default LoginPage