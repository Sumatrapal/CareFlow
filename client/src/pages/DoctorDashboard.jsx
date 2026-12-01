import {
  CalendarDays,
  Clock3,
  Users,
  FileText,
  ArrowRight,
  CheckCircle2,
  MoreHorizontal,
} from 'lucide-react'

import DashboardLayout from '../layouts/DashboardLayout'
import { useEffect, useState } from 'react'
import API from '../api/axios'

function DoctorDashboard() {
  const [doctor, setDoctor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDoctorProfile = async () => {
      try {
        const response = await API.get('/protected/doctor/me')
        setDoctor(response.data.doctor)
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load doctor profile.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchDoctorProfile()
  }, [])
  return (
    <DashboardLayout role="doctor">

      {/* Header */}
      <div className="mb-8">

        <p className="text-sm font-medium text-[#7F1D2D]">
          Thursday, September 18, 2026
        </p>

        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#241A1C]">
          Good morning, {doctor?.name || 'Doctor'}
        </h2>

        <p className="mt-2 text-sm text-[#756A6C]">
  {loading
    ? 'Loading your profile...'
    : error
      ? error
      : `${doctor?.doctorProfile?.specialization || 'Doctor'} · ${doctor?.doctorProfile?.qualification || ''}`}
</p>

      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          icon={<CalendarDays size={20} />}
          label="Today's appointments"
          value="12"
        />

        <StatCard
          icon={<Users size={20} />}
          label="Total patients"
          value="248"
        />

        <StatCard
          icon={<Clock3 size={20} />}
          label="Pending appointments"
          value="4"
        />

        <StatCard
          icon={<CheckCircle2 size={20} />}
          label="Completed today"
          value="7"
        />

      </div>

      {/* Main content */}
      <div className="mt-6 grid gap-6 xl:grid-cols-3">

        {/* Today's appointments */}
        <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6 xl:col-span-2">

          <div className="flex items-center justify-between">

            <div>
              <h3 className="font-semibold text-[#241A1C]">
                Today's appointments
              </h3>

              <p className="mt-1 text-xs text-[#8E8080]">
                Thursday, September 18
              </p>
            </div>

            <button className="flex items-center gap-1 text-xs font-semibold text-[#7F1D2D]">
              View schedule
              <ArrowRight size={14} />
            </button>

          </div>

          <div className="mt-6 space-y-3">

            <DoctorAppointment
              time="09:00 AM"
              patient="Aarav Sharma"
              type="Follow-up"
              status="Completed"
            />

            <DoctorAppointment
              time="10:30 AM"
              patient="Riya Kapoor"
              type="General consultation"
              status="In progress"
            />

            <DoctorAppointment
              time="11:30 AM"
              patient="James Miller"
              type="Routine checkup"
              status="Upcoming"
            />

            <DoctorAppointment
              time="01:30 PM"
              patient="Meera Patel"
              type="Follow-up"
              status="Upcoming"
            />

            <DoctorAppointment
              time="03:00 PM"
              patient="Daniel Wilson"
              type="Consultation"
              status="Upcoming"
            />

          </div>

        </div>

        {/* Quick actions */}
        <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">

          <h3 className="font-semibold text-[#241A1C]">
            Quick actions
          </h3>

          <p className="mt-1 text-xs text-[#8E8080]">
            Manage your daily workflow
          </p>

          <div className="mt-6 space-y-3">

            <ActionButton
              icon={<CalendarDays size={18} />}
              title="View appointments"
            />

            <ActionButton
              icon={<Users size={18} />}
              title="View patients"
            />

            <ActionButton
              icon={<Clock3 size={18} />}
              title="Manage schedule"
            />

            <ActionButton
              icon={<FileText size={18} />}
              title="Medical records"
            />

          </div>

        </div>

      </div>

      {/* Lower section */}
      <div className="mt-6 grid gap-6 xl:grid-cols-2">

        {/* Recent patients */}
        <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">

          <div className="flex items-center justify-between">

            <div>
              <h3 className="font-semibold text-[#241A1C]">
                Recent patients
              </h3>

              <p className="mt-1 text-xs text-[#8E8080]">
                Patients you've recently seen
              </p>
            </div>

            <button className="text-xs font-semibold text-[#7F1D2D]">
              View all
            </button>

          </div>

          <div className="mt-6 space-y-4">

            <PatientRow
              initials="AS"
              name="Aarav Sharma"
              condition="Cardiology follow-up"
            />

            <PatientRow
              initials="RK"
              name="Riya Kapoor"
              condition="General consultation"
            />

            <PatientRow
              initials="JM"
              name="James Miller"
              condition="Routine checkup"
            />

            <PatientRow
              initials="MP"
              name="Meera Patel"
              condition="Blood pressure follow-up"
            />

          </div>

        </div>

        {/* Practice overview */}
        <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">

          <div className="flex items-center justify-between">

            <div>
              <h3 className="font-semibold text-[#241A1C]">
                Practice overview
              </h3>

              <p className="mt-1 text-xs text-[#8E8080]">
                Your activity this week
              </p>
            </div>

            <button className="rounded-lg p-1 text-[#9A8D8D] hover:bg-[#F7F3ED] hover:text-[#7F1D2D]">
              <MoreHorizontal size={18} />
            </button>

          </div>

          {/* Simple visual chart */}
          <div className="mt-7">

            <div className="flex h-32 items-end justify-between gap-3 px-2">

              <ChartBar height="45%" label="Mon" />
              <ChartBar height="70%" label="Tue" />
              <ChartBar height="55%" label="Wed" />
              <ChartBar height="85%" label="Thu" />
              <ChartBar height="65%" label="Fri" />
              <ChartBar height="35%" label="Sat" />
              <ChartBar height="20%" label="Sun" />

            </div>

          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#EEE5DE] pt-5">

            <div>
              <p className="text-2xl font-bold text-[#241A1C]">
                56
              </p>

              <p className="mt-1 text-xs text-[#8E8080]">
                Appointments this week
              </p>
            </div>

            <div className="text-right">

              <p className="text-sm font-semibold text-[#7F1D2D]">
                +12%
              </p>

              <p className="mt-1 text-xs text-[#8E8080]">
                vs last week
              </p>

            </div>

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

function DoctorAppointment({ time, patient, type, status }) {
  const statusStyles = {
    Completed: 'bg-[#E8F4EC] text-[#16733A]',
    'In progress': 'bg-[#F8EDEF] text-[#7F1D2D]',
    Upcoming: 'bg-[#F5F0E9] text-[#756A6C]',
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#EEE5DE] bg-[#FBF8F4] p-4 sm:flex-row sm:items-center">

      <div className="w-20">

        <p className="text-xs font-bold text-[#7F1D2D]">
          {time}
        </p>

      </div>

      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F1E2E5] text-xs font-bold text-[#7F1D2D]">
        {patient
          .split(' ')
          .map((word) => word[0])
          .join('')}
      </div>

      <div className="flex-1">

        <p className="text-sm font-semibold text-[#241A1C]">
          {patient}
        </p>

        <p className="mt-1 text-xs text-[#8E8080]">
          {type}
        </p>

      </div>

      <span
        className={`w-fit rounded-full px-3 py-1 text-[11px] font-semibold ${statusStyles[status]}`}
      >
        {status}
      </span>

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

function PatientRow({ initials, name, condition }) {
  return (
    <div className="flex items-center gap-3">

      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F1E2E5] text-xs font-bold text-[#7F1D2D]">
        {initials}
      </div>

      <div className="flex-1">

        <p className="text-sm font-semibold text-[#241A1C]">
          {name}
        </p>

        <p className="mt-1 text-xs text-[#8E8080]">
          {condition}
        </p>

      </div>

      <ArrowRight
        size={15}
        className="text-[#B0A3A0]"
      />

    </div>
  )
}

function ChartBar({ height, label }) {
  return (
    <div className="flex h-full flex-1 flex-col items-center justify-end gap-2">

      <div
        className="w-full max-w-7 rounded-t-md bg-[#A83246]/80"
        style={{ height }}
      />

      <span className="text-[10px] text-[#9A8D8D]">
        {label}
      </span>

    </div>
  )
}

export default DoctorDashboard