
const User = require("../models/User");

const updateMyProfile = async (req, res) => {
  try {
    const updates = {};
    if (typeof req.body.name === "string") updates.name = req.body.name.trim();
    if (typeof req.body.phone === "string") updates.phone = req.body.phone.trim();

    if (!updates.name) return res.status(400).json({ message: "Name is required." });

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "User not found." });
    res.status(200).json({ message: "Profile updated successfully.", user });
  } catch (error) {
    console.error("Profile update error:", error);
    res.status(400).json({ message: "Unable to update profile." });
  }
};

// Get the currently logged-in patient's profile
const getMyProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    res.status(200).json({
      message: "Profile fetched successfully.",
      user,
    });

  } catch (error) {
    console.error("Profile fetch error:", error);

    res.status(500).json({
      message: "Server error while fetching profile.",
    });
  }
};


// Get the currently logged-in doctor's profile
const getMyDoctorProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const doctor = await User.findById(userId).select("-password");

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found.",
      });
    }

    if (doctor.role !== "doctor") {
      return res.status(403).json({
        message: "Doctor access required.",
      });
    }

    res.status(200).json({
      message: "Doctor profile fetched successfully.",
      doctor,
    });

  } catch (error) {
    console.error("Doctor profile fetch error:", error);

    res.status(500).json({
      message: "Server error while fetching doctor profile.",
    });
  }
};


module.exports = {
  getMyProfile,
  getMyDoctorProfile,
  updateMyProfile,
};
