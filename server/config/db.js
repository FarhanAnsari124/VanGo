import mongoose from "mongoose";
export const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI,{
      dbName:"VanFinder"
    });
  console.log("MongoDB connected successfully");
  } catch (error) {
    console.log(error,"MongoDb error")
  }
};
