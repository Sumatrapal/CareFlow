
const mongoose = require("mongoose");
const Appointment = require("../models/Appointment");
const User = require("../models/User");

// Book a new appointment
const bookAppointment = async (req, res) => {
  try {
    const patientId = req.user.userId;

    const {
      doctorId,
      scheduledAt,
      durationMinutes = 30,
      reason,
    } = req.body;

    // Validate required fields
    if (!doctorId || !scheduledAt || !reason?.trim()) {
      return res.status(400).json({
        message: "Doctor, appointment date and reason are required.",
      });
    }

    // Validate MongoDB doctor ID
    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
      return res.status(400).json({
        message: "Invalid doctor ID.",
      });
    }

    // Validate duration
    if (
      !Number.isInteger(durationMinutes) ||
      durationMinutes < 15 ||
      durationMinutes > 120
    ) {
      return res.status(400).json({
        message: "Duration must be between 15 and 120 minutes.",
      });
    }

    // Validate appointment date
    const startTime = new Date(scheduledAt);

    if (
      Number.isNaN(startTime.getTime()) ||
      startTime <= new Date()
    ) {
      return res.status(400).json({
        message: "Please select a valid future appointment time.",
      });
    }

    const endTime = new Date(
      startTime.getTime() + durationMinutes * 60 * 1000
    );

    // Verify doctor exists
    const doctor = await User.findOne({
      _id: doctorId,
      role: "doctor",
    });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found.",
      });
    }

    // Prevent overlapping appointments
    const conflictingAppointment = await Appointment.findOne({
      doctor: doctorId,
      status: { $in: ["pending", "confirmed"] },
      scheduledAt: { $lt: endTime },
      $expr: {
        $gt: [
          {
            $add: [
              "$scheduledAt",
              {
                $multiply: [
                  "$durationMinutes",
                  60 * 1000,
                ],
              },
            ],
          },
          startTime,
        ],
      },
    });

    if (conflictingAppointment) {
      return res.status(409).json({
        message: "This doctor already has an appointment during that time.",
      });
    }

    // Create appointment
    const appointment = await Appointment.create({
      patient: patientId,
      doctor: doctorId,
      scheduledAt: startTime,
      durationMinutes,
      reason: reason.trim(),
      status: "pending",
    });

    res.status(201).json({
      message: "Appointment booked successfully.",
      appointment,
    });

  } catch (error) {
    console.error("Appointment booking error:", error);

    res.status(500).json({
      message: "Server error while booking appointment.",
    });
  }
};

module.exports = {
  bookAppointment,
};
