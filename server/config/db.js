import mongoose from 'mongoose';
import pkg from 'mongodb-memory-server';
const { MongoMemoryServer } = pkg;

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI;

    // We noticed your local mongo was crashing, so we spin up a temporary in-memory database!
    if (!uri || uri.includes('127.0.0.1')) {
      console.log("⚡ Booting an In-Memory Database since local Mongo isn't running...");
      const mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
    }

    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: In-Memory / ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
