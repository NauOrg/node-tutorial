import express from "express";
import textUpload from "../middlewares/textUpload.js";
import { analyzeText } from "../services/nlp.service.js";

const router = express.Router();

router.post("/analyze", textUpload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "File missing" });
  }

  const content = req.file.buffer.toString("utf-8");
  const result = analyzeText(content);

  res.json(result);
});

export default router;