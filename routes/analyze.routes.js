import express from "express";
import textUpload from "../middlewares/textUpload.js";

const router = express.Router();

router.post("/file", textUpload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const content = req.file.buffer.toString("utf-8");

  // Normalize text
  const words = content
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "") // remove special characters
    .split(/\s+/)
    .filter(Boolean);

  const uniqueWords = [...new Set(words)];

  res.json({
    totalWords: words.length,
    uniqueWords: uniqueWords.length,
    words: uniqueWords,
  });
});

export default router;