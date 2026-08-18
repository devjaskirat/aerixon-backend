const { getNextEmergencyByPriority } = require("../services/priority.service");

async function getNextEmergency(req, res) {
  try {
    const emergency = await getNextEmergencyByPriority();

    if (!emergency) {
      return res.json({
        status: 1,
        message: "No pending emergencies"
      });
    }

    res.json({
      status: 1,
      data: emergency
    });
  } catch (err) {
    res.status(500).json({
      status: 0,
      error: err.message
    });
  }
}

module.exports = { getNextEmergency };
