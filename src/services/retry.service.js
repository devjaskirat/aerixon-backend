const { getDB } = require("../config/db");
const { allocateAmbulanceToEmergency } = require("./allocation.service");
const { MAX_RETRIES, getNextRetryDelay } = require("../utils/retryPolicy");

async function retryPendingEmergencies() {
  const db = getDB(); // ✅ shared DB instance
  const emergencyCollection = db.collection("emergencies");

  const now = new Date();

  const pending = await emergencyCollection.find({
    status: "PENDING",
    retryCount: { $lt: MAX_RETRIES },
    nextRetryAt: { $lte: now }
  }).toArray();

  for (const emergency of pending) {
    try {
      await allocateAmbulanceToEmergency(emergency._id.toString());
      console.log("✅ Auto-retry success:", emergency._id);
    } catch (err) {
      const delayMinutes = getNextRetryDelay(emergency.retryCount);

      // ❌ Exhausted retries → mark FAILED
      if (!delayMinutes) {
        await emergencyCollection.updateOne(
          { _id: emergency._id },
          {
            $set: {
              status: "FAILED",
              failedAt: new Date(),
              lastFailureReason: err.message
            }
          }
        );

        console.log("❌ Emergency permanently failed:", emergency._id);
        continue;
      }

      // ⏱ Schedule next retry
      const nextRetryAt = new Date(
        Date.now() + delayMinutes * 60 * 1000
      );

      await emergencyCollection.updateOne(
        { _id: emergency._id },
        {
          $inc: { retryCount: 1 },
          $set: {
            lastFailureReason: err.message,
            lastTriedAt: now,
            nextRetryAt
          }
        }
      );

      console.log(
        `⏳ Retry scheduled for ${emergency._id} in ${delayMinutes} min`
      );
    }
  }
}

module.exports = { retryPendingEmergencies };
