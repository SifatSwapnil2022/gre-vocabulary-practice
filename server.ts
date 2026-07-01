import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();


dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
});

console.log("Current Directory:", process.cwd());
console.log("API KEY:", process.env.GEMINI_API_KEY);

const PORT = 3000;

// Lazy initialization for safe app startup
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined. Please add it to your secrets via Settings > Secrets in the AI Studio UI.");
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Check Endpoint
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      apiKeyConfigured: !!process.env.GEMINI_API_KEY
    });
  });

  // AI ENDPOINT 1: Mnemonic & Visualization Generation
  app.post("/api/ai/mnemonic", async (req, res) => {
    try {
      const { word, definition, keyConcept, interest } = req.body;
      if (!word) {
        return res.status(400).json({ error: "Word parameter is required." });
      }

      const client = getGeminiClient();
      const interestString = interest ? `the user's field of interest: "${interest}"` : "a general learning perspective";

      const prompt = `Create a highly memorable mnemonic device, a vivid visual scene, and a custom learning story for the GRE vocabulary word "${word}" (meaning: "${definition}"). Key concept: "${keyConcept}". Make it tailored for ${interestString}. Provide a creative visual prompt describing a scene that represents this word.

Return the response strictly as a JSON object with the following structure:
{
  "mnemonicDevice": "A catchy, short memory formula or play-on-words",
  "vividScene": "A descriptive, memorable mental picture representing the word",
  "interestStory": "A 2-3 sentence story relating the word to the specified interest context",
  "visualPrompt": "A highly descriptive, scenic artistic prompt of the memory scene, perfect for image generation",
  "quickTip": "A 1-sentence high-yield tip on how the word is tested in the GRE"
}`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              mnemonicDevice: { type: Type.STRING },
              vividScene: { type: Type.STRING },
              interestStory: { type: Type.STRING },
              visualPrompt: { type: Type.STRING },
              quickTip: { type: Type.STRING }
            },
            required: ["mnemonicDevice", "vividScene", "interestStory", "visualPrompt", "quickTip"]
          }
        }
      });

      const resultText = response.text || "{}";
      res.json(JSON.parse(resultText));
    } catch (error: any) {
      console.error("AI Mnemonic Error:", error);
      res.status(500).json({
        error: error.message || "Failed to generate AI content.",
        isConfigError: !process.env.GEMINI_API_KEY
      });
    }
  });

  // AI ENDPOINT 2: Contextual Sentence Generation
  app.post("/api/ai/sentence", async (req, res) => {
    try {
      const { word, definition, context } = req.body;
      if (!word) {
        return res.status(400).json({ error: "Word parameter is required." });
      }

      const client = getGeminiClient();
      const contextString = context || "Academic Essay";

      const prompt = `Write exactly 2 high-quality, authentic GRE-level sentence examples for the word "${word}" (meaning: "${definition}"). Make the sentences fit the style of the following literary/academic style context: "${contextString}". Also provide a brief, professional explanation for each sentence of why that word fits perfectly in that spot.

Return the response strictly as a JSON object with this structure:
{
  "sentences": [
    {
      "sentence": "The complete example sentence.",
      "explanation": "Why the word belongs in this context."
    },
    {
      "sentence": "A second, distinct example sentence.",
      "explanation": "Explanation for the second sentence."
    }
  ]
}`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              sentences: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    sentence: { type: Type.STRING },
                    explanation: { type: Type.STRING }
                  },
                  required: ["sentence", "explanation"]
                }
              }
            },
            required: ["sentences"]
          }
        }
      });

      const resultText = response.text || "{}";
      res.json(JSON.parse(resultText));
    } catch (error: any) {
      console.error("AI Sentence Error:", error);
      res.status(500).json({
        error: error.message || "Failed to generate sentences.",
        isConfigError: !process.env.GEMINI_API_KEY
      });
    }
  });

  // AI ENDPOINT 3: Practice Arena Sentence Feedback Chat
  app.post("/api/ai/practice", async (req, res) => {
    try {
      const { word, definition, userSentence } = req.body;
      if (!word || !userSentence) {
        return res.status(400).json({ error: "Word and userSentence are required parameters." });
      }

      const client = getGeminiClient();

      const prompt = `You are an expert GRE Verbal Tutor. The student is practicing the word "${word}" (meaning: "${definition}") and has written the following practice sentence:
"${userSentence}"

Analyze the sentence for grammatical and semantic accuracy. Provide friendly, professional, constructive criticism and a score of vocabulary sophistication from 1 to 5.

Return the response strictly as a JSON object with this structure:
{
  "isCorrect": true or false,
  "verdict": "A brief summary verdict (e.g., 'Excellent Usage!', 'Slight adjustment needed', etc.)",
  "explanation": "Detailed but readable breakdown of the grammatical correctness and contextual suitability.",
  "suggestion": "An improved or refined version of the user's sentence to sound more elegant or authentic for GRE.",
  "sophisticationScore": 4
}`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isCorrect: { type: Type.BOOLEAN },
              verdict: { type: Type.STRING },
              explanation: { type: Type.STRING },
              suggestion: { type: Type.STRING },
              sophisticationScore: { type: Type.INTEGER }
            },
            required: ["isCorrect", "verdict", "explanation", "suggestion", "sophisticationScore"]
          }
        }
      });

      const resultText = response.text || "{}";
      res.json(JSON.parse(resultText));
    } catch (error: any) {
      console.error("AI Practice Error:", error);
      res.status(500).json({
        error: error.message || "Failed to analyze sentence.",
        isConfigError: !process.env.GEMINI_API_KEY
      });
    }
  });

  // Vite integration middleware for dev, static serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
