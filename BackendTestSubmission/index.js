import express from "express";
import cors from "cors";
import { logEvent } from "../LoggingMiddleware/log.js";

const app = express();
const PORT = 3001;
const ACCESS_TOKEN = "your_access_token_here";  // Replace this later

app.use(cors());
app.use(express.json());

app.post("/example", async (req, res) => {
  const data = req.body;

  try {
    if (typeof data.active !== "boolean") {
      await logEvent("backend", "error", "handler", "received string, expected bool", ACCESS_TOKEN);
      return res.status(400).json({ error: "Expected boolean" });
    }

    await logEvent("backend", "info", "handler", "Received valid request", ACCESS_TOKEN);
    res.json({ status: "Success", received: data });
  } catch (err) {
    await logEvent("backend", "fatal", "db", "Critical failure in database", ACCESS_TOKEN);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
