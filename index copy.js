
import express from "express"
import { StatusCodes } from "http-status-codes"

const app=express()
app.use(express.json())

const users=[]

app.post("/user",(req,res)=>{
    users.push(req.body)
    res.status(StatusCodes.OK).json(users)
})
app.get("/user/:id",(req,res)=>{
    res.status(StatusCodes.OK).json(users.filter(v => v.id == req.params.id))
})
app.get("/user",(req,res)=>{
    res.status(StatusCodes.OK).json(users)
})
app.put("/user",(req,res)=>{
    let id=req.body.id
    for (let i=0;i<users.length;i++){
        if (users[i].id==id){
            users[i]=req.body
            break
        }
    }
    res.status(StatusCodes.OK).json(users)
})
app.delete("/user/:id",(req,res)=>{
    let id=req.params["id"]
    let index=users.findIndex(v=>v.id==id)
    users.splice(index,1)
    res.status(StatusCodes.OK).json(users)
})

app.listen(8080,()=>{
    console.log("server running at 8080!")
})