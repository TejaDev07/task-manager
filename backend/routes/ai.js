const express = require("express");
const authMiddleware = require("../middleware/auth");

const router = express.Router();
router.use(authMiddleware);

router.post("/suggest", async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ message: "Task title is required" });

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are a productivity assistant. Given the task title: "${title}", write a concise, actionable task description in 2-3 sentences. Include what needs to be done, why it matters, and a quick tip to complete it efficiently. Just return the description, no extra text.`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || "Gemini API error");

    const suggestion = data.candidates[0].content.parts[0].text;
    res.json({ suggestion });
  } catch (err) {
    res.status(500).json({ message: "AI error", error: err.message });
  }
});

module.exports = router;