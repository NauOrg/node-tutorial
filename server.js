import express from "express"
import cors from "cors"
import uploadRoutes from "./routes/upload.routes.js"
import analyzeRoutes from "./routes/analyze.routes.js";
import nlpRoutes from "./routes/nlp.routes.js";
import streamRoutes from "./routes/stream.routes.js";

const app=express()

app.use(cors())
app.use(express.json())

app.get("/",(req,res)=>{
    res.send("File upload server running 🚀")
})
app.use("/api/upload",uploadRoutes) // file upload
app.use("/api/analyze", analyzeRoutes); // text analysis
app.use("/api/nlp", nlpRoutes); // NLP processing
app.use("/api/stream", streamRoutes);    // streaming analysis

app.listen(8080,()=>{
    console.log("Server running on http://loacalhost:80808")
})
