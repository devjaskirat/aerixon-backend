const { MongoClient } = require("mongodb");

let db; 

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is not defined");
  }

  const client = new MongoClient(mongoUri);
  await client.connect();

  db = client.db(); 
  console.log("MongoDB connected");
};

const getDB = () => {
  if (!db) {
    throw new Error("Database not initialized");
  }
  return db;
};

module.exports = {
  connectDB,
  getDB,
};
