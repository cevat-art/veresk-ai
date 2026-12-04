
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("VERESK AI ONLINE");
});

app.post("/api/alice", (req, res) => {
  const body = req.body || {};
  const command = body.request?.command || "";

  const answer = command
    ? "Я Вереск! Ты сказал: " + command
    : "Привет! Я Вереск. Чем могу помочь?";

  res.json({
    response: {
      text: answer,
      end_session: false
    },
    session: body.session,
    version: "1.0"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("VERESK AI запущен на порту " + PORT);
});
