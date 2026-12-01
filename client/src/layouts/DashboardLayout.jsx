
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  UserRound,
  FileText,
  Clock3,
  Building2,
  Settings,
  LogOut,
  HeartPulse,
  Menu,
  Bell,
  Search,
} from 'lucide-react'

import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function DashboardLayout({ children, role = 'patient' }) {
  const navigate = useNavigate()

  // Get logged-in user information
  const [currentUser] = useState(() => {
    const storedUser =
      localStorage.getItem('user') ||
      sessionStorage.getItem('user')

    try {
      return storedUser ? JSON.parse(storedUser) : null
    } catch {
      return null
    }
  })

  // Dynamic user information
  const userName = currentUser?.name || 'User'

  // Generate initials automatically
  const userInitials = userName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase() || 'U'

  // Logout functionality
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')

    navigate('/login', { replace: true })
  }

  const navigation = {
    patient: [
      {
        label: 'Dashboard',
        icon: LayoutDashboard,
      },
      {
        label: 'Appointments',
        icon: CalendarDays,
      },
      {
        label: 'Doctors',
        icon: StethoscopeIcon,
      },
      {
        label: 'Medical Records',
        icon: FileText,
      },
    ],

    doctor: [
      {
        label: 'Dashboard',
        icon: LayoutDashboard,
      },
      {
        label: 'Appointments',
        icon: CalendarDays,
      },
      {
        label: 'Patients',
        icon: Users,
      },
      {
        label: 'Schedule',
        icon: Clock3,
      },
      {
        label: 'Medical Records',
        icon: FileText,
      },
    ],

    admin: [
      {
        label: 'Dashboard',
        icon: LayoutDashboard,
      },
      {
        label: 'Appointments',
        icon: CalendarDays,
      },
      {
        label: 'Patients',
        icon: Users,
      },
      {
        label: 'Doctors',
        icon: UserRound,
      },
      {
        label: 'Departments',
        icon: Building2,
      },
    ],
  }

  const currentNavigation = navigation[role] || navigation.patient

  const roleLabel = {
    patient: 'Patient',
    doctor: 'Doctor',
    admin: 'Administrator',
  }

  return (
    <div className="min-h-screen bg-[#F7F3ED] text-[#241A1C]">

      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-[#E7DDD3] bg-[#FFFDF9] lg:flex lg:flex-col">

        {/* Logo */}
        <div className="flex h-20 items-center border-b border-[#E7DDD3] px-6">

          <div className="flex items-center gap-3">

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

          </div>

        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6">

          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#A09591]">
            Main menu
          </p>

          <div className="space-y-1">

            {currentNavigation.map((item, index) => {
              const Icon = item.icon
              const active = index === 0

              return (
                <button
                  key={item.label}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    active
                      ? 'bg-[#F1E2E5] text-[#7F1D2D]'
                      : 'text-[#756A6C] hover:bg-[#F8F3EE] hover:text-[#5F1725]'
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              )
            })}

          </div>

          {/* Settings */}
          <div className="mt-8">

            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#A09591]">
              Account
            </p>

            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#756A6C] transition hover:bg-[#F8F3EE] hover:text-[#5F1725]">
              <Settings size={18} />
              Settings
            </button>

          </div>

        </nav>

        {/* Dynamic User Profile */}
        <div className="border-t border-[#E7DDD3] p-4">

          <div className="flex items-center gap-3 rounded-xl bg-[#FBF7F2] p-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1E2E5] text-xs font-bold text-[#7F1D2D]">
              {userInitials}
            </div>

            <div className="min-w-0 flex-1">

              <p className="truncate text-sm font-semibold text-[#241A1C]">
                {userName}
              </p>

              <p className="truncate text-xs capitalize text-[#8E8080]">
                {roleLabel[role]}
              </p>

            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="text-[#9A8D8D] transition hover:text-[#7F1D2D]"
              title="Log out"
              aria-label="Log out"
            >
              <LogOut size={17} />
            </button>

          </div>

        </div>

      </aside>

      {/* Main area */}
      <div className="lg:pl-64">

        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-[#E7DDD3] bg-[#FFFDF9]/95 px-5 backdrop-blur sm:px-8">

          <div className="flex items-center gap-3">

            <button className="rounded-lg p-2 text-[#756A6C] hover:bg-[#F7F3ED] lg:hidden">
              <Menu size={21} />
            </button>

            <div>

              <p className="text-xs text-[#9A8D8D]">
                {roleLabel[role]} workspace
              </p>

              <h1 className="text-lg font-semibold text-[#241A1C]">
                CareFlow
              </h1>

            </div>

          </div>

          <div className="flex items-center gap-3">

            {/* Search */}
            <button className="hidden rounded-xl border border-[#E7DDD3] bg-white p-2.5 text-[#756A6C] transition hover:border-[#CDBBB3] hover:text-[#7F1D2D] sm:block">
              <Search size={18} />
            </button>

            {/* Notifications */}
            <button className="relative rounded-xl border border-[#E7DDD3] bg-white p-2.5 text-[#756A6C] transition hover:border-[#CDBBB3] hover:text-[#7F1D2D]">
              <Bell size={18} />

              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#A83246]" />
            </button>

            {/* Dynamic Avatar */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F1E2E5] text-xs font-bold text-[#7F1D2D]">
              {userInitials}
            </div>

          </div>

        </header>

        {/* Page content */}
        <main className="p-5 sm:p-8">
          {children}
        </main>

      </div>

    </div>
  )
}

function StethoscopeIcon(props) {
  return <HeartPulse {...props} />
}

export default DashboardLayout
