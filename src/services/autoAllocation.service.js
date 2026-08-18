const { getNextEmergencyByPriority } = require("./priority.service");
const { allocateAmbulanceToEmergency } = require("./allocation.service");

async function autoAllocateNextEmergency() {
  // 1️⃣ Get highest priority emergency
  const emergency = await getNextEmergencyByPriority();

  if (!emergency) {
    return null;
  }

  // 2️⃣ Allocate ambulance to that emergency
  const allocationResult = await allocateAmbulanceToEmergency(
    emergency._id.toString()
  );

  return allocationResult;
}

module.exports = { autoAllocateNextEmergency };
