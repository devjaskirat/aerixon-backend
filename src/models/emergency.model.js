const { getDB } = require("../config/db");

const getEmergencyCollection = () => {
  const db = getDB();
  return db.collection("emergencies");
};

const createEmergencyIndexes = async () => {
  const collection = getEmergencyCollection();
  await collection.createIndex({ location: "2dsphere" });
};

module.exports = {
  getEmergencyCollection,
  createEmergencyIndexes,
};
