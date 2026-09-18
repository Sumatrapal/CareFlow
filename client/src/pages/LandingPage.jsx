import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarCheck,
  ShieldCheck,
  HeartPulse,
  Stethoscope,
  Users,
  Activity,
} from 'lucide-react'

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F7F3ED] text-[#241A1C]">

      {/* Navbar */}
      <nav className="border-b border-[#E7DDD3] bg-[#FFFDF9]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">

          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7F1D2D] text-white">
              <HeartPulse size={21} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#5F1725]">
                CareFlow
              </h1>

              <p className="text-xs text-[#756A6C]">
                Healthcare Management
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#features"
              className="text-sm font-medium text-[#756A6C] transition hover:text-[#7F1D2D]"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="text-sm font-medium text-[#756A6C] transition hover:text-[#7F1D2D]"
            >
              How it works
            </a>

            <a
              href="#about"
              className="text-sm font-medium text-[#756A6C] transition hover:text-[#7F1D2D]"
            >
              About
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-[#5F1725] transition hover:bg-[#F5ECE7] sm:block"
            >
              Log in
            </Link>

            <Link
              to="/register"
              className="rounded-lg bg-[#7F1D2D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5F1725]"
            >
              Get Started
            </Link>
          </div>

        </div>
      </nav>

      {/* Hero */}
      <main>

        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

            {/* Decorative shapes */}
            <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#EEDDE0] opacity-50 blur-3xl" />

            <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#F0E5D8] opacity-60 blur-3xl" />

            {/* Hero text */}
            <div className="relative">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E7CDD2] bg-[#F8EDEF] px-4 py-2 text-sm font-medium text-[#7F1D2D]">
                <Activity size={16} />
                Smarter healthcare management
              </div>

              <h2 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-[#241A1C] md:text-6xl">
                Healthcare,
                <br />
                <span className="text-[#7F1D2D]">
                  thoughtfully connected.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-lg leading-8 text-[#756A6C]">
                CareFlow brings patients, doctors, appointments, and
                healthcare records together in one secure and intuitive
                platform.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                <Link
                  to="/register"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#7F1D2D] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#7F1D2D]/15 transition hover:bg-[#5F1725]"
                >
                  Get started

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-xl border border-[#DCCFC7] bg-[#FFFDF9] px-6 py-3.5 font-semibold text-[#5F1725] transition hover:bg-[#F9F2EC]"
                >
                  Sign in
                </Link>

              </div>

              <div className="mt-8 flex flex-wrap gap-6 text-sm text-[#756A6C]">

                <div className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-[#7F1D2D]" />
                  Secure access
                </div>

                <div className="flex items-center gap-2">
                  <CalendarCheck size={17} className="text-[#7F1D2D]" />
                  Easy scheduling
                </div>

              </div>

            </div>

            {/* Dashboard Preview */}
            <div className="relative">

              <div className="absolute -inset-8 rounded-[2rem] bg-[#EAD9DC]/50 blur-3xl" />

              <div className="relative overflow-hidden rounded-3xl border border-[#E3D8D0] bg-[#FFFDF9] shadow-[0_25px_70px_rgba(95,23,37,0.12)]">

                {/* Preview header */}
                <div className="flex items-center justify-between border-b border-[#EEE5DE] px-6 py-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#7F1D2D] text-white">
                      <HeartPulse size={18} />
                    </div>

                    <div>
                      <div className="text-sm font-semibold text-[#241A1C]">
                        CareFlow
                      </div>

                      <div className="text-xs text-[#9A8D8D]">
                        Doctor Dashboard
                      </div>
                    </div>

                  </div>

                  <div className="h-9 w-9 rounded-full bg-[#F2E9E2]" />

                </div>

                {/* Preview body */}
                <div className="grid grid-cols-5">

                  {/* Sidebar */}
                  <div className="hidden border-r border-[#EEE5DE] bg-[#FBF7F2] p-5 sm:block">

                    <div className="rounded-lg bg-[#F1E2E5] px-3 py-2">
                      <div className="h-2 w-14 rounded bg-[#7F1D2D]/40" />
                    </div>

                    <div className="mt-7 space-y-5">

                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-[#7F1D2D]" />
                        <div className="h-2 w-16 rounded bg-[#D9CFCA]" />
                      </div>

                      <div className="h-2 w-20 rounded bg-[#E3DAD4]" />

                      <div className="h-2 w-16 rounded bg-[#E3DAD4]" />

                      <div className="h-2 w-20 rounded bg-[#E3DAD4]" />

                    </div>

                  </div>

                  {/* Dashboard content */}
                  <div className="col-span-5 p-6 sm:col-span-4">

                    <div className="mb-6">

                      <div className="text-sm font-semibold text-[#241A1C]">
                        Good morning, Doctor
                      </div>

                      <div className="mt-2 h-2 w-36 rounded bg-[#E9E0DA]" />

                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-3">

                      <div className="rounded-xl border border-[#EEE5DE] bg-[#FBF8F4] p-4">

                        <CalendarCheck
                          size={19}
                          className="text-[#7F1D2D]"
                        />

                        <div className="mt-4 text-xl font-bold text-[#241A1C]">
                          12
                        </div>

                        <div className="mt-1 text-xs text-[#9A8D8D]">
                          Appointments
                        </div>

                      </div>

                      <div className="rounded-xl border border-[#EEE5DE] bg-[#FBF8F4] p-4">

                        <Users
                          size={19}
                          className="text-[#A83246]"
                        />

                        <div className="mt-4 text-xl font-bold text-[#241A1C]">
                          48
                        </div>

                        <div className="mt-1 text-xs text-[#9A8D8D]">
                          Patients
                        </div>

                      </div>

                    </div>

                    {/* Appointment list */}
                    <div className="mt-4 rounded-xl border border-[#EEE5DE] bg-white p-5">

                      <div className="flex items-center justify-between">

                        <div className="text-sm font-semibold text-[#241A1C]">
                          Today's appointments
                        </div>

                        <span className="text-xs font-medium text-[#7F1D2D]">
                          View all
                        </span>

                      </div>

                      <div className="mt-5 space-y-4">

                        <Appointment
                          initials="AS"
                          name="Alex Smith"
                          time="09:30 AM"
                        />

                        <Appointment
                          initials="RK"
                          name="Riya Kapoor"
                          time="11:00 AM"
                        />

                        <Appointment
                          initials="JM"
                          name="James Miller"
                          time="01:30 PM"
                        />

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="border-y border-[#E7DDD3] bg-[#FFFDF9]"
        >
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

            <div className="max-w-2xl">

              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#7F1D2D]">
                Everything connected
              </p>

              <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#241A1C]">
                One platform for the entire care journey.
              </h3>

              <p className="mt-4 leading-7 text-[#756A6C]">
                Designed around the people and workflows that make
                modern healthcare work.
              </p>

            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">

              <FeatureCard
                icon={<CalendarCheck size={22} />}
                title="Smart Appointments"
                description="Manage doctor availability, schedules, bookings, cancellations, and appointment history."
              />

              <FeatureCard
                icon={<Stethoscope size={22} />}
                title="Doctor Workflow"
                description="Give doctors a focused workspace for appointments, patients, schedules, and clinical notes."
              />

              <FeatureCard
                icon={<ShieldCheck size={22} />}
                title="Secure Access"
                description="Role-based access keeps patient, doctor, and administrative workflows separated."
              />

            </div>

          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="bg-[#F7F3ED]"
        >
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

            <div className="text-center">

              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#7F1D2D]">
                How it works
              </p>

              <h3 className="mt-3 text-3xl font-bold text-[#241A1C]">
                Simple for everyone.
              </h3>

            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">

              <Step
                number="01"
                title="Choose your role"
                description="Patients, doctors, and administrators each get a workspace built around their needs."
              />

              <Step
                number="02"
                title="Manage healthcare"
                description="Appointments, schedules, patient information, and workflows stay organized in one place."
              />

              <Step
                number="03"
                title="Stay connected"
                description="Everyone works from the same reliable source of information throughout the care journey."
              />

            </div>

          </div>
        </section>

        {/* CTA */}
        <section
          id="about"
          className="bg-[#7F1D2D]"
        >
          <div className="mx-auto max-w-4xl px-6 py-20 text-center">

            <h3 className="text-3xl font-bold text-white md:text-4xl">
              Better healthcare workflows start here.
            </h3>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#F1DDE1]">
              CareFlow is designed to make healthcare administration
              simpler, more organized, and easier to navigate.
            </p>

            <Link
              to="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#FFFDF9] px-6 py-3.5 font-semibold text-[#7F1D2D] shadow-lg transition hover:bg-[#F8F1EB]"
            >
              Create your account
              <ArrowRight size={18} />
            </Link>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7DDD3] bg-[#FFFDF9]">

        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-[#756A6C] sm:flex-row sm:items-center sm:justify-between lg:px-8">

          <div className="flex items-center gap-2">

            <HeartPulse
              size={18}
              className="text-[#7F1D2D]"
            />

            <span className="font-semibold text-[#5F1725]">
              CareFlow
            </span>

          </div>

          <p>
            © 2026 CareFlow. Healthcare management platform.
          </p>

        </div>

      </footer>

    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5E7EA] text-[#7F1D2D]">
        {icon}
      </div>

      <h4 className="mt-6 text-lg font-semibold text-[#241A1C]">
        {title}
      </h4>

      <p className="mt-3 leading-7 text-[#756A6C]">
        {description}
      </p>

    </div>
  )
}

function Step({ number, title, description }) {
  return (
    <div className="rounded-2xl border border-[#E7DDD3] bg-[#FFFDF9] p-7">

      <span className="text-sm font-bold text-[#7F1D2D]">
        {number}
      </span>

      <h4 className="mt-5 text-xl font-semibold text-[#241A1C]">
        {title}
      </h4>

      <p className="mt-3 leading-7 text-[#756A6C]">
        {description}
      </p>

    </div>
  )
}

function Appointment({ initials, name, time }) {
  return (
    <div className="flex items-center gap-3">

      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1E2E5] text-xs font-semibold text-[#7F1D2D]">
        {initials}
      </div>

      <div className="flex-1">

        <div className="text-xs font-semibold text-[#241A1C]">
          {name}
        </div>

        <div className="mt-1 text-[11px] text-[#9A8D8D]">
          General consultation
        </div>

      </div>

      <div className="text-xs font-medium text-[#7F1D2D]">
        {time}
      </div>

    </div>
  )
}

export default LandingPage