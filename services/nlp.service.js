import natural from "natural"; //A JavaScript NLP library that provides tokenization, stemming, classification, and other language tools.
import nlp from "compromise"; //Techniques that help computers understand, analyze, and work with human language.
import langs from "langs"; //Converts language codes (like hin, eng) into readable language names (like Hindi, English).
import {franc} from "franc"; //Automatically detects the language of a given text.
import Sentiment from "sentiment"; //Detects the emotional tone of text — positive, negative, or neutral.
import { englishStopwords, hindiStopwords } from "../utils/stopwords.js";


const sentimentAnalyzer = new Sentiment();

function normalizeLanguage(langCode) {
  const hindiVariants = ["hin", "mag", "bho", "awa", "hne"];

  if (hindiVariants.includes(langCode)) return "Hindi";

  return "Unknown";
}

export function analyzeText(text) {
  // 1. Tokenization
  let tokens = text
      .toLowerCase()
       .match(/[\p{L}\p{M}\p{N}]+/gu) || [];

    tokens=tokens.filter(
    (word) =>
      !englishStopwords.has(word) &&
      !hindiStopwords.has(word)
  );

  // 2. Unique Words
  const uniqueWords = [...new Set(tokens)];

  // 3. Word Frequency
  const freqMap = {};
  for (const word of tokens) {
    freqMap[word] = (freqMap[word] || 0) + 1;
  }

  const topWords = Object.entries(freqMap)
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // 4. Sentiment Analysis
  const sentiment = sentimentAnalyzer.analyze(text);

  // 5. Language Detection
  const langCode = franc(text);
const language =normalizeLanguage(langCode);

  return {
    totalWords: tokens.length,
    uniqueWords: uniqueWords.length,
    topWords,
    sentiment: sentiment.score > 0 ? "positive" : sentiment.score < 0 ? "negative" : "neutral",
    language: language,
    langCode
  };
}