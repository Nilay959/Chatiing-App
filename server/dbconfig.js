const mongoose = require("mongoose");

const configDB = async () => {
  try {
    // console.log("Inside the TRY of DBconfig.js");
    // console.log(process.env.MONGO_URL);
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB not connected", error);
    process.exit(1);
  }
};

module.exports = configDB;