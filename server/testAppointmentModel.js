const mongoose = require("mongoose");
const Appointment = require("./models/Appointment");

const testAppointmentModel = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected.");

    console.log("Model name:", Appointment.modelName);
    console.log(
      "Collection name:",
      Appointment.collection.name
    );

    console.log(
      "Appointment fields:",
      Object.keys(Appointment.schema.paths)
    );

    console.log(
      "Indexes:",
      Appointment.schema.indexes()
    );

  } catch (error) {
    console.error("Model test failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

require("dotenv").config();
testAppointmentModel();