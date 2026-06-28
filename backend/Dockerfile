# ── Stage 1: build ────────────────────────────────────────────────────────────
# Maven + JDK 17 LTS — matches the java.version in pom.xml and the local dev machine.
FROM maven:3.9.6-eclipse-temurin-17 AS builder

WORKDIR /app

# Copy the POM first so Docker can cache dependencies on its own layer.
# This means "mvn install" only re-runs when pom.xml actually changes.
COPY pom.xml .
RUN mvn dependency:go-offline -q

# Now copy source and build — skipping tests here (CI handles that separately)
COPY src ./src
RUN mvn package -DskipTests -q

# ── Stage 2: runtime ───────────────────────────────────────────────────────────
# Only the JRE is needed to run — no Maven, no source code.
# This keeps the final image around 200 MB instead of 600 MB+.
FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

COPY --from=builder /app/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
