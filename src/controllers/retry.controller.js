const { allocateAmbulanceToEmergency } = require("../services/allocation.service");

async function retryEmergency(req, res) {
  try {
    const { emergencyId } = req.params;

    const result = await allocateAmbulanceToEmergency(emergencyId);

    res.json({
      status: 1,
      message: "Retry successful",
      data: result
    });
  } catch (err) {
    res.status(400).json({
      status: 0,
      error: err.message
    });
  }
}

module.exports = { retryEmergency };
