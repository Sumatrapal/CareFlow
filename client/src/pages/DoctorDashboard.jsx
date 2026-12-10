import { useEffect, useState } from 'react'
import { CalendarDays, CheckCircle2, Clock3, Users } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import API from '../api/axios'

function DoctorDashboard() {
  const [doctor, setDoctor] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const [profile, appointmentResult] = await Promise.all([
        API.get('/protected/doctor/me'),
        API.get('/appointments/doctor'),
      ])
      setDoctor(profile.data.doctor)
      setAppointments(appointmentResult.data.appointments || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load doctor workspace.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => { load() }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  const updateStatus = async (id, status) => {
    setError('')
    setNotice('')
    try {
      await API.patch(`/appointments/${id}/status`, { status })
      setNotice(`Appointment ${status} successfully.`)
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update appointment.')
    }
  }

  const pending = appointments.filter((item) => item.status === 'pending').length
  const completed = appointments.filter((item) => item.status === 'completed').length
  const uniquePatients = new Set(appointments.map((item) => item.patient?._id).filter(Boolean)).size
  const upcoming = appointments.filter((item) => ['pending', 'confirmed'].includes(item.status)).sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))

  return (
    <DashboardLayout role="doctor">
      <div className="mb-8">
        <p className="text-sm font-medium text-[#7F1D2D]">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        <h2 className="mt-2 text-3xl font-bold text-[#241A1C]">Good morning, {doctor?.name || 'Doctor'}</h2>
        <p className="mt-2 text-sm text-[#756A6C]">{doctor?.doctorProfile?.specialization || 'Doctor'} · {doctor?.doctorProfile?.qualification || ''}</p>
      </div>

      {notice && <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{notice}</div>}
      {error && <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<CalendarDays size={20} />} label="Upcoming" value={loading ? '-' : upcoming.length} />
        <StatCard icon={<Users size={20} />} label="Patients" value={loading ? '-' : uniquePatients} />
        <StatCard icon={<Clock3 size={20} />} label="Pending" value={loading ? '-' : pending} />
        <StatCard icon={<CheckCircle2 size={20} />} label="Completed" value={loading ? '-' : completed} />
      </div>

      <section className="mt-6 rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">
        <h3 className="font-semibold">Assigned appointments</h3>
        {loading ? <p className="mt-6 text-sm text-[#756A6C]">Loading appointments...</p> :
          appointments.length === 0 ? <p className="mt-6 text-sm text-[#756A6C]">No assigned appointments.</p> :
          <div className="mt-5 space-y-3">
            {appointments.map((item) => (
              <div key={item._id} className="rounded-xl border border-[#EEE5DE] bg-[#FBF8F4] p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="w-32 text-xs font-bold text-[#7F1D2D]">{new Date(item.scheduledAt).toLocaleString()}</div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{item.patient?.name || 'Patient'}</p>
                    <p className="mt-1 text-xs text-[#756A6C]">{item.patient?.email}</p>
                    {item.reason && <p className="mt-1 text-xs text-[#756A6C]">Reason: {item.reason}</p>}
                  </div>
                  <Status status={item.status} />
                  <div className="flex flex-wrap gap-2">
                    {item.status === 'pending' && <>
                      <button onClick={() => updateStatus(item._id, 'confirmed')} className="rounded-lg bg-[#7F1D2D] px-3 py-2 text-xs font-semibold text-white">Confirm</button>
                      <button onClick={() => updateStatus(item._id, 'rejected')} className="rounded-lg border px-3 py-2 text-xs font-semibold">Reject</button>
                    </>}
                    {item.status === 'confirmed' && <>
                      <button onClick={() => updateStatus(item._id, 'completed')} className="rounded-lg bg-[#7F1D2D] px-3 py-2 text-xs font-semibold text-white">Complete</button>
                      <button onClick={() => updateStatus(item._id, 'cancelled')} className="rounded-lg border px-3 py-2 text-xs font-semibold">Cancel</button>
                    </>}
                  </div>
                </div>
              </div>
            ))}
          </div>}
      </section>
    </DashboardLayout>
  )
}

function StatCard({ icon, label, value }) {
  return <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-5"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1E2E5] text-[#7F1D2D]">{icon}</div><p className="mt-4 text-2xl font-bold">{value}</p><p className="mt-1 text-xs text-[#8E8080]">{label}</p></div>
}

function Status({ status }) {
  const styles = { pending: 'bg-yellow-50 text-yellow-700', confirmed: 'bg-green-50 text-green-700', completed: 'bg-blue-50 text-blue-700', cancelled: 'bg-gray-100 text-gray-700', rejected: 'bg-red-50 text-red-700' }
  return <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || 'bg-gray-100 text-gray-700'}`}>{status}</span>
}

export default DoctorDashboard
