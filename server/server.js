const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const adminRoutes = require("./routes/adminRoutes");

dotenv.config();

const requiredEnvironmentVariables = ["MONGODB_URI", "JWT_SECRET"];
const missingEnvironmentVariables = requiredEnvironmentVariables.filter(
  (name) => !process.env[name]
);
if (missingEnvironmentVariables.length > 0) {
  console.error(
    `Missing required environment variables: ${missingEnvironmentVariables.join(", ")}`
  );
  process.exit(1);
}

const app = express();

let databaseReady = Promise.resolve();

if (require.main !== module) {
  databaseReady = connectDB();
  app.use(async (req, res, next) => {
    try {
      await databaseReady;
      next();
    } catch (error) {
      res.status(503).json({ message: "Database unavailable." });
    }
  });
}

// Middleware
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173,http://127.0.0.1:5173,https://client-seven-eta-it3jwbp7bh.vercel.app")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed by CORS"));
  },
  credentials: true,
}));
app.use(express.json({ limit: "1mb" }));

app.get("/health", async (req, res) => {
  try {
    await databaseReady;
  } catch (error) {
    return res.status(503).json({ status: "unready" });
  }

  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ status: "unready" });
  }

  return res.status(200).json({ status: "ready" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/protected", protectedRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/admin", adminRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "CareFlow API is running 🚀",
  });
});

app.use((error, req, res, next) => {
  if (error.message === "Origin not allowed by CORS") {
    return res.status(403).json({ message: "Origin is not allowed." });
  }
  if (error instanceof SyntaxError) {
    return res.status(400).json({ message: "Invalid JSON payload." });
  }
  console.error("Unhandled API error:", error);
  return res.status(500).json({ message: "Internal server error." });
});

app.use((req, res) => {
  res.status(404).json({ message: "API route not found." });
});

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  databaseReady = connectDB();
  databaseReady
    .then(() => {
      app.listen(PORT, "0.0.0.0", () => {
        console.log(`CareFlow server running on port ${PORT}`);
      });
    })
    .catch(() => {
      process.exit(1);
    });
}

module.exports = app;