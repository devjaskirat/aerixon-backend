require("dotenv").config();
const bcrypt = require("bcryptjs");
const { connectDB, getDB } = require("../config/db");

async function seedData() {
  try {
    // 1️⃣ Connect DB ONCE
    await connectDB();
    const db = getDB();

    const ambulanceCollection = db.collection("ambulances");
    const emergencyCollection = db.collection("emergencies");
    const userCollection = db.collection("users");

    // 2️⃣ Clear old data (DEV SAFE)
    await ambulanceCollection.deleteMany({});
    await emergencyCollection.deleteMany({});
    await userCollection.deleteMany({});

    // 3️⃣ Seed admin user
    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    await userCollection.insertOne({
      email: "admin@aerixon.com",
      password: hashedPassword,
      role: "ADMIN",
      createdAt: new Date(),
    });

    // 4️⃣ Seed ambulances
    await ambulanceCollection.insertMany([
      {
        driverName: "Ambulance A",
        status: "FREE",
        location: {
          type: "Point",
          coordinates: [77.5946, 12.9716], // Bangalore
        },
        createdAt: new Date(),
      },
      {
        driverName: "Ambulance B",
        status: "FREE",
        location: {
          type: "Point",
          coordinates: [77.7046, 12.9916],
        },
        createdAt: new Date(),
      },
      {
        driverName: "Ambulance C",
        status: "BUSY",
        location: {
          type: "Point",
          coordinates: [77.4946, 12.8716],
        },
        createdAt: new Date(),
      },
    ]);

    // 5️⃣ Seed emergency
    await emergencyCollection.insertOne({
      type: "ACCIDENT",
      severity: 5,
      status: "PENDING",
      location: {
        type: "Point",
        coordinates: [77.6, 12.97],
      },
      createdAt: new Date(),
    });

    console.log("✅ Seed data inserted successfully");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exit(1);
  }
}

seedData();
