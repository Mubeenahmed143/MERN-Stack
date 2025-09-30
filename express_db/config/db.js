import mongoose from "mongoose";
const db =
 // "mongodb+srv://sajidasharmeen:aptech123+@cluster0.lk4lcwm.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
 "mongodb+srv://sajidasharmeen:aptech123+@cluster0.lk4lcwm.mongodb.net/sample_mflix?retryWrites=true&w=majority&appName=Cluster0";


  /* Replace <password> with your database password */



mongoose.set("strictQuery", true, "useNewUrlParser", true);

const connectDB = async () => {
  try {
    await mongoose.connect(db);
    console.log("MongoDB is Connected...");
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};
export default connectDB