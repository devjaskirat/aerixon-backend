const { getDB } = require("../config/db");

async function findNearestFreeAmbulance(emergencyLocation) {
  const db = getDB(); // ✅ shared DB instance

  const ambulanceCollection = db.collection("ambulances");

  const ambulance = await ambulanceCollection.findOne({
    status: "FREE",
    location: {
      $near: {
        $geometry: emergencyLocation
      }
    }
  });

  return ambulance;
}

module.exports = { findNearestFreeAmbulance };
