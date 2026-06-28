#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# start.sh — boots the entire Notes App with a single command
# Usage: ./start.sh
# ─────────────────────────────────────────────────────────────────────────────

set -e  # exit immediately if any command fails

echo ""
echo "Notes App — startingup"
echo ""

# Make sure Docker is running before we do anything
if ! docker info > /dev/null 2>&1; then
  echo "Docker is not running. Please start Docker Desktop and try again."
  exit 1
fi

# Make sure docker compose (v2) is available
if ! docker compose version > /dev/null 2>&1; then
  echo "Docker Compose not found. Install Docker Desktop (it includes compose)."
  exit 1
fi

# Build images fresh and start all services in detached mode
# --build ensures we rebuild if source code changed
# -d runs containers in the background so this terminal is free
echo "📦  Building and starting containers (this may take a minute on first run)..."
docker compose up --build -d

# Wait a moment for services to initialize
echo "Waiting for backend to be ready..."
for i in $(seq 1 12); do
  if curl -s http://localhost:8080/api/notes > /dev/null 2>&1; then
    break
  fi
  sleep 5
done

# Show container status so you can see if anything failed
echo ""
docker compose ps
echo ""

echo "Notes App is running!"
echo ""
echo "   Frontend  →  http://localhost:5173"
echo "   Backend   →  http://localhost:8080/api"
echo "   Database  →  localhost:5432  (user: notesuser / pass: notespass)"
echo ""
echo "   To stop the app:  docker compose down"
echo "   To view logs:     docker compose logs -f"
echo ""
