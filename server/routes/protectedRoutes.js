
const express = require("express");

const {
  authenticateUser,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Check whether the user is authenticated
router.get("/profile", authenticateUser, (req, res) => {
  res.status(200).json({
    message: "You are authenticated!",
    user: req.user,
  });
});

// Patient-only route
router.get(
  "/patient",
  authenticateUser,
  authorizeRoles("patient"),
  (req, res) => {
    res.status(200).json({
      message: "Welcome to the patient protected route!",
      user: req.user,
    });
  }
);

// Doctor-only route
router.get(
  "/doctor",
  authenticateUser,
  authorizeRoles("doctor"),
  (req, res) => {
    res.status(200).json({
      message: "Welcome to the doctor protected route!",
      user: req.user,
    });
  }
);

// Admin-only route
router.get(
  "/admin",
  authenticateUser,
  authorizeRoles("admin"),
  (req, res) => {
    res.status(200).json({
      message: "Welcome to the admin protected route!",
      user: req.user,
    });
  }
);

module.exports = router;
