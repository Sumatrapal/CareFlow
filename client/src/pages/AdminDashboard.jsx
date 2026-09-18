import {
  CalendarDays,
  Users,
  UserRound,
  Building2,
  ArrowUpRight,
  ArrowRight,
  Activity,
  MoreHorizontal,
} from 'lucide-react'

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

import DashboardLayout from '../layouts/DashboardLayout'

const appointmentData = [
  { day: 'Mon', appointments: 42 },
  { day: 'Tue', appointments: 58 },
  { day: 'Wed', appointments: 51 },
  { day: 'Thu', appointments: 67 },
  { day: 'Fri', appointments: 61 },
  { day: 'Sat', appointments: 38 },
  { day: 'Sun', appointments: 24 },
]

const departmentData = [
  {
    name: 'Cardiology',
    value: 32,
  },
  {
    name: 'General Medicine',
    value: 27,
  },
  {
    name: 'Neurology',
    value: 18,
  },
  {
    name: 'Orthopedics',
    value: 14,
  },
  {
    name: 'Other',
    value: 9,
  },
]

const chartColors = [
  '#7F1D2D',
  '#A83246',
  '#C65A70',
  '#D99AA8',
  '#E8CBD1',
]

function AdminDashboard() {
  return (
    <DashboardLayout role="admin">

      {/* Header */}
      <div className="mb-8">

        <p className="text-sm font-medium text-[#7F1D2D]">
          Thursday, September 18, 2026
        </p>

        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#241A1C]">
          Good morning, Sumatra
        </h2>

        <p className="mt-2 text-sm text-[#756A6C]">
          Here's an overview of your healthcare platform.
        </p>

      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          icon={<Users size={20} />}
          label="Total users"
          value="1,284"
          change="+8.2%"
        />

        <StatCard
          icon={<UserRound size={20} />}
          label="Doctors"
          value="86"
          change="+4.1%"
        />

        <StatCard
          icon={<Users size={20} />}
          label="Patients"
          value="1,198"
          change="+9.4%"
        />

        <StatCard
          icon={<CalendarDays size={20} />}
          label="Appointments"
          value="342"
          change="+12.6%"
        />

      </div>

      {/* Analytics */}
      <div className="mt-6 grid gap-6 xl:grid-cols-3">

        {/* Appointment chart */}
        <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6 xl:col-span-2">

          <div className="flex items-start justify-between">

            <div>
              <h3 className="font-semibold text-[#241A1C]">
                Appointment trends
              </h3>

              <p className="mt-1 text-xs text-[#8E8080]">
                Appointments across the platform this week
              </p>
            </div>

            <button className="rounded-lg p-1 text-[#9A8D8D] transition hover:bg-[#F7F3ED] hover:text-[#7F1D2D]">
              <MoreHorizontal size={18} />
            </button>

          </div>

          <div className="mt-7 h-64">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <AreaChart data={appointmentData}>

                <defs>

                  <linearGradient
                    id="appointmentGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >

                    <stop
                      offset="0%"
                      stopColor="#7F1D2D"
                      stopOpacity={0.22}
                    />

                    <stop
                      offset="100%"
                      stopColor="#7F1D2D"
                      stopOpacity={0}
                    />

                  </linearGradient>

                </defs>

                <CartesianGrid
                  stroke="#EDE4DE"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#8E8080',
                    fontSize: 11,
                  }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#8E8080',
                    fontSize: 11,
                  }}
                />

                <Tooltip
                  contentStyle={{
                    border: '1px solid #E7DDD3',
                    borderRadius: '10px',
                    backgroundColor: '#FFFDF9',
                    boxShadow: '0 8px 30px rgba(95, 23, 37, 0.08)',
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="appointments"
                  stroke="#7F1D2D"
                  strokeWidth={2.5}
                  fill="url(#appointmentGradient)"
                />

              </AreaChart>
            </ResponsiveContainer>

          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-[#EEE5DE] pt-5">

            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8F4EC]">
              <ArrowUpRight
                size={16}
                className="text-[#16733A]"
              />
            </div>

            <p className="text-xs text-[#756A6C]">
              <span className="font-semibold text-[#16733A]">
                12.6% increase
              </span>{' '}
              in appointments compared with last week.
            </p>

          </div>

        </div>

        {/* Department chart */}
        <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">

          <div className="flex items-start justify-between">

            <div>
              <h3 className="font-semibold text-[#241A1C]">
                Departments
              </h3>

              <p className="mt-1 text-xs text-[#8E8080]">
                Appointment distribution
              </p>
            </div>

            <button className="text-xs font-semibold text-[#7F1D2D]">
              View all
            </button>

          </div>

          <div className="mt-5 h-52">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>

                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={78}
                  paddingAngle={3}
                  dataKey="value"
                >

                  {departmentData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={chartColors[index]}
                    />
                  ))}

                </Pie>

                <Tooltip />

              </PieChart>
            </ResponsiveContainer>

          </div>

          <div className="space-y-2">

            {departmentData.map((department, index) => (
              <div
                key={department.name}
                className="flex items-center gap-3"
              >

                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: chartColors[index],
                  }}
                />

                <span className="flex-1 text-xs text-[#756A6C]">
                  {department.name}
                </span>

                <span className="text-xs font-semibold text-[#3A2C2F]">
                  {department.value}%
                </span>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* Management */}
      <div className="mt-6 grid gap-6 xl:grid-cols-2">

        {/* Recent registrations */}
        <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">

          <div className="flex items-center justify-between">

            <div>
              <h3 className="font-semibold text-[#241A1C]">
                Recent registrations
              </h3>

              <p className="mt-1 text-xs text-[#8E8080]">
                Latest users joining CareFlow
              </p>
            </div>

            <button className="flex items-center gap-1 text-xs font-semibold text-[#7F1D2D]">
              View all
              <ArrowRight size={14} />
            </button>

          </div>

          <div className="mt-6 space-y-4">

            <UserRow
              initials="RK"
              name="Riya Kapoor"
              role="Patient"
              time="12 min ago"
            />

            <UserRow
              initials="AM"
              name="Dr. Arjun Mehta"
              role="Doctor"
              time="34 min ago"
            />

            <UserRow
              initials="PS"
              name="Priya Singh"
              role="Patient"
              time="1 hour ago"
            />

            <UserRow
              initials="VK"
              name="Dr. Vikram Kumar"
              role="Doctor"
              time="2 hours ago"
            />

          </div>

        </div>

        {/* System activity */}
        <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-6">

          <div className="flex items-center justify-between">

            <div>
              <h3 className="font-semibold text-[#241A1C]">
                System activity
              </h3>

              <p className="mt-1 text-xs text-[#8E8080]">
                Recent platform events
              </p>
            </div>

            <Activity
              size={19}
              className="text-[#7F1D2D]"
            />

          </div>

          <div className="mt-6 space-y-4">

            <ActivityRow
              title="Appointment completed"
              description="Dr. Ananya Sharma completed a consultation"
              time="5 min ago"
            />

            <ActivityRow
              title="New doctor registered"
              description="Dr. Vikram Kumar joined Cardiology"
              time="42 min ago"
            />

            <ActivityRow
              title="Appointment cancelled"
              description="Patient cancelled a scheduled visit"
              time="1 hour ago"
            />

            <ActivityRow
              title="Department updated"
              description="Cardiology schedule was updated"
              time="2 hours ago"
            />

          </div>

        </div>

      </div>

      {/* Management cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <ManagementCard
          icon={<Users size={20} />}
          title="Manage users"
          description="View and manage patient accounts."
        />

        <ManagementCard
          icon={<UserRound size={20} />}
          title="Manage doctors"
          description="Manage doctors, specialties and availability."
        />

        <ManagementCard
          icon={<Building2 size={20} />}
          title="Departments"
          description="Configure departments and healthcare services."
        />

      </div>

    </DashboardLayout>
  )
}

function StatCard({ icon, label, value, change }) {
  return (
    <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-5">

      <div className="flex items-center justify-between">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1E2E5] text-[#7F1D2D]">
          {icon}
        </div>

        <span className="rounded-full bg-[#E8F4EC] px-2.5 py-1 text-[10px] font-semibold text-[#16733A]">
          {change}
        </span>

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

function UserRow({ initials, name, role, time }) {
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
          {role}
        </p>

      </div>

      <span className="text-[11px] text-[#9A8D8D]">
        {time}
      </span>

    </div>
  )
}

function ActivityRow({ title, description, time }) {
  return (
    <div className="flex gap-3">

      <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#A83246]" />

      <div className="flex-1">

        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm font-semibold text-[#241A1C]">
            {title}
          </p>

          <span className="text-[10px] text-[#9A8D8D]">
            {time}
          </span>

        </div>

        <p className="mt-1 text-xs leading-5 text-[#8E8080]">
          {description}
        </p>

      </div>

    </div>
  )
}

function ManagementCard({ icon, title, description }) {
  return (
    <button className="group flex items-center gap-4 rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-5 text-left transition hover:-translate-y-0.5 hover:border-[#CDBBB3] hover:shadow-md">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1E2E5] text-[#7F1D2D]">
        {icon}
      </div>

      <div className="flex-1">

        <p className="text-sm font-semibold text-[#241A1C]">
          {title}
        </p>

        <p className="mt-1 text-xs leading-5 text-[#8E8080]">
          {description}
        </p>

      </div>

      <ArrowRight
        size={16}
        className="text-[#B0A3A0] transition group-hover:translate-x-1 group-hover:text-[#7F1D2D]"
      />

    </button>
  )
}

export default AdminDashboard