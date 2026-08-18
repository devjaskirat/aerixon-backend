const { validateEmergency } = require("../validators/emergency.validator");
const { getEmergencyCollection } = require("../models/emergency.model");

async function createEmergency(req, res) {
  const error = validateEmergency(req.body);
  if (error) {
    return res.status(400).json({ status: 0, error });
  }

  const emergency = {
    type: req.body.type,
    severity: req.body.severity,
    status: "PENDING",
    location: req.body.location,

    // 🔁 STEP 14 — Retry metadata
    retryCount: 0,
    nextRetryAt: new Date(),      // eligible for immediate retry
    lastFailureReason: null,
    lastTriedAt: null,

    createdAt: new Date()
  };

  const collection = await getEmergencyCollection();
  const result = await collection.insertOne(emergency);

  res.status(201).json({
    status: 1,
    message: "Emergency registered",
    emergencyId: result.insertedId
  });
}

module.exports = { createEmergency };
