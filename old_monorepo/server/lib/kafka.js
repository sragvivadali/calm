/**
 * Kafka client configuration.
 * Uses KAFKA_BROKERS from env (default: localhost:9092).
 */
import { Kafka } from "kafkajs";

const brokers = (process.env.KAFKA_BROKERS || "localhost:9092").split(",").map((b) => b.trim());

export const kafka = new Kafka({
  clientId: process.env.KAFKA_CLIENT_ID || "calm-server",
  brokers,
});
