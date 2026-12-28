import dns from "node:dns";
import mongoose from "mongoose";

const connectDB = async () => {
  if (process.env.DNS_SERVERS) {
    dns.setServers(process.env.DNS_SERVERS.split(","));
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected successfully");
};

export default connectDB;
