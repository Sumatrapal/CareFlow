import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  ArrowLeft,
  Eye,
  EyeOff,
  HeartPulse,
  UserRound,
  Stethoscope,
  ShieldCheck,
} from 'lucide-react'

const roles = [
  {
    id: 'patient',
    title: 'Patient',
    description: 'Book appointments and manage your care',
    icon: UserRound,
  },
  {
    id: 'doctor',
    title: 'Doctor',
    description: 'Manage patients and appointments',
    icon: Stethoscope,
  },
  {
    id: 'admin',
    title: 'Admin',
    description: 'Manage the healthcare platform',
    icon: ShieldCheck,
  },
]

function RegisterPage() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'patient',
    agree: false,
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
    setSuccess('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (!formData.agree) {
      setError('Please accept the terms and privacy policy.')
      return
    }

    try {
      setLoading(true)

      const response = await axios.post(
        'http://localhost:5000/api/auth/register',
        {
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          password: formData.password,
          role: formData.role,
        }
      )

      setSuccess('Account created successfully! Redirecting to login...')

      console.log('Registration successful:', response.data)

      setTimeout(() => {
        navigate('/login')
      }, 1200)
    } catch (error) {
      const message =
        error.response?.data?.message ||
        'Something went wrong. Please try again.'

      setError(message)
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
      <main className="px-6 py-12 sm:py-16">

        <div className="mx-auto w-full max-w-2xl">

          {/* Heading */}
          <div className="mb-8 text-center">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1E2E5] text-[#7F1D2D]">
              <HeartPulse size={27} />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#241A1C]">
              Create your account
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#756A6C]">
              Join CareFlow and manage healthcare in one place
            </p>

          </div>

          {/* Card */}
          <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-7 shadow-[0_20px_50px_rgba(95,23,37,0.08)] sm:p-9">

            <form onSubmit={handleSubmit}>

              {/* Role */}
              <div>

                <label className="mb-3 block text-sm font-semibold text-[#3A2C2F]">
                  I am registering as
                </label>

                <div className="grid gap-3 sm:grid-cols-3">

                  {roles.map((role) => {
                    const Icon = role.icon
                    const selected = formData.role === role.id

                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() =>
                          setFormData((previous) => ({
                            ...previous,
                            role: role.id,
                          }))
                        }
                        className={`rounded-xl border p-4 text-left transition ${
                          selected
                            ? 'border-[#7F1D2D] bg-[#F8EDEF] ring-2 ring-[#7F1D2D]/10'
                            : 'border-[#DCCFC7] bg-white hover:border-[#BFAAA5] hover:bg-[#FBF7F2]'
                        }`}
                      >

                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                            selected
                              ? 'bg-[#7F1D2D] text-white'
                              : 'bg-[#F1E2E5] text-[#7F1D2D]'
                          }`}
                        >
                          <Icon size={18} />
                        </div>

                        <p className="mt-3 text-sm font-semibold text-[#241A1C]">
                          {role.title}
                        </p>

                        <p className="mt-1 text-xs leading-5 text-[#756A6C]">
                          {role.description}
                        </p>

                      </button>
                    )
                  })}

                </div>

              </div>

              {/* Name */}
              <div className="mt-7 grid gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block text-sm font-semibold text-[#3A2C2F]"
                  >
                    First name
                  </label>

                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    required
                    className="w-full rounded-xl border border-[#DCCFC7] bg-white px-4 py-3 text-sm text-[#241A1C] outline-none transition placeholder:text-[#A69A99] focus:border-[#7F1D2D] focus:ring-4 focus:ring-[#7F1D2D]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block text-sm font-semibold text-[#3A2C2F]"
                  >
                    Last name
                  </label>

                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    required
                    className="w-full rounded-xl border border-[#DCCFC7] bg-white px-4 py-3 text-sm text-[#241A1C] outline-none transition placeholder:text-[#A69A99] focus:border-[#7F1D2D] focus:ring-4 focus:ring-[#7F1D2D]/10"
                  />
                </div>

              </div>

              {/* Email */}
              <div className="mt-5">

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

                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-[#3A2C2F]"
                >
                  Password
                </label>

                <div className="relative">

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    minLength={8}
                    className="w-full rounded-xl border border-[#DCCFC7] bg-white px-4 py-3 pr-12 text-sm text-[#241A1C] outline-none transition placeholder:text-[#A69A99] focus:border-[#7F1D2D] focus:ring-4 focus:ring-[#7F1D2D]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#8E8080] transition hover:bg-[#F7F3ED] hover:text-[#7F1D2D]"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

                <p className="mt-2 text-xs text-[#9A8D8D]">
                  Use at least 8 characters.
                </p>

              </div>

              {/* Confirm Password */}
              <div className="mt-5">

                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-[#3A2C2F]"
                >
                  Confirm password
                </label>

                <div className="relative">

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter your password"
                    required
                    className="w-full rounded-xl border border-[#DCCFC7] bg-white px-4 py-3 pr-12 text-sm text-[#241A1C] outline-none transition placeholder:text-[#A69A99] focus:border-[#7F1D2D] focus:ring-4 focus:ring-[#7F1D2D]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#8E8080] transition hover:bg-[#F7F3ED] hover:text-[#7F1D2D]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* Terms */}
              <label className="mt-6 flex cursor-pointer items-start gap-3">

                <input
                  type="checkbox"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 rounded border-[#DCCFC7] accent-[#7F1D2D]"
                />

                <span className="text-sm leading-6 text-[#756A6C]">
                  I agree to the{' '}
                  <button
                    type="button"
                    className="font-semibold text-[#7F1D2D] hover:text-[#5F1725]"
                  >
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    className="font-semibold text-[#7F1D2D] hover:text-[#5F1725]"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>

              </label>

              {/* Error Message */}
              {error && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="mt-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  {success}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="mt-7 flex w-full items-center justify-center rounded-xl bg-[#7F1D2D] px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#7F1D2D]/15 transition hover:bg-[#5F1725] focus:outline-none focus:ring-4 focus:ring-[#7F1D2D]/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Creating account...' : 'Create account'}
              </button>

            </form>

            {/* Login */}
            <div className="mt-6 text-center text-sm text-[#756A6C]">

              Already have an account?{' '}

              <Link
                to="/login"
                className="font-semibold text-[#7F1D2D] transition hover:text-[#5F1725]"
              >
                Sign in
              </Link>

            </div>

          </div>

          {/* Security */}
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#8E8080]">

            <ShieldCheck
              size={15}
              className="text-[#7F1D2D]"
            />

            Your account will be protected with secure authentication.

          </div>

        </div>

      </main>

    </div>
  )
}

export default RegisterPage