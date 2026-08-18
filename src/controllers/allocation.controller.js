const { allocateAmbulanceToEmergency } = require("../services/allocation.service");
const { logAudit } = require("../services/audit.service");

async function allocateEmergency(req, res) {
  try {
    const { emergencyId } = req.params;

    const result = await allocateAmbulanceToEmergency(emergencyId);

    
    await logAudit({
      actorId: req.user.userId,
      actorRole: req.user.role,
      action: "ALLOCATE_AMBULANCE",
      entityType: "EMERGENCY",
      entityId: result.emergencyId,
      metadata: {
        ambulanceId: result.ambulanceId
      }
    });

    res.json({
      status: 1,
      message: "Ambulance allocated successfully",
      data: result
    });

  } catch (err) {

 
    await logAudit({
      actorId: req.user?.userId,
      actorRole: req.user?.role,
      action: "ALLOCATE_FAILED",
      entityType: "EMERGENCY",
      entityId: req.params.emergencyId,
      metadata: {
        reason: err.message
      }
    });

    res.status(400).json({
      status: 0,
      error: err.message
    });
  }
}

module.exports = { allocateEmergency };
