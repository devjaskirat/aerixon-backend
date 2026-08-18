require("dotenv").config();
const { connectDB, getDB } = require("../config/db");
const { findNearestFreeAmbulance } = require("../services/geo.service");

async function testGeo() {
  // 1️⃣ Connect DB once
  await connectDB();

  // 2️⃣ Use shared DB instance
  const db = getDB();

  const emergency = await db.collection("emergencies").findOne();
  if (!emergency) {
    console.log("No emergency found");
    process.exit(0);
  }

  const nearestAmbulance = await findNearestFreeAmbulance(emergency.location);

  console.log("Emergency Location:", emergency.location);
  console.log("Nearest Ambulance Found:", nearestAmbulance);

  process.exit(0);
}

testGeo();
