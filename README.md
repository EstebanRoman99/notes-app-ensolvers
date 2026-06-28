# Notes App

A full-stack notes application built with **Spring Boot** (backend) and **React + Vite** (frontend), backed by **PostgreSQL** and containerized with **Docker**.

## Features

- ✅ Create, edit, and delete notes
- ✅ Archive and unarchive notes
- ✅ View active and archived note lists separately
- ✅ Add and remove category tags on notes *(Phase 2)*
- ✅ Filter notes by tag *(Phase 2)*

---

## Default Credentials

| Field    | Value     |
|----------|-----------|
| Username | `admin`   |
| Password | `admin123`|

---

## Quick Start

> **Requirement:** Docker Desktop must be installed and running.

```bash
git clone <repository-url>
cd notes-app
chmod +x start.sh
./start.sh
```

The script builds and starts all three containers (database, backend, frontend) automatically.

| Service  | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:5173        |
| Backend  | http://localhost:8080/api    |
| Database | localhost:5432               |

To stop: `docker compose down`  
To view logs: `docker compose logs -f`

---

## Tech Stack & Versions

### Backend
| Tool            | Version  |
|-----------------|----------|
| Java            | 17 LTS (Eclipse Temurin) |
| Spring Boot     | 3.2.5    |
| Spring Data JPA | 3.2.5    |
| Hibernate       | 6.4.x    |
| PostgreSQL JDBC | 42.7.x   |
| Lombok          | 1.18.x   |
| Maven           | 3.9.6    |

### Frontend
| Tool       | Version |
|------------|---------|
| Node.js    | 20 LTS  |
| React      | 18.x    |
| Vite       | 5.x     |
| Axios      | 1.x     |
| TailwindCSS| 3.x     |

### Infrastructure
| Tool            | Version |
|-----------------|---------|
| Docker          | 25+     |
| Docker Compose  | v2      |
| PostgreSQL      | 16      |
| Nginx           | Alpine  |

---

## Architecture

```
┌─────────────────┐     HTTP/REST      ┌─────────────────────┐     JPA/SQL     ┌──────────────┐
│  React + Vite   │ ─────────────────▶ │   Spring Boot API   │ ──────────────▶ │  PostgreSQL  │
│  (Nginx :5173)  │                    │   (:8080/api)       │                 │  (:5432)     │
└─────────────────┘                    └─────────────────────┘                 └──────────────┘
```

### Backend Layers

```
Controller  →  receives HTTP, validates input, delegates to service
Service     →  business logic, transactions, orchestrates repos
Repository  →  data access via Spring Data JPA (no raw SQL)
Model       →  JPA entities that map to DB tables
DTO         →  what goes in and out of the API (never expose entities directly)
```

---

## API Endpoints

### Notes

| Method | Endpoint                    | Description                  |
|--------|-----------------------------|------------------------------|
| GET    | `/api/notes`                | List active notes            |
| GET    | `/api/notes?archived=true`  | List archived notes          |
| GET    | `/api/notes?tag=work`       | Filter notes by tag          |
| GET    | `/api/notes/:id`            | Get a single note            |
| POST   | `/api/notes`                | Create a note                |
| PUT    | `/api/notes/:id`            | Update a note                |
| PATCH  | `/api/notes/:id/archive`    | Toggle archive status        |
| DELETE | `/api/notes/:id`            | Delete a note                |

### Tags

| Method | Endpoint    | Description       |
|--------|-------------|-------------------|
| GET    | `/api/tags` | List all tags     |

---

## Database

PostgreSQL runs in Docker. To connect with DBeaver:

- **Host:** localhost  
- **Port:** 5432  
- **Database:** notesdb  
- **Username:** notesuser  
- **Password:** notespass  

The schema is created automatically on first boot via `spring.jpa.hibernate.ddl-auto=update`.

---

## Development (without Docker)

### Backend
```bash
cd backend
# Make sure PostgreSQL is running locally with the credentials above
mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## Project Structure

```
notes-app/
├── docker-compose.yml          # Orchestrates all three services
├── start.sh                    # One-command startup script
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/java/com/notesapp/
│       ├── controller/         # HTTP layer
│       ├── service/            # Business logic
│       ├── repository/         # Data access (JPA)
│       ├── model/              # JPA entities
│       ├── dto/                # Request/response objects
│       ├── exception/          # Custom exceptions + global handler
│       └── config/             # CORS configuration
└── frontend/
    ├── Dockerfile
    ├── nginx.conf
    └── src/
        ├── components/         # Reusable UI components
        ├── pages/              # Route-level views
        ├── services/           # Axios API calls
        ├── hooks/              # Custom React hooks
        └── utils/              # Helper functions
```
