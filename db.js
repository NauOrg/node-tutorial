import mongoose from "mongoose";

export const connectToDb= async ()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/users-db")
        console.log("mongoose connected!")
    }catch{
        console.error("MongoDB connection error:", err);
        process.exit(1);
    }
}