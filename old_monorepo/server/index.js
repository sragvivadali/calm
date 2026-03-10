/**
 * Calm backend API. Run: npm start (or node index.js)
 * Requires .env with SUPABASE_URL and SUPABASE_ANON_KEY or SUPABASE_SERVICE_ROLE_KEY.
 */
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { login, signup } from "./component/authentication/auth.js";
import { sendMessage, disconnectProducer } from "./lib/kafka/producer.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env") });

const app = express();
const PORT = process.env.PORT || 8001;
const KAFKA_TOPIC = process.env.KAFKA_TOPICS || "calm-events";

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get("/auth/health", (req, res) => {
  res.json({ ok: true, service: "calm-api" });
});

/** Kafka: publish event to topic */
app.post("/events", async (req, res) => {
  try {
    const body = req.body ?? {};
    await sendMessage(KAFKA_TOPIC.split(",")[0], { value: body });
    res.status(202).json({ ok: true, message: "Event enqueued" });
  } catch (err) {
    console.error("Kafka produce error:", err);
    res.status(503).json({ error: "Message queue unavailable" });
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }
    const data = await login(email, password);
    return res.json({
      user: data.user,
      session: data.session,
      access_token: data.session?.access_token,
      refresh_token: data.session?.refresh_token,
    });
  } catch (err) {
    const status = err.status === 400 ? 400 : 401;
    return res.status(status).json({ error: err.message || "Login failed." });
  }
});

app.post("/auth/signup", async (req, res) => {
  try {
    const { email, password, fullName } = req.body ?? {};
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }
    const data = await signup(email, password, { fullName });
    return res.status(201).json({
      user: data.user,
      session: data.session,
      access_token: data.session?.access_token,
      refresh_token: data.session?.refresh_token,
    });
  } catch (err) {
    const status = err.status === 400 ? 400 : 422;
    return res.status(status).json({ error: err.message || "Sign up failed." });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Not Found", path: req.method + " " + req.path });
});

const server = app.listen(PORT, () => {
  console.log(`Calm API running at http://localhost:${PORT}`);
});

const shutdown = async () => {
  await disconnectProducer();
  server.close(() => process.exit(0));
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
