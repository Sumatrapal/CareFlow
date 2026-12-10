import { useEffect, useState } from 'react'
import { CalendarDays, UserRound, Users } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import API from '../api/axios'

function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [doctor, setDoctor] = useState({ name: '', email: '', password: '', phone: '', specialization: '', qualification: '', experienceYears: '', licenseNumber: '' })

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const [statsResult, usersResult, appointmentsResult] = await Promise.all([
        API.get('/admin/stats'),
        API.get('/admin/users', { params: { limit: 20 } }),
        API.get('/admin/appointments', { params: { limit: 20 } }),
      ])
      setStats(statsResult.data)
      setUsers(usersResult.data.users || [])
      setAppointments(appointmentsResult.data.appointments || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load administration data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => { load() }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  const createDoctor = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    try {
      await API.post('/doctors', { ...doctor, experienceYears: Number(doctor.experienceYears || 0) })
      setNotice('Doctor account created successfully.')
      setShowCreate(false)
      setDoctor({ name: '', email: '', password: '', phone: '', specialization: '', qualification: '', experienceYears: '', licenseNumber: '' })
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create doctor account.')
    }
  }

  return (
    <DashboardLayout role="admin">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-sm font-medium text-[#7F1D2D]">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p><h2 className="mt-2 text-3xl font-bold text-[#241A1C]">Administration</h2></div>
        <button onClick={() => setShowCreate(true)} className="rounded-xl bg-[#7F1D2D] px-4 py-3 text-sm font-semibold text-white">Create doctor</button>
      </div>
      {notice && <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{notice}</div>}
      {error && <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<Users size={20} />} label="Total users" value={loading ? '-' : stats?.totalUsers ?? 0} />
        <StatCard icon={<UserRound size={20} />} label="Doctors" value={loading ? '-' : stats?.doctors ?? 0} />
        <StatCard icon={<Users size={20} />} label="Patients" value={loading ? '-' : stats?.patients ?? 0} />
        <StatCard icon={<CalendarDays size={20} />} label="Appointments" value={loading ? '-' : stats?.appointments ?? 0} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">
          <h3 className="font-semibold">Recent users</h3>
          <div className="mt-5 space-y-3">
            {users.map((user) => <div key={user._id} className="flex items-center justify-between rounded-xl border border-[#EEE5DE] p-3"><div><p className="text-sm font-semibold">{user.name}</p><p className="text-xs text-[#756A6C]">{user.email}</p></div><span className="text-xs capitalize text-[#7F1D2D]">{user.role}</span></div>)}
            {!loading && users.length === 0 && <p className="text-sm text-[#756A6C]">No users found.</p>}
          </div>
        </section>
        <section className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">
          <h3 className="font-semibold">Recent appointments</h3>
          <div className="mt-5 space-y-3">
            {appointments.map((item) => <div key={item._id} className="rounded-xl border border-[#EEE5DE] p-3"><div className="flex justify-between gap-3"><p className="text-sm font-semibold">{item.patient?.name} → {item.doctor?.name}</p><span className="text-xs capitalize text-[#7F1D2D]">{item.status}</span></div><p className="mt-1 text-xs text-[#756A6C]">{new Date(item.scheduledAt).toLocaleString()}</p></div>)}
            {!loading && appointments.length === 0 && <p className="text-sm text-[#756A6C]">No appointments found.</p>}
          </div>
        </section>
      </div>

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <form onSubmit={createDoctor} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-[#FFFDF9] p-6">
            <h3 className="font-semibold">Create doctor account</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ['name','Name'], ['email','Email'], ['password','Password'], ['phone','Phone'],
                ['specialization','Specialization'], ['qualification','Qualification'], ['experienceYears','Experience (years)'], ['licenseNumber','License number'],
              ].map(([key, label]) => <label key={key} className="text-sm font-semibold">{label}<input required={['name','email','password','specialization','qualification','licenseNumber'].includes(key)} type={key === 'password' ? 'password' : key === 'email' ? 'email' : key === 'experienceYears' ? 'number' : 'text'} value={doctor[key]} onChange={(event) => setDoctor({ ...doctor, [key]: event.target.value })} className="mt-2 w-full rounded-xl border border-[#DCCFC7] px-3 py-2 text-sm font-normal" /></label>)}
            </div>
            <div className="mt-5 flex gap-3"><button type="button" onClick={() => setShowCreate(false)} className="flex-1 rounded-xl border px-4 py-3 text-sm font-semibold">Cancel</button><button type="submit" className="flex-1 rounded-xl bg-[#7F1D2D] px-4 py-3 text-sm font-semibold text-white">Create doctor</button></div>
          </form>
        </div>
      )}
    </DashboardLayout>
  )
}

function StatCard({ icon, label, value }) {
  return <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-5"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1E2E5] text-[#7F1D2D]">{icon}</div><p className="mt-4 text-2xl font-bold">{value}</p><p className="mt-1 text-xs text-[#8E8080]">{label}</p></div>
}

export default AdminDashboard
