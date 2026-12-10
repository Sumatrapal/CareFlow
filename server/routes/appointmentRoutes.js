
const express = require("express");

const {
  authenticateUser,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const {
  bookAppointment,
  getMyAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  getAppointmentById,
  getAllAppointments,
} = require("../controllers/appointmentController");

const router = express.Router();

// Patient-only appointment booking
router.post(
  "/",
  authenticateUser,
  authorizeRoles("patient"),
  bookAppointment
);

// Get appointments of logged-in patient
router.get(
  "/my",
  authenticateUser,
  authorizeRoles("patient"),
  getMyAppointments
);

// Get appointments assigned to logged-in doctor
router.get(
  "/doctor",
  authenticateUser,
  authorizeRoles("doctor"),
  getDoctorAppointments
);

router.get(
  "/",
  authenticateUser,
  authorizeRoles("admin"),
  getAllAppointments
);

router.get("/:id", authenticateUser, getAppointmentById);

router.patch(
  "/:id/status",
  authenticateUser,
  authorizeRoles("patient", "doctor"),
  updateAppointmentStatus
);

module.exports = router;
