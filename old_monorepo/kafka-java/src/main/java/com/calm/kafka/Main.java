package com.calm.kafka;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.Executors;

/**
 * Runs Kafka consumer and an HTTP server for producing events.
 * Port 8080: POST /events with JSON body to produce.
 */
public class Main {

  private static final int HTTP_PORT = Integer.parseInt(
      System.getenv().getOrDefault("KAFKA_HTTP_PORT", "8080"));

  public static void main(String[] args) throws IOException {
    KafkaProducerService producer = new KafkaProducerService();
    KafkaConsumerService consumer = new KafkaConsumerService();

    // Start consumer in background thread
    Thread consumerThread = new Thread(() -> {
      consumer.run((topic, partition, key, value) -> {
        System.out.println("[" + topic + "/" + partition + "] " + value);
        // Add your business logic here
      });
    });
    consumerThread.setDaemon(false);
    consumerThread.start();

    // HTTP server for producing
    HttpServer server = HttpServer.create(new InetSocketAddress(HTTP_PORT), 0);
    server.createContext("/events", exchange -> {
      if ("POST".equals(exchange.getRequestMethod())) {
        String body = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
        producer.send(body);
        respond(exchange, 202, "{\"ok\":true,\"message\":\"Event enqueued\"}");
      } else {
        respond(exchange, 405, "{\"error\":\"Method not allowed\"}");
      }
    });
    server.createContext("/health", exchange -> respond(exchange, 200, "{\"ok\":true}"));
    server.setExecutor(Executors.newCachedThreadPool());
    server.start();

    System.out.println("Kafka Java service: consumer running, HTTP on port " + HTTP_PORT);
    System.out.println("  POST http://localhost:" + HTTP_PORT + "/events  to produce");

    Runtime.getRuntime().addShutdownHook(new Thread(() -> {
      consumer.stop();
      producer.close();
      server.stop(0);
    }));
  }

  private static void respond(HttpExchange exchange, int code, String body) throws IOException {
    byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
    exchange.getResponseHeaders().set("Content-Type", "application/json");
    exchange.sendResponseHeaders(code, bytes.length);
    exchange.getResponseBody().write(bytes);
    exchange.close();
  }
}
