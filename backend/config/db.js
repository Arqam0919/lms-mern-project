const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

const connectDB = async () => {
  const envUri = process.env.MONGODB_URI;
  let mongoUri = envUri;

  if (!mongoUri) {
    console.log('No MONGODB_URI set; starting in-memory MongoDB for development.');
    mongoServer = await MongoMemoryServer.create();
    mongoUri = mongoServer.getUri();
  }

  try {
    await mongoose.connect(mongoUri);
    console.log(`MongoDB connected (${envUri ? 'external' : 'in-memory'})`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    if (!envUri) {
      console.error('Failed to start in-memory MongoDB. Exiting.');
      process.exit(1);
    }

    console.warn('Falling back to in-memory MongoDB.');
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
    console.log('MongoDB connected (in-memory)');
  }
};

module.exports = connectDB;
