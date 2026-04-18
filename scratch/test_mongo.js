const mongoose = require('mongoose');

const MONGODB_URI = "mongodb+srv://admin:admin%40123@cluster0.tl4ieoh.mongodb.net/?appName=Cluster0";

console.log("Attempting to connect to MongoDB...");

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
  family: 4
})
.then(() => {
  console.log("SUCCESS: Connected to MongoDB!");
  process.exit(0);
})
.catch(err => {
  console.error("FAILURE: Could not connect to MongoDB.");
  console.error("Error Code:", err.code);
  console.error("Error Message:", err.message);
  process.exit(1);
});
