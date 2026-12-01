
const express = require("express");

const {
  authenticateUser,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const {
  bookAppointment,
} = require("../controllers/appointmentController");

const router = express.Router();

// Patient-only appointment booking
router.post(
  "/",
  authenticateUser,
  authorizeRoles("patient"),
  bookAppointment
);

module.exports = router;
