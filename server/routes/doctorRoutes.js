
const express = require("express");

const {
  authenticateUser,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const {
  createDoctor,
} = require("../controllers/doctorController");

const router = express.Router();

// Create doctor account (Admin only)
router.post(
  "/",
  authenticateUser,
  authorizeRoles("admin"),
  createDoctor
);

module.exports = router;
