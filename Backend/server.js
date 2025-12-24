import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/generate-summary", async (req, res) => {
  try {
    const githubData = req.body;

    const prompt = `
Generate a professional 3–4 line summary using ONLY the provided GitHub data.

Rules:
- No markdown
- No emojis
- No assumptions
- Professional tone
- Mention public repository count

GitHub Data:
Name: ${githubData.name}
Location: ${githubData.location}
Bio: ${githubData.bio}
Public Repositories: ${githubData.public_repos}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
    });

    res.json({
      summary: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI service failed" });
  }
});

app.listen(3000, () => {
  console.log("Backend running at http://localhost:3000");
});
