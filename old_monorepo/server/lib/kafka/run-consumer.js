#!/usr/bin/env node
/**
 * Standalone Kafka consumer process.
 * Run with: npm run kafka:consumer
 * Requires Kafka to be running (docker compose up -d).
 */
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createConsumer } from "./consumer.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../../../.env") });

const TOPICS = (process.env.KAFKA_TOPICS || "calm-events").split(",").map((t) => t.trim());

async function main() {
  const { run, stop } = createConsumer(TOPICS, async ({ topic, partition, message }) => {
    const value = message.value?.toString() || "";
    let payload;
    try {
      payload = JSON.parse(value);
    } catch {
      payload = value;
    }
    console.log(`[${topic}/${partition}]`, payload);
    // Add your business logic here (e.g., persist to DB, notify, etc.)
  });

  const shutdown = async () => {
    console.log("Shutting down consumer...");
    await stop();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);

  console.log("Consumer starting for topics:", TOPICS);
  await run();
}

main().catch((err) => {
  console.error("Consumer error:", err);
  process.exit(1);
});
