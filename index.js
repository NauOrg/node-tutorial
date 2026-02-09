
import express from "express"
import { StatusCodes } from "http-status-codes"
import { userModel } from "./user.model.js"
import { connectToDb } from "./db.js"

const app=express()
app.use(express.json())


app.post("/user",async (req,res)=>{
    const user=await userModel.create(req.body)
    const users=await userModel.find()
    res.status(StatusCodes.OK).json(users)
})
app.get("/user/:id",async (req,res)=>{
    const user=await userModel.find({id:req.params.id})
    res.status(StatusCodes.OK).json(user)
})
app.get("/user",async (req,res)=>{
    const users=await userModel.find()
    res.status(StatusCodes.OK).json(users)
})
app.put("/user",async (req,res)=>{
    let id=req.body.id
    await userModel.updateOne({id:req.body.id},req.body)

    const users=await userModel.find()
    res.status(StatusCodes.OK).json(users)
})
app.delete("/user/:id",async (req,res)=>{
    let id=req.params["id"]
    await userModel.deleteOne({id:id})
    const users=await userModel.find()
    res.status(StatusCodes.OK).json(users)
})

app.listen(8080,async ()=>{
    await connectToDb()
    console.log("server running at 8080!")
})