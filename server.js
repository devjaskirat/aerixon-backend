require("dotenv").config();
const express = require("express");

const { connectDB } = require("./src/config/db");
const { createEmergencyIndexes } = require("./src/models/emergency.model");
const { createAmbulanceIndexes } = require("./src/models/ambulance.model");
const { createHospitalIndexes } = require("./src/models/hospital.model");

const emergencyRoutes = require("./src/routes/emergency.routes");
const allocationRoutes = require("./src/routes/allocation.routes");
const priorityRoutes = require("./src/routes/priority.routes");
const autoAllocationRoutes = require("./src/routes/autoAllocation.routes");
const retryRoutes = require("./src/routes/retry.routes");
const authRoutes = require("./src/routes/auth.routes");
const auditRoutes = require("./src/routes/audit.routes");
const metricsRoutes = require("./src/routes/metrics.routes");

const app = express();
app.use(express.json());

// health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Aerixon backend running"
  });
});

// routes
app.use("/emergencies", emergencyRoutes);
app.use("/allocate", allocationRoutes);
app.use("/priority", priorityRoutes);
app.use("/auto-allocate", autoAllocationRoutes);
app.use("/retry", retryRoutes);
app.use("/auth", authRoutes);
app.use("/audit-logs", auditRoutes);
app.use("/metrics", metricsRoutes);

const startServer = async () => {
  try {
    // 1️⃣ Connect DB once
    await connectDB();

    // 2️⃣ Create required indexes
    await createEmergencyIndexes();
    await createAmbulanceIndexes();
    await createHospitalIndexes(); // safe even if collection empty

    // 3️⃣ Start server
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Startup failure:", err.message);
    process.exit(1);
  }
};

startServer();
