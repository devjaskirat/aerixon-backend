const { autoAllocateNextEmergency } = require("../services/autoAllocation.service");

async function autoAllocate(req, res) {
  try {
    const result = await autoAllocateNextEmergency();

    if (!result) {
      return res.json({
        status: 1,
        message: "No pending emergencies"
      });
    }

    res.json({
      status: 1,
      message: "Auto allocation successful",
      data: result
    });
  } catch (err) {
    res.status(400).json({
      status: 0,
      error: err.message
    });
  }
}

module.exports = { autoAllocate };
