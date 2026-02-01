import mongoose from "mongoose";

export default function dbConnect(){
    const MONGO_URI = process.env.MONGO_URI;
    if(!MONGO_URI){
        console.error("MongoDB connection string is not defined in environment variables.");
        process.exit(1);
    }

    mongoose.connect(MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    }).then(()=>{
        console.log("Connected to MongoDB successfully.");
    }).catch((error)=>{
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    });
}