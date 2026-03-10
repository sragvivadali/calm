/**
 * Kafka consumer. Handles messages from topics.
 * Use run-consumer.js to run this as a separate process.
 */
import { kafka } from "../kafka.js";

const GROUP_ID = process.env.KAFKA_CONSUMER_GROUP || "calm-consumer-group";

export function createConsumer(topics, eachMessage) {
  const consumer = kafka.consumer({ groupId: GROUP_ID });
  return {
    consumer,
    async run() {
      await consumer.connect();
      for (const topic of topics) {
        await consumer.subscribe({ topic, fromBeginning: true });
      }
      await consumer.run({ eachMessage });
    },
    async stop() {
      await consumer.disconnect();
    },
  };
}
