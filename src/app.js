const express = require("express");

const emergencyRoutes = require("./routes/emergency.routes");
const allocationRoutes = require("./routes/allocation.routes");
const priorityRoutes = require("./routes/priority.routes");
const autoAllocationRoutes = require("./routes/autoAllocation.routes");
const retryRoutes = require("./routes/retry.routes");
const authRoutes = require("./routes/auth.routes");
const auditRoutes = require("./routes/audit.routes");
const metricsRoutes = require("./routes/metrics.routes");

const app = express();

/* ------------------ GLOBAL MIDDLEWARES ------------------ */

app.use(express.json());

// 🔍 Global request logger (VERY useful)
app.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.originalUrl}`);
  next();
});

/* ------------------ ROUTES ------------------ */

app.use("/emergencies", emergencyRoutes);
app.use("/allocate", allocationRoutes);
app.use("/priority", priorityRoutes);
app.use("/auto-allocate", autoAllocationRoutes);
app.use("/retry", retryRoutes);
app.use("/auth", authRoutes);
app.use("/audit-logs", auditRoutes);
app.use("/metrics", metricsRoutes);


/* ------------------ HEALTH CHECK ------------------ */

app.get("/health", (req, res) => {
  res.json({
    service: "Aerixon",
    status: "OK"
  });
});

/* ------------------ FALLBACK & ERROR HANDLING ------------------ */

// ❌ 404 handler (unknown routes)
app.use((req, res) => {
  res.status(404).json({
    status: 0,
    error: "Route not found"
  });
});

// ❌ Central error handler (future-proof)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    status: 0,
    error: "Internal server error"
  });
});

module.exports = app;
