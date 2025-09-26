import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const con = await mongoose.connect(
      "mongodb+srv://jitendramali9979_db_user:P5UhMW2cdzlmoLUH@dpcluster.utokkp9.mongodb.net/trading?retryWrites=true&w=majority&appName=DPCluster"
    );
    console.log(`Database connected to: ${con?.connection?.host}`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit();
  }
};

export default connectDB;
