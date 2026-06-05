import mongoose from 'mongoose';

export const connectDB = async () =>{
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
        throw new Error('MONGODB_URI is missing in environment variables');
    }

    try{
        await mongoose.connect(mongoUri);
        console.log(`MongoDB connected successfully (${mongoose.connection.name})`);
    }catch(err){
        console.error('MongoDB connection error:', err.message);
        throw err;
    }
}
