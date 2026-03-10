package com.calm.kafka;

import java.util.Properties;

/**
 * Kafka client configuration from environment.
 */
public final class KafkaConfig {

  private KafkaConfig() {}

  public static String brokers() {
    return System.getenv().getOrDefault("KAFKA_BROKERS", "localhost:9092");
  }

  public static String topic() {
    return System.getenv().getOrDefault("KAFKA_TOPICS", "calm-events").split(",")[0].trim();
  }

  public static String consumerGroup() {
    return System.getenv().getOrDefault("KAFKA_CONSUMER_GROUP", "calm-consumer-group");
  }

  public static String clientId() {
    return System.getenv().getOrDefault("KAFKA_CLIENT_ID", "calm-kafka-java");
  }

  public static Properties producerProperties() {
    Properties props = new Properties();
    props.put("bootstrap.servers", brokers());
    props.put("client.id", clientId());
    props.put("key.serializer", "org.apache.kafka.common.serialization.StringSerializer");
    props.put("value.serializer", "org.apache.kafka.common.serialization.StringSerializer");
    props.put("acks", "1");
    return props;
  }

  public static Properties consumerProperties() {
    Properties props = new Properties();
    props.put("bootstrap.servers", brokers());
    props.put("group.id", consumerGroup());
    props.put("client.id", clientId());
    props.put("key.deserializer", "org.apache.kafka.common.serialization.StringDeserializer");
    props.put("value.deserializer", "org.apache.kafka.common.serialization.StringDeserializer");
    props.put("auto.offset.reset", "earliest");
    props.put("enable.auto.commit", "true");
    return props;
  }
}
