import mongoose from "mongoose";

const userSchema=mongoose.Schema({
    id: { type: Number, required: true, unique: true ,alias:"Id"},
    name: {type:String,alias:"Name"},
    email: {type:String,alias:"Email"}
})

export const userModel=mongoose.model("User",userSchema)