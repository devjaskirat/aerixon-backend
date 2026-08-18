const { getDB } = require("../config/db");

function getHospitalCollection() {
  const db = getDB(); // ✅ shared DB instance
  return db.collection("hospitals");
}

async function createHospitalIndexes() {
  const collection = getHospitalCollection();

  // Geo index for nearest hospital search
  await collection.createIndex({ location: "2dsphere" });

  // Index for operational hospitals
  await collection.createIndex({ isOperational: 1 });

  console.log("✅ Hospital indexes created");
}

module.exports = {
  getHospitalCollection,
  createHospitalIndexes
};
