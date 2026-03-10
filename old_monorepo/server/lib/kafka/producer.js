/**
 * Kafka producer. Use to send messages to topics.
 * Call connect() before sending, disconnect() on shutdown.
 */
import { kafka } from "../kafka.js";

let producer = null;

export async function getProducer() {
  if (!producer) {
    producer = kafka.producer();
    await producer.connect();
  }
  return producer;
}

export async function sendMessage(topic, messages) {
  const p = await getProducer();
  const payload = Array.isArray(messages) ? messages : [messages];
  const formatted = payload.map((m) =>
    typeof m === "string" ? { value: m } : { value: JSON.stringify(m.value ?? m), key: m.key }
  );
  return p.send({ topic, messages: formatted });
}

export async function disconnectProducer() {
  if (producer) {
    await producer.disconnect();
    producer = null;
  }
}
