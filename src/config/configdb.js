import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/node_fullstack';

let connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      // these options are safe defaults for recent mongoose versions
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB is connected to: ' + MONGO_URI);
  } catch (error) {
    console.error('❌ Unable to connect to MongoDB:', error);
  }
};

export default connectDB;
