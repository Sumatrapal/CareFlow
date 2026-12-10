const mongoose = require("mongoose");
const dns = require("dns");
const { execFileSync } = require("child_process");

const connectionCache =
  global.__careFlowMongoConnection ||
  (global.__careFlowMongoConnection = {
    connection: null,
    promise: null,
    pending: false,
    uri: null,
  });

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
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is required.");
  }

  if (
    connectionCache.connection &&
    connectionCache.connection.readyState === 1 &&
    connectionCache.uri === uri
  ) {
    return connectionCache.connection;
  }

  if (connectionCache.pending && connectionCache.uri === uri) {
    return connectionCache.promise;
  }

  if (connectionCache.pending && connectionCache.uri !== uri) {
    throw new Error("MongoDB connection configuration changed while connecting.");
  }

  connectionCache.connection = null;
  connectionCache.promise = null;
  connectionCache.uri = uri;
  connectionCache.pending = true;

  configureLocalDnsForNode();
  connectionCache.promise = mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: 10000,
      maxPoolSize: 5,
      minPoolSize: 0,
    })
    .then((instance) => {
      connectionCache.connection = instance.connection;
      console.log("MongoDB connected successfully.");
      return connectionCache.connection;
    })
    .catch((error) => {
      connectionCache.connection = null;
      connectionCache.promise = null;
      connectionCache.uri = null;
      console.error(`MongoDB connection failed: ${error.message}`);
      throw error;
    })
    .finally(() => {
      connectionCache.pending = false;
    });

  return connectionCache.promise;
};

module.exports = connectDB;