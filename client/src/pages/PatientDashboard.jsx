import { useEffect, useState } from 'react'
import { CalendarDays, Clock3, Search, X } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import API from '../api/axios'

function PatientDashboard() {
  const [patient, setPatient] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [bookingDoctor, setBookingDoctor] = useState(null)
  const [booking, setBooking] = useState({ scheduledAt: '', durationMinutes: 30, reason: '' })

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const [profile, appointmentResult, doctorResult] = await Promise.all([
        API.get('/protected/me'),
        API.get('/appointments/my'),
        API.get('/doctors', { params: { limit: 100 } }),
      ])
      setPatient(profile.data.user)
      setAppointments(appointmentResult.data.appointments || [])
      setDoctors(doctorResult.data.doctors || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load your CareFlow data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => { load() }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  const upcoming = appointments.filter((item) => ['pending', 'confirmed'].includes(item.status) && new Date(item.scheduledAt) >= new Date())
  const past = appointments.filter((item) => ['completed', 'cancelled', 'rejected'].includes(item.status) || new Date(item.scheduledAt) < new Date())

  const filteredDoctors = doctors.filter((doctor) => {
    const text = `${doctor.name} ${doctor.doctorProfile?.specialization || ''}`.toLowerCase()
    return text.includes(search.toLowerCase()) &&
      (!specialization || doctor.doctorProfile?.specialization?.toLowerCase().includes(specialization.toLowerCase()))
  })

  const specializations = [...new Set(doctors.map((doctor) => doctor.doctorProfile?.specialization).filter(Boolean))]

  const bookAppointment = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    try {
      await API.post('/appointments', {
        doctorId: bookingDoctor._id,
        scheduledAt: booking.scheduledAt,
        durationMinutes: Number(booking.durationMinutes),
        reason: booking.reason,
      })
      setNotice('Appointment booked successfully.')
      setBookingDoctor(null)
      setBooking({ scheduledAt: '', durationMinutes: 30, reason: '' })
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to book appointment.')
    }
  }

  const cancelAppointment = async (id) => {
    setError('')
    setNotice('')
    try {
      await API.patch(`/appointments/${id}/status`, { status: 'cancelled' })
      setNotice('Appointment cancelled.')
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to cancel appointment.')
    }
  }

  return (
    <DashboardLayout role="patient">
      <div className="mb-8">
        <p className="text-sm font-medium text-[#7F1D2D]">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        <h2 className="mt-2 text-3xl font-bold text-[#241A1C]">Good morning, {patient?.name || 'Patient'}</h2>
      </div>

      {notice && <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{notice}</div>}
      {error && <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<CalendarDays size={20} />} label="Upcoming" value={loading ? '-' : upcoming.length} />
        <StatCard icon={<Clock3 size={20} />} label="Past visits" value={loading ? '-' : past.length} />
        <StatCard icon={<Search size={20} />} label="Available doctors" value={loading ? '-' : doctors.length} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6 xl:col-span-2">
          <h3 className="font-semibold">Upcoming appointments</h3>
          {loading ? <p className="mt-6 text-sm text-[#756A6C]">Loading appointments...</p> :
            upcoming.length === 0 ? <p className="mt-6 text-sm text-[#756A6C]">No upcoming appointments.</p> :
            <div className="mt-5 space-y-3">
              {upcoming.map((item) => (
                <div key={item._id} className="rounded-xl border border-[#EEE5DE] bg-[#FBF8F4] p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{item.doctor?.name || 'Doctor'}</p>
                      <p className="mt-1 text-xs text-[#756A6C]">{item.doctor?.doctorProfile?.specialization || 'CareFlow doctor'}</p>
                      <p className="mt-2 text-sm text-[#7F1D2D]">{new Date(item.scheduledAt).toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <Status status={item.status} />
                      <button onClick={() => cancelAppointment(item._id)} className="mt-3 block text-xs font-semibold text-[#7F1D2D]">Cancel</button>
                    </div>
                  </div>
                  {item.reason && <p className="mt-3 text-xs text-[#756A6C]">Reason: {item.reason}</p>}
                </div>
              ))}
            </div>}
        </section>

        <section className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">
          <h3 className="font-semibold">Find a doctor</h3>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search doctors" className="mt-5 w-full rounded-xl border border-[#DCCFC7] px-3 py-2 text-sm" />
          <select value={specialization} onChange={(event) => setSpecialization(event.target.value)} className="mt-3 w-full rounded-xl border border-[#DCCFC7] px-3 py-2 text-sm">
            <option value="">All specializations</option>
            {specializations.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <div className="mt-4 max-h-96 space-y-3 overflow-y-auto">
            {filteredDoctors.map((doctor) => (
              <div key={doctor._id} className="rounded-xl border border-[#EEE5DE] p-3">
                <p className="text-sm font-semibold">{doctor.name}</p>
                <p className="mt-1 text-xs text-[#756A6C]">{doctor.doctorProfile?.specialization || 'General practice'}</p>
                <button onClick={() => setBookingDoctor(doctor)} className="mt-3 text-xs font-semibold text-[#7F1D2D]">Book appointment</button>
              </div>
            ))}
            {filteredDoctors.length === 0 && <p className="text-sm text-[#756A6C]">No doctors match your search.</p>}
          </div>
        </section>
      </div>

      {bookingDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <form onSubmit={bookAppointment} className="w-full max-w-md rounded-2xl bg-[#FFFDF9] p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div><h3 className="font-semibold">Book {bookingDoctor.name}</h3><p className="mt-1 text-xs text-[#756A6C]">{bookingDoctor.doctorProfile?.specialization}</p></div>
              <button type="button" onClick={() => setBookingDoctor(null)}><X size={18} /></button>
            </div>
            <label className="mt-5 block text-sm font-semibold">Date and time</label>
            <input required type="datetime-local" value={booking.scheduledAt} onChange={(event) => setBooking({ ...booking, scheduledAt: event.target.value })} className="mt-2 w-full rounded-xl border border-[#DCCFC7] px-3 py-2 text-sm" />
            <label className="mt-4 block text-sm font-semibold">Duration</label>
            <select value={booking.durationMinutes} onChange={(event) => setBooking({ ...booking, durationMinutes: event.target.value })} className="mt-2 w-full rounded-xl border border-[#DCCFC7] px-3 py-2 text-sm">
              {[15,30,45,60,90,120].map((minutes) => <option key={minutes} value={minutes}>{minutes} minutes</option>)}
            </select>
            <label className="mt-4 block text-sm font-semibold">Reason</label>
            <textarea required maxLength={500} value={booking.reason} onChange={(event) => setBooking({ ...booking, reason: event.target.value })} className="mt-2 w-full rounded-xl border border-[#DCCFC7] px-3 py-2 text-sm" rows={3} />
            <button type="submit" className="mt-5 w-full rounded-xl bg-[#7F1D2D] px-4 py-3 text-sm font-semibold text-white">Confirm booking</button>
          </form>
        </div>
      )}
    </DashboardLayout>
  )
}

function StatCard({ icon, label, value }) {
  return <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-5"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1E2E5] text-[#7F1D2D]">{icon}</div><p className="mt-4 text-2xl font-bold">{value}</p><p className="mt-1 text-xs text-[#8E8080]">{label}</p></div>
}

function Status({ status }) {
  const styles = { pending: 'bg-yellow-50 text-yellow-700', confirmed: 'bg-green-50 text-green-700', completed: 'bg-blue-50 text-blue-700', cancelled: 'bg-gray-100 text-gray-700', rejected: 'bg-red-50 text-red-700' }
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || 'bg-gray-100 text-gray-700'}`}>{status}</span>
}

export default PatientDashboard
