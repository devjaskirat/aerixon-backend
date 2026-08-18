const { getDB } = require("../config/db");

async function getNextEmergencyByPriority() {
  const db = getDB(); // ✅ correct shared DB
  const emergencyCollection = db.collection("emergencies");

  const now = new Date();

  const emergencies = await emergencyCollection
    .find({ status: "PENDING" })
    .toArray();

  if (emergencies.length === 0) {
    return null;
  }

  // ✅ Calculate priorityScore (SEVERITY DOMINANT)
  emergencies.forEach((e) => {
    const waitingTimeInMinutes =
      (now - new Date(e.createdAt)) / (1000 * 60);

    let basePriority;
    if (e.severity === 5) basePriority = 100000;
    else if (e.severity === 4) basePriority = 50000;
    else basePriority = 10000;

    e.priorityScore =
      basePriority +
      (e.retryCount || 0) * 100 +
      waitingTimeInMinutes;
  });

  // Sort descending by priorityScore
  emergencies.sort((a, b) => b.priorityScore - a.priorityScore);

  return emergencies[0];
}

module.exports = { getNextEmergencyByPriority };
