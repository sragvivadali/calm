package com.calm.kafka;

import org.apache.kafka.clients.producer.KafkaProducer;
import org.apache.kafka.clients.producer.ProducerRecord;
import org.apache.kafka.clients.producer.RecordMetadata;

import java.util.concurrent.Future;

/**
 * Kafka producer. Sends messages to the configured topic.
 */
public class KafkaProducerService {

  private final KafkaProducer<String, String> producer;
  private final String topic;

  public KafkaProducerService() {
    this.producer = new KafkaProducer<>(KafkaConfig.producerProperties());
    this.topic = KafkaConfig.topic();
  }

  public Future<RecordMetadata> send(String value) {
    return send(null, value);
  }

  public Future<RecordMetadata> send(String key, String value) {
    ProducerRecord<String, String> record = new ProducerRecord<>(topic, key, value);
    return producer.send(record);
  }

  public void close() {
    producer.close();
  }
}
