FROM maven:3.9-eclipse-temurin-17-alpine AS build
WORKDIR /app

COPY pom.xml .
RUN mvn dependency:go-offline -B

COPY src ./src
RUN mvn package -DskipTests -B

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/target/kafka-client.jar .

ENV KAFKA_BROKERS=localhost:9092
ENV KAFKA_TOPICS=calm-events
ENV KAFKA_HTTP_PORT=8080

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "kafka-client.jar"]
