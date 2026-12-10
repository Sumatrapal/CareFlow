const mongoose = require("mongoose");
const dns = require("dns");
const { execFileSync } = require("child_process");

const configureLocalDnsForNode = () => {
  if (process.platform !== "win32") return;

  try {
    const servers = execFileSync(
      "powershell.exe",
      [
        "-NoProfile",
        "-Command",
        "(Get-DnsClientServerAddress -AddressFamily IPv4 | ForEach-Object { $_.ServerAddresses }) | Where-Object { $_ } | Select-Object -Unique",
      ],
      { encoding: "utf8", timeout: 5000 }
    )
      .split(/\r?\n/)
      .map((server) => server.trim())
      .filter((server) => /^\d{1,3}(?:\.\d{1,3}){3}$/.test(server));

    if (servers.length > 0) dns.setServers(servers);
  } catch (error) {
    console.warn("Could not configure Windows DNS servers for Node.");
  }
};

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required.");
  }
  try {
    configureLocalDnsForNode();
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("MongoDB connected successfully.");
    return conn;
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;