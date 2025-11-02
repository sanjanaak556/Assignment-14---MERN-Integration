const mongoose = require('mongoose');
require('dotenv').config();

const mongoURI = process.env.MongoDBURI;

const connectDb = async () => {
  try {
    const conn = await mongoose.connect(mongoURI, {
    });
    console.log(`MongoDB connected: ${conn.connection.name}`);
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDb;

