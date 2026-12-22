import mongoose from "mongoose";

export async function connectToMongoDB() {
  const connectionString = process.env.MONGODB_URI;
  if (!connectionString) {
    throw new Error("Please provide MONGODB_URI");
  }
  try {
    await mongoose.connect(connectionString);
    console.log("You successfully connected to MongoDB!");
    return mongoose;
  } catch (err) {
    console.dir(err);
    process.exit(1)
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await mongoose.connection.close();
}
