import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, context } = req.body;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `
You are a financial assistant.
User data:
${JSON.stringify(context, null, 2)}

User question:
${message}
`
                }
              ]
            }
          ]
        })
      }
    );

    const data = await response.json();
    res.json({
      reply: data.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response"
    });

  } catch (err) {
    res.status(500).json({ error: "Gemini API error" });
  }
});

app.listen(5000, () =>
  console.log("✅ AI Server running on http://localhost:5000")
);
