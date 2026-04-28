module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  if (!process.env.OPENAI_API_KEY) return res.status(500).json({ error: "Missing OPENAI_API_KEY." });
  return res.status(200).json({
    rooms: [
      {
        name: "AI Backend Placeholder Room",
        confidence: 0.8,
        devices: [
          { type: "display", qty: 1, confidence: 0.8, notes: "Replace this placeholder with OpenAI call.", sourceText: "" }
        ]
      }
    ],
    generalNotes: "Backend route is deployed and responding. Next step is wiring OpenAI call.",
    warnings: ["This is a safe placeholder endpoint."]
  });
};
