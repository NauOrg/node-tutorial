import express from "express"
import upload from "../middlewares/upload.js"

const router=express.Router();

router.post("/single",upload.single("file"),(req,res)=>{
    const { username } = req.body;
    console.log(username)
    res.json({
        message:"File uploaded successfully",
        file:req.file,
    })
})

router.post("/multiple", upload.array("files", 5), (req, res) => {
    const { username } = req.body;
    console.log(username)
  res.json({
    message: "Multiple files uploaded",
    files: req.files,
    username
  });
});

export default router