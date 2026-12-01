
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// Create a new doctor account (Admin only)
const createDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      specialization,
      qualification,
      experienceYears,
      licenseNumber,
    } = req.body;

    // Validate required fields
    if (
      !name ||
      !email ||
      !password ||
      !specialization ||
      !qualification ||
      !licenseNumber
    ) {
      return res.status(400).json({
        message: "Please provide all required doctor details.",
      });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Check existing account
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create doctor
    const doctor = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      phone,
      role: "doctor",

      doctorProfile: {
        specialization,
        qualification,
        experienceYears,
        licenseNumber,
      },
    });

    // Return safe doctor information
    res.status(201).json({
      message: "Doctor account created successfully.",
      doctor: {
        id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        phone: doctor.phone,
        role: doctor.role,
        doctorProfile: doctor.doctorProfile,
      },
    });

  } catch (error) {
    console.error("Doctor creation error:", error);

    res.status(500).json({
      message: "Server error while creating doctor account.",
    });
  }
};

module.exports = {
  createDoctor,
};
