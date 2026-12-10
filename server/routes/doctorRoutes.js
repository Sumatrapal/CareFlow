
const express = require("express");

const {
  authenticateUser,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const {
  createDoctor,
} = require("../controllers/doctorController");

const {
  getDoctors,
  getDoctorById,
  updateDoctorProfile,
} = require("../controllers/doctorController");

const router = express.Router();

// Create doctor account (Admin only)
router.post(
  "/",
  authenticateUser,
  authorizeRoles("admin"),
  createDoctor
);

router.get("/", authenticateUser, getDoctors);
router.get("/:id", authenticateUser, getDoctorById);
router.patch(
  "/profile",
  authenticateUser,
  authorizeRoles("doctor"),
  updateDoctorProfile
);

module.exports = router;
