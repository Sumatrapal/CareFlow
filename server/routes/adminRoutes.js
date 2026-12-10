const express = require("express");
const { authenticateUser, authorizeRoles } = require("../middleware/authMiddleware");
const { getAdminStats, getUsers } = require("../controllers/adminController");
const { getAllAppointments } = require("../controllers/appointmentController");

const router = express.Router();

router.use(authenticateUser, authorizeRoles("admin"));
router.get("/stats", getAdminStats);
router.get("/users", getUsers);
router.get("/appointments", getAllAppointments);

module.exports = router;
