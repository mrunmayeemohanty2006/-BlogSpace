require('dotenv').config();
const mongoose = require('mongoose');

const testAtlasConnection = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('ERROR: MONGODB_URI is not set in environment variables or .env file.');
    process.exit(1);
  }

  const maskedUri = uri.replace(/\/\/[^@]*@/, '//***@');
  console.log(`Testing connection to MongoDB Atlas: ${maskedUri}`);

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000
    });
    console.log('--------------------------------------------------');
    console.log('STATUS: SUCCESS! Connected to MongoDB Atlas.');
    console.log(`Cluster Host: ${conn.connection.host}`);
    console.log(`Database Name: ${conn.connection.name}`);
    console.log(`Connection State: ${conn.connection.readyState === 1 ? 'Ready (1)' : conn.connection.readyState}`);
    console.log('--------------------------------------------------');
    await mongoose.disconnect();
    console.log('Connection closed cleanly.');
    process.exit(0);
  } catch (err) {
    console.error('--------------------------------------------------');
    console.error('STATUS: FAILED to connect to MongoDB Atlas.');
    console.error(`Reason: ${err.message}`);
    console.error('--------------------------------------------------');
    if (err.message.includes('bad auth') || err.message.includes('Authentication failed')) {
      console.error('Troubleshooting: Verify your MongoDB Atlas username and password in MONGODB_URI.');
    } else if (err.message.includes('querySrv') || err.message.includes('selection timed out')) {
      console.error('Troubleshooting: Check MongoDB Atlas Network Access. Ensure your IP address is whitelisted (e.g., 0.0.0.0/0 for cloud access).');
    }
    process.exit(1);
  }
};

testAtlasConnection();
