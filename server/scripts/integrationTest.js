const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const { randomInt } = require("crypto");

dotenv.config();

const connectDB = require("../config/db");
const User = require("../models/User");

const baseUrl = process.env.TEST_API_URL || "http://localhost:5000/api";
const suffix = process.env.TEST_SUFFIX || "integration";
const password = "CareFlow-Test-2026!";

const request = async (path, options = {}) => {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const body = await response.json().catch(() => ({}));
  return { status: response.status, body };
};

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const upsertSyntheticUser = async (role, name, email, doctorProfile = {}) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const existing = await User.findOne({ email });
  if (existing) {
    existing.name = name;
    existing.password = hashedPassword;
    existing.role = role;
    if (role === "doctor") existing.doctorProfile = doctorProfile;
    await existing.save();
    return existing;
  }
  return User.create({
    name,
    email,
    password: hashedPassword,
    role,
    phone: "555-0100",
    ...(role === "doctor" ? { doctorProfile } : {}),
  });
};

const run = async () => {
  await connectDB();

  const patientEmail = `patient-${suffix}@careflow.test`;
  const doctorEmail = `doctor-${suffix}@careflow.test`;
  const adminEmail = `admin-${suffix}@careflow.test`;

  const registration = await request("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      name: "CareFlow Test Patient",
      email: patientEmail,
      password,
      phone: "555-0100",
    }),
  });
  assert(
    registration.status === 201 || registration.status === 409,
    `Patient registration failed: ${registration.body.message}`
  );
  if (registration.status === 409) {
    await upsertSyntheticUser("patient", "CareFlow Test Patient", patientEmail);
  }
  await upsertSyntheticUser("doctor", "CareFlow Test Doctor", doctorEmail, {
    specialization: "General Medicine",
    qualification: "MBBS",
    experienceYears: 5,
    licenseNumber: `TEST-${suffix}`,
  });
  await upsertSyntheticUser("admin", "CareFlow Test Admin", adminEmail);

  const patientLogin = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: patientEmail, password }),
  });
  assert(patientLogin.status === 200, "Patient login failed");

  const doctorLogin = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: doctorEmail, password }),
  });
  assert(doctorLogin.status === 200, "Doctor login failed");

  const adminLogin = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: adminEmail, password }),
  });
  assert(adminLogin.status === 200, "Admin login failed");

  const patientToken = patientLogin.body.token;
  const doctorToken = doctorLogin.body.token;
  const adminToken = adminLogin.body.token;

  const doctorAccess = await request("/appointments/doctor", { token: doctorToken });
  assert(doctorAccess.status === 200, `Doctor appointment API returned ${doctorAccess.status}`);

  const patientDoctorAccess = await request("/appointments/doctor", { token: patientToken });
  assert(patientDoctorAccess.status === 403, "Patient incorrectly accessed doctor appointments");

  const doctors = await request("/doctors?limit=100", { token: patientToken });
  assert(doctors.status === 200 && Array.isArray(doctors.body.doctors), "Doctor discovery failed");
  const doctor = doctors.body.doctors.find((item) => item.email === doctorEmail);
  assert(doctor, "Synthetic doctor was not discoverable");

  const uniqueOffsetMinutes = randomInt(0, 100000);
  const scheduledAt = new Date(Date.now() + (30 * 24 * 60 * 60 * 1000) + uniqueOffsetMinutes * 60 * 1000).toISOString();
  const booking = await request("/appointments", {
    method: "POST",
    token: patientToken,
    body: JSON.stringify({
      doctorId: doctor._id,
      scheduledAt,
      durationMinutes: 30,
      reason: "Synthetic integration test",
    }),
  });
  assert(booking.status === 201, `Appointment booking failed: ${booking.body.message}`);

  const concurrentScheduledAt = new Date(Date.now() + (31 * 24 * 60 * 60 * 1000) + uniqueOffsetMinutes * 60 * 1000).toISOString();
  const concurrentBookings = await Promise.all([
    request("/appointments", {
      method: "POST",
      token: patientToken,
      body: JSON.stringify({
        doctorId: doctor._id,
        scheduledAt: concurrentScheduledAt,
        durationMinutes: 30,
        reason: "Concurrent test A",
      }),
    }),
    request("/appointments", {
      method: "POST",
      token: patientToken,
      body: JSON.stringify({
        doctorId: doctor._id,
        scheduledAt: concurrentScheduledAt,
        durationMinutes: 30,
        reason: "Concurrent test B",
      }),
    }),
  ]);
  assert(
    concurrentBookings.filter((item) => item.status === 201).length === 1 &&
    concurrentBookings.filter((item) => item.status === 409).length === 1,
    "Concurrent overlap protection did not allow exactly one booking"
  );

  const confirm = await request(`/appointments/${booking.body.appointment._id}/status`, {
    method: "PATCH",
    token: doctorToken,
    body: JSON.stringify({ status: "confirmed" }),
  });
  assert(confirm.status === 200, "Doctor could not confirm appointment");

  const complete = await request(`/appointments/${booking.body.appointment._id}/status`, {
    method: "PATCH",
    token: doctorToken,
    body: JSON.stringify({ status: "completed" }),
  });
  assert(complete.status === 200, "Doctor could not complete appointment");

  const invalidTransition = await request(`/appointments/${booking.body.appointment._id}/status`, {
    method: "PATCH",
    token: doctorToken,
    body: JSON.stringify({ status: "confirmed" }),
  });
  assert(invalidTransition.status === 409, "Invalid status transition was accepted");

  const cancelBooking = await request("/appointments", {
    method: "POST",
    token: patientToken,
    body: JSON.stringify({
      doctorId: doctor._id,
      scheduledAt: new Date(Date.now() + (32 * 24 * 60 * 60 * 1000) + uniqueOffsetMinutes * 60 * 1000).toISOString(),
      durationMinutes: 30,
      reason: "Cancellation test",
    }),
  });
  assert(cancelBooking.status === 201, "Cancellation test booking failed");

  const cancel = await request(`/appointments/${cancelBooking.body.appointment._id}/status`, {
    method: "PATCH",
    token: patientToken,
    body: JSON.stringify({ status: "cancelled" }),
  });
  assert(cancel.status === 200, "Patient could not cancel appointment");

  const adminStats = await request("/admin/stats", { token: adminToken });
  assert(adminStats.status === 200, "Admin stats failed");

  const adminUsers = await request("/admin/users?role=doctor&limit=100", { token: adminToken });
  assert(adminUsers.status === 200, "Admin doctor list failed");

  const adminAppointments = await request("/admin/appointments?limit=100", { token: adminToken });
  assert(adminAppointments.status === 200, "Admin appointment list failed");

  console.log(JSON.stringify({
    patientRegistration: true,
    patientLogin: true,
    doctorLogin: true,
    adminLogin: true,
    doctor403: true,
    doctorDiscovery: true,
    booking: true,
    overlapProtection: true,
    confirm: true,
    complete: true,
    invalidTransitionBlocked: true,
    patientCancellation: true,
    adminStats: true,
    adminUsers: true,
    adminAppointments: true,
  }));
};

run()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
