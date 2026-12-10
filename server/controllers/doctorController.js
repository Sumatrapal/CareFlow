
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const getDoctors = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
    const search = String(req.query.search || "").trim();
    const specialization = String(req.query.specialization || "").trim();
    const filter = { role: "doctor" };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { "doctorProfile.specialization": { $regex: search, $options: "i" } },
        { "doctorProfile.qualification": { $regex: search, $options: "i" } },
      ];
    }
    if (specialization) {
      filter["doctorProfile.specialization"] = { $regex: specialization, $options: "i" };
    }

    const [doctors, total] = await Promise.all([
      User.find(filter)
        .select("-password")
        .sort({ name: 1 })
        .skip((page - 1) * limit)
        .limit(limit),
      User.countDocuments(filter),
    ]);

    res.status(200).json({
      doctors,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Doctor list error:", error);
    res.status(500).json({ message: "Unable to fetch doctors." });
  }
};

const getDoctorById = async (req, res) => {
  try {
    const doctor = await User.findOne({ _id: req.params.id, role: "doctor" }).select("-password");
    if (!doctor) return res.status(404).json({ message: "Doctor not found." });
    res.status(200).json({ doctor });
  } catch (error) {
    res.status(400).json({ message: "Invalid doctor ID." });
  }
};

const updateDoctorProfile = async (req, res) => {
  try {
    const allowed = ["phone", "doctorProfile"];
    const updates = {};
    if (typeof req.body.phone === "string") updates.phone = req.body.phone.trim();
    if (req.body.doctorProfile && typeof req.body.doctorProfile === "object") {
      updates.doctorProfile = {
        specialization: String(req.body.doctorProfile.specialization || "").trim(),
        qualification: String(req.body.doctorProfile.qualification || "").trim(),
        experienceYears: Number(req.body.doctorProfile.experienceYears ?? 0),
        licenseNumber: String(req.body.doctorProfile.licenseNumber || "").trim(),
      };
    }

    const doctor = await User.findOneAndUpdate(
      { _id: req.user.userId, role: "doctor" },
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password");

    if (!doctor) return res.status(404).json({ message: "Doctor not found." });
    res.status(200).json({ message: "Doctor profile updated.", doctor });
  } catch (error) {
    console.error("Doctor profile update error:", error);
    res.status(400).json({ message: "Unable to update doctor profile." });
  }
};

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
  getDoctors,
  getDoctorById,
  updateDoctorProfile,
};
