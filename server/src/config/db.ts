import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/translify';
  try {
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ MongoDB database connected successfully to Translify DB.');
  } catch (error: any) {
    console.error('❌ MongoDB Connection Error:', error.message || error);
    console.error('⚠️ Ensure MongoDB server service is running locally on port 27017 or MONGODB_URI env is configured.');
  }
};
