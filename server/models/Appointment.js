
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    scheduledAt: {
      type: Date,
      required: true,
    },

    durationMinutes: {
      type: Number,
      default: 30,
      min: 15,
      max: 120,
    },

    reason: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "completed",
        "cancelled",
        "rejected",
      ],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

// Helps retrieve appointments by doctor and date
appointmentSchema.index({
  doctor: 1,
  scheduledAt: 1,
});

// Helps retrieve appointments by patient and date
appointmentSchema.index({
  patient: 1,
  scheduledAt: 1,
});

appointmentSchema.index(
  { doctor: 1, scheduledAt: 1, status: 1 },
  { name: "doctor_schedule_status" }
);

module.exports = mongoose.model(
  "Appointment",
  appointmentSchema
);
