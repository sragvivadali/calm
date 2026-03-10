# Calm Kafka Client (Java)

Java Kafka producer and consumer using `kafka-clients`. Replaces the Node.js KafkaJS setup when you want Kafka logic in Java.

## Build

```bash
cd kafka-java
mvn clean package
```

## Run

Requires Kafka (e.g. `docker compose up -d` from repo root).

```bash
cd kafka-java
mvn exec:java -Dexec.mainClass="com.calm.kafka.Main"
```

Or run the fat JAR:

```bash
mvn assembly:single
java -jar target/kafka-client.jar
```

## Endpoints

| Port | Endpoint | Description |
|------|----------|-------------|
| 8080 | `POST /events` | Produce event (JSON body) |
| 8080 | `GET /health` | Health check |

## Environment

| Variable | Default |
|----------|---------|
| `KAFKA_BROKERS` | `localhost:9092` |
| `KAFKA_TOPICS` | `calm-events` |
| `KAFKA_CONSUMER_GROUP` | `calm-consumer-group` |
| `KAFKA_CLIENT_ID` | `calm-kafka-java` |
| `KAFKA_HTTP_PORT` | `8080` |

## Produce a test event

```bash
curl -X POST http://localhost:8080/events -H "Content-Type: application/json" -d '{"type":"journal.created","userId":"123"}'
```

## Code layout

| Path | Purpose |
|------|---------|
| `pom.xml` | Maven config, kafka-clients dependency |
| `KafkaConfig.java` | Broker, topic, consumer group from env |
| `KafkaProducerService.java` | Producer |
| `KafkaConsumerService.java` | Consumer with pluggable handler |
| `Main.java` | Runs consumer + HTTP server for producing |
