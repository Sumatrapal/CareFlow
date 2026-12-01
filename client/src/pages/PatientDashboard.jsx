
import { useEffect, useState } from 'react'

import {
  CalendarDays,
  Clock3,
  FileText,
  ArrowRight,
  MapPin,
} from 'lucide-react'

import DashboardLayout from '../layouts/DashboardLayout'
import API from '../api/axios'

function PatientDashboard() {
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch logged-in patient's profile
  useEffect(() => {
    const fetchPatientProfile = async () => {
      try {
        const response = await API.get('/protected/me')

        setPatient(response.data.user)
      } catch (error) {
        console.error('Profile fetch error:', error)

        setError(
          error.response?.data?.message ||
          'Unable to load your profile.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchPatientProfile()
  }, [])

  return (
    <DashboardLayout role="patient">

      {/* Header */}
      <div className="mb-8">

        <p className="text-sm font-medium text-[#7F1D2D]">
          Thursday, September 18, 2026
        </p>

        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#241A1C]">
          {loading
            ? 'Loading your profile...'
            : error
              ? 'Welcome to CareFlow'
              : `Good morning, ${patient?.name || 'Patient'}`}
        </h2>

        <p className="mt-2 text-sm text-[#756A6C]">
          Here's what's happening with your healthcare today.
        </p>

        {!loading && !error && patient && (
          <p className="mt-2 text-xs text-[#8E8080]">
            {patient.email}
          </p>
        )}

        {error && (
          <p className="mt-2 text-sm text-red-600">
            {error}
          </p>
        )}

      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          icon={<CalendarDays size={20} />}
          label="Upcoming appointments"
          value="2"
        />

        <StatCard
          icon={<Clock3 size={20} />}
          label="Next appointment"
          value="10:30 AM"
        />

        <StatCard
          icon={<FileText size={20} />}
          label="Medical records"
          value="8"
        />

        <StatCard
          icon={<CalendarDays size={20} />}
          label="Completed visits"
          value="14"
        />

      </div>

      {/* Content */}
      <div className="mt-6 grid gap-6 xl:grid-cols-3">

        {/* Upcoming */}
        <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6 xl:col-span-2">

          <div className="flex items-center justify-between">

            <div>
              <h3 className="font-semibold text-[#241A1C]">
                Upcoming appointments
              </h3>

              <p className="mt-1 text-xs text-[#8E8080]">
                Your scheduled visits
              </p>
            </div>

            <button className="flex items-center gap-1 text-xs font-semibold text-[#7F1D2D]">
              View all
              <ArrowRight size={14} />
            </button>

          </div>

          <div className="mt-6 space-y-3">

            <AppointmentCard
              doctor="Dr. Ananya Sharma"
              specialty="Cardiology"
              date="Today"
              time="10:30 AM"
            />

            <AppointmentCard
              doctor="Dr. Rahul Mehta"
              specialty="General Medicine"
              date="Sep 24"
              time="02:00 PM"
            />

          </div>

        </div>

        {/* Quick actions */}
        <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">

          <h3 className="font-semibold text-[#241A1C]">
            Quick actions
          </h3>

          <p className="mt-1 text-xs text-[#8E8080]">
            Common things you may need
          </p>

          <div className="mt-6 space-y-3">

            <ActionButton
              icon={<CalendarDays size={18} />}
              title="Book appointment"
            />

            <ActionButton
              icon={<FileText size={18} />}
              title="View medical records"
            />

            <ActionButton
              icon={<MapPin size={18} />}
              title="Find a doctor"
            />

          </div>

        </div>

      </div>

    </DashboardLayout>
  )
}

function StatCard({ icon, label, value }) {
  return (
    <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-5">

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1E2E5] text-[#7F1D2D]">
        {icon}
      </div>

      <p className="mt-4 text-2xl font-bold text-[#241A1C]">
        {value}
      </p>

      <p className="mt-1 text-xs text-[#8E8080]">
        {label}
      </p>

    </div>
  )
}

function AppointmentCard({ doctor, specialty, date, time }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-[#EEE5DE] bg-[#FBF8F4] p-4 sm:flex-row sm:items-center">

      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F1E2E5] text-sm font-bold text-[#7F1D2D]">
        {doctor
          .split(' ')
          .slice(1, 3)
          .map((word) => word[0])
          .join('')}
      </div>

      <div className="flex-1">

        <p className="text-sm font-semibold text-[#241A1C]">
          {doctor}
        </p>

        <p className="mt-1 text-xs text-[#8E8080]">
          {specialty}
        </p>

      </div>

      <div className="text-left sm:text-right">

        <p className="text-xs font-semibold text-[#7F1D2D]">
          {date}
        </p>

        <p className="mt-1 text-xs text-[#756A6C]">
          {time}
        </p>

      </div>

    </div>
  )
}

function ActionButton({ icon, title }) {
  return (
    <button className="flex w-full items-center gap-3 rounded-xl border border-[#E7DDD3] bg-[#FBF8F4] p-4 text-left transition hover:border-[#CDBBB3] hover:bg-[#F8F0EA]">

      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F1E2E5] text-[#7F1D2D]">
        {icon}
      </div>

      <span className="text-sm font-semibold text-[#3A2C2F]">
        {title}
      </span>

      <ArrowRight
        size={15}
        className="ml-auto text-[#9A8D8D]"
      />

    </button>
  )
}

export default PatientDashboard
