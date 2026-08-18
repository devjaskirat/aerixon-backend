const { getDB } = require("../config/db");

function getAmbulanceCollection() {
  const db = getDB(); // ✅ shared DB instance
  return db.collection("ambulances");
}

async function createAmbulanceIndexes() {
  const collection = getAmbulanceCollection();

  // Geo index to find nearest ambulance
  await collection.createIndex({ location: "2dsphere" });

  // Index for availability filtering
  await collection.createIndex({ status: 1 });

  console.log("✅ Ambulance indexes created");
}

module.exports = {
  getAmbulanceCollection,
  createAmbulanceIndexes
};
