
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("VERESK AI SERVER ONLINE");
  }

  const command = req.body?.request?.command || "";

  return res.status(200).json({
    response: {
      text: command
        ? "Я Вереск! Ты сказал: " + command
        : "Привет! Я Вереск. Чем могу помочь?",
      end_session: false
    },
    version: "1.0"
  });
}
