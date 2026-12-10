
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

    // MongoDB transaction ensures concurrent bookings are checked and created atomically.
    const session = await mongoose.startSession();
    let appointment;
    try {
      await session.withTransaction(async () => {
        await mongoose.connection.collection("appointment_locks").findOneAndUpdate(
          { _id: new mongoose.Types.ObjectId(doctorId) },
          { $set: { lockedAt: new Date() } },
          { upsert: true, session }
        );

        const conflictingAppointment = await Appointment.findOne({
          doctor: doctorId,
          status: { $in: ["pending", "confirmed"] },
          scheduledAt: { $lt: endTime },
          $expr: {
            $gt: [
              {
                $add: [
                  "$scheduledAt",
                  { $multiply: ["$durationMinutes", 60 * 1000] },
                ],
              },
              startTime,
            ],
          },
        }).session(session);

        if (conflictingAppointment) {
          const error = new Error("This doctor already has an appointment during that time.");
          error.statusCode = 409;
          throw error;
        }

        const created = await Appointment.create([{
          patient: patientId,
          doctor: doctorId,
          scheduledAt: startTime,
          durationMinutes,
          reason: reason.trim(),
          status: "pending",
        }], { session });
        appointment = created[0];
      });
    } catch (error) {
      if (error.statusCode === 409) {
        return res.status(409).json({ message: error.message });
      }
      throw error;
    } finally {
      await session.endSession();
    }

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


// Get appointments of the logged-in patient
const getMyAppointments = async (req, res) => {
  try {
    const patientId = req.user.userId;

    const appointments = await Appointment.find({
      patient: patientId,
    })
      .populate(
        "doctor",
        "name email phone doctorProfile.specialization doctorProfile.qualification"
      )
      .sort({ scheduledAt: 1 });

    res.status(200).json({
      message: "Patient appointments fetched successfully.",
      count: appointments.length,
      appointments,
    });

  } catch (error) {
    console.error("Patient appointments fetch error:", error);

    res.status(500).json({
      message: "Server error while fetching appointments.",
    });
  }
};

// Get appointments assigned to the logged-in doctor
const getDoctorAppointments = async (req, res) => {
  try {
    const doctorId = req.user.userId;

    const appointments = await Appointment.find({
      doctor: doctorId,
    })
      .populate(
        "patient",
        "name email phone"
      )
      .sort({ scheduledAt: 1 });

    res.status(200).json({
      message: "Doctor appointments fetched successfully.",
      count: appointments.length,
      appointments,
    });

  } catch (error) {
    console.error("Doctor appointments fetch error:", error);

    res.status(500).json({
      message: "Server error while fetching doctor appointments.",
    });
  }
};

const updateAppointmentStatus = async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const allowedStatuses = ["confirmed", "completed", "cancelled", "rejected"];

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid appointment ID." });
      }
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ message: "Invalid appointment status." });
      }

      const appointment = await Appointment.findById(id);
      if (!appointment) {
        return res.status(404).json({ message: "Appointment not found." });
      }

      const isPatient = req.user.role === "patient" && String(appointment.patient) === String(req.user.userId);
      const isDoctor = req.user.role === "doctor" && String(appointment.doctor) === String(req.user.userId);
      if (!isPatient && !isDoctor) {
        return res.status(403).json({ message: "You cannot modify this appointment." });
      }

      if (isPatient) {
        if (status !== "cancelled" || !["pending", "confirmed"].includes(appointment.status)) {
          return res.status(409).json({ message: "This appointment cannot be cancelled." });
        }
      }

      if (isDoctor) {
        const allowedForDoctor = {
          pending: ["confirmed", "rejected", "cancelled"],
          confirmed: ["completed", "cancelled"],
          completed: [],
          cancelled: [],
          rejected: [],
        };
        if (!allowedForDoctor[appointment.status].includes(status)) {
          return res.status(409).json({ message: "This status transition is not allowed." });
        }
      }

      appointment.status = status;
      await appointment.save();
      await appointment.populate([
        { path: "patient", select: "name email phone" },
        { path: "doctor", select: "name email phone doctorProfile.specialization" },
      ]);

      res.status(200).json({
        message: "Appointment status updated successfully.",
        appointment,
      });
    } catch (error) {
      console.error("Appointment status update error:", error);
      res.status(500).json({ message: "Unable to update appointment status." });
    }
};

const getAppointmentById = async (req, res) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: "Invalid appointment ID." });
      }
      const appointment = await Appointment.findById(req.params.id)
        .populate("patient", "name email phone")
        .populate("doctor", "name email phone doctorProfile.specialization qualification");
      if (!appointment) return res.status(404).json({ message: "Appointment not found." });

      const isOwner =
        String(appointment.patient._id) === String(req.user.userId) ||
        String(appointment.doctor._id) === String(req.user.userId);
      if (!isOwner && req.user.role !== "admin") {
        return res.status(403).json({ message: "You cannot view this appointment." });
      }
      res.status(200).json({ appointment });
    } catch (error) {
      res.status(500).json({ message: "Unable to fetch appointment." });
    }
};

const getAllAppointments = async (req, res) => {
    try {
      const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
      const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
      const filter = {};
      if (req.query.status) filter.status = req.query.status;
      if (req.query.doctorId && mongoose.Types.ObjectId.isValid(req.query.doctorId)) {
        filter.doctor = req.query.doctorId;
      }

      const [appointments, total] = await Promise.all([
        Appointment.find(filter)
          .populate("patient", "name email phone")
          .populate("doctor", "name email phone doctorProfile.specialization")
          .sort({ scheduledAt: -1 })
          .skip((page - 1) * limit)
          .limit(limit),
        Appointment.countDocuments(filter),
      ]);

      res.status(200).json({
        appointments,
        pagination: { page, limit, total, pages: Math.ceil(total / limit) },
      });
    } catch (error) {
      res.status(500).json({ message: "Unable to fetch appointments." });
    }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
    getDoctorAppointments,
    updateAppointmentStatus,
    getAppointmentById,
    getAllAppointments,
};
