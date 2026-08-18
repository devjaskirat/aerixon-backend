const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");
const { canTransition } = require("../utils/stateMachine");

async function allocateAmbulanceToEmergency(emergencyId) {
  const db = getDB(); // ✅ correct

  const emergencyCollection = db.collection("emergencies");
  const ambulanceCollection = db.collection("ambulances");

  // 1️⃣ Fetch emergency
  const emergency = await emergencyCollection.findOne({
    _id: new ObjectId(emergencyId),
    status: "PENDING"
  });

  if (!emergency) {
    throw new Error("Emergency not found or already assigned");
  }

  // 2️⃣ Find and update ambulance atomically
  const ambulanceResult = await ambulanceCollection.findOneAndUpdate(
    {
      status: "FREE",
      location: {
        $near: {
          $geometry: emergency.location,
          $maxDistance: 5000000
        }
      }
    },
    {
      $set: {
        status: "BUSY",
        currentEmergencyId: emergency._id,
        updatedAt: new Date()
      }
    },
    { returnDocument: "after" }
  );

  const assignedAmbulance = ambulanceResult?.value || ambulanceResult;

  if (!assignedAmbulance) {
    await emergencyCollection.updateOne(
      { _id: emergency._id },
      {
        $inc: { retryCount: 1 },
        $set: {
          lastFailureReason: "NO_FREE_AMBULANCE",
          lastTriedAt: new Date()
        }
      }
    );

    throw new Error("No free ambulance available");
  }

  // 3️⃣ Update emergency status
  await emergencyCollection.updateOne(
    { _id: emergency._id },
    {
      $set: {
        status: "ASSIGNED",
        ambulanceId: assignedAmbulance._id,
        assignedAt: new Date()
      }
    }
  );

  return {
    emergencyId: emergency._id,
    ambulanceId: assignedAmbulance._id,
    ambulance: assignedAmbulance
  };
}

module.exports = { allocateAmbulanceToEmergency };
