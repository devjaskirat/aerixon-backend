const { getDB } = require("../config/db");

async function getSystemMetrics() {
  const db = getDB(); // ✅ shared DB instance

  const emergencyCollection = db.collection("emergencies");
  const ambulanceCollection = db.collection("ambulances");

  const [
    totalEmergencies,
    pendingEmergencies,
    assignedEmergencies,
    failedEmergencies,
    freeAmbulances,
    busyAmbulances
  ] = await Promise.all([
    emergencyCollection.countDocuments(),
    emergencyCollection.countDocuments({ status: "PENDING" }),
    emergencyCollection.countDocuments({ status: "ASSIGNED" }),
    emergencyCollection.countDocuments({ status: "FAILED" }),
    ambulanceCollection.countDocuments({ status: "FREE" }),
    ambulanceCollection.countDocuments({ status: "BUSY" })
  ]);

  return {
    emergencies: {
      total: totalEmergencies,
      pending: pendingEmergencies,
      assigned: assignedEmergencies,
      failed: failedEmergencies
    },
    ambulances: {
      free: freeAmbulances,
      busy: busyAmbulances
    },
    timestamp: new Date()
  };
}

module.exports = { getSystemMetrics };
