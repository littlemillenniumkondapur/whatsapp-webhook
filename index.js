import express from "express";

const app = express();
app.use(express.json());

// 🔐 VERIFY TOKEN (must match Meta exactly)
const VERIFY_TOKEN = "greenconnexion_verify";

// ✅ Webhook verification (Meta checks this)
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("✅ Webhook verified");
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// 📩 Incoming WhatsApp messages
app.post("/webhook", (req, res) => {
  console.log("📩 Incoming message:");
  console.log(JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

// 🚀 Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Webhook running on port ${PORT}`);
});