require('dotenv').config()
const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected To MongoDb")
  } catch (error) {
    console.log("Connection unsuccessful", error);
    process.exit(1);
  }
};

module.exports = connectDb