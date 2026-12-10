const User = require("../models/User");
const Appointment = require("../models/Appointment");

const getAdminStats = async (req, res) => {
  try {
    const [totalUsers, doctors, patients, appointments, statusCounts] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "doctor" }),
      User.countDocuments({ role: "patient" }),
      Appointment.countDocuments(),
      Appointment.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
    ]);

    const statuses = Object.fromEntries(statusCounts.map((item) => [item._id, item.count]));

    res.status(200).json({
      totalUsers,
      doctors,
      patients,
      appointments,
      statuses,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    res.status(500).json({ message: "Unable to fetch system statistics." });
  }
};

const getUsers = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
    const role = req.query.role;
    const search = String(req.query.search || "").trim();
    const filter = {};

    if (["patient", "doctor", "admin"].includes(role)) filter.role = role;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const [users, total] = await Promise.all([
      User.find(filter).select("-password").sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      User.countDocuments(filter),
    ]);

    res.status(200).json({
      users,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Admin users error:", error);
    res.status(500).json({ message: "Unable to fetch users." });
  }
};

module.exports = { getAdminStats, getUsers };
