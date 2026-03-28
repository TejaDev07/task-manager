require("dotenv").config();

const testGroq = async () => {
  console.log("API Key:", process.env.GROQ_API_KEY ? "Found ✅" : "Missing ❌");
  console.log("Key value:", process.env.GROQ_API_KEY);

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: "Say hello in one sentence." }],
      max_tokens: 100,
    }),
  });

  const data = await response.json();
  console.log("Full Response:", JSON.stringify(data, null, 2));
};

testGroq().catch(console.error);