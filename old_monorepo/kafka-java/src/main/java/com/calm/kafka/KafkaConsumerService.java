package com.calm.kafka;

import org.apache.kafka.clients.consumer.ConsumerRecords;
import org.apache.kafka.clients.consumer.KafkaConsumer;

import java.time.Duration;
import java.util.Collections;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Kafka consumer. Polls the topic and processes messages.
 */
public class KafkaConsumerService {

  private final KafkaConsumer<String, String> consumer;
  private final String topic;
  private final AtomicBoolean running = new AtomicBoolean(true);

  public KafkaConsumerService() {
    this.consumer = new KafkaConsumer<>(KafkaConfig.consumerProperties());
    this.topic = KafkaConfig.topic();
  }

  public void run(MessageHandler handler) {
    consumer.subscribe(Collections.singletonList(topic));

    while (running.get()) {
      ConsumerRecords<String, String> records = consumer.poll(Duration.ofMillis(1000));
      records.forEach(record -> {
        try {
          handler.handle(record.topic(), record.partition(), record.key(), record.value());
        } catch (Exception e) {
          System.err.println("Error processing message: " + e.getMessage());
        }
      });
    }

    consumer.close();
  }

  public void stop() {
    running.set(false);
  }

  @FunctionalInterface
  public interface MessageHandler {
    void handle(String topic, int partition, String key, String value);
  }
}
