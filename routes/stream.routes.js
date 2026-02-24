import fs from "fs";
import readline from "readline";
import express from "express";
import upload from "../middlewares/upload.js";
import { smartTokenizer } from "../services/tokenizer.js";

const router = express.Router();

router.post("/analyze-stream", upload.single("file"), async (req, res) => {
  const freqMap = {};
  let totalWords = 0;

  const stream = fs.createReadStream(req.file.path);

  const rl = readline.createInterface({
    input: stream,
    crlfDelay: Infinity,
  });

  for await (const line of rl) {
    const tokens = smartTokenizer(line);

    for (const word of tokens) {
      totalWords++;
      freqMap[word] = (freqMap[word] || 0) + 1;
    }
  }

  const topWords = Object.entries(freqMap)
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  fs.unlinkSync(req.file.path); // cleanup temp file

  res.json({
    totalWords,
    uniqueWords: Object.keys(freqMap).length,
    topWords,
    mode: "streaming",
  });
});

export default router;