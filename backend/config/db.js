const mongoose = require('mongoose');

let memoryServer = null;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  try {
    if (uri) {
      console.log(`Connecting to MongoDB at ${uri.replace(/\/\/[^@]*@/, '//***@')}...`);
      const conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    }

    // Default local URI if not specified
    const defaultUri = 'mongodb://127.0.0.1:27017/blogspace';
    try {
      console.log(`Attempting connection to local MongoDB at ${defaultUri}...`);
      const conn = await mongoose.connect(defaultUri, {
        serverSelectionTimeoutMS: 2000
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    } catch (localErr) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn('Local MongoDB not reachable. Initializing embedded MongoMemoryServer for development...');
        const { MongoMemoryServer } = require('mongodb-memory-server');
        memoryServer = await MongoMemoryServer.create();
        const memUri = memoryServer.getUri();
        const conn = await mongoose.connect(memUri);
        console.log(`Embedded MongoDB Connected: ${memUri}`);
        return conn;
      }
      throw localErr;
    }
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    if (memoryServer) {
      await memoryServer.stop();
    }
  } catch (error) {
    console.error('Error disconnecting MongoDB:', error);
  }
};

module.exports = { connectDB, disconnectDB };
