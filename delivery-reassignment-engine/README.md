# Delivery Reassignment Engine

Complete Java 17 Spring Boot 3.x and React 18 project for generating and approving delivery reassignment suggestions when agents go offline.

## Stack

- Backend: Java 17, Spring Boot 3.5.x, Maven, MySQL, Spring Data JPA, Lombok, Validation, Actuator, Spring Events, `@Async`, springdoc-openapi
- Frontend: React 18, Vite, Axios, React Router

## Backend Run

Create or allow the application to create the MySQL database:

```sql
CREATE DATABASE IF NOT EXISTS delivery_reassignment_engine;
```

Run with defaults:

```bash
./mvnw spring-boot:run
```

Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

Default configuration:

- API: `http://localhost:8080/api`
- Swagger: `http://localhost:8080/swagger-ui.html`
- Actuator health: `http://localhost:8080/actuator/health`
- MySQL URL: `jdbc:mysql://localhost:3306/delivery_reassignment_engine`
- MySQL username/password: `root` / `root`

Override with environment variables:

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/delivery_reassignment_engine?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="root"
$env:GEMINI_API_KEY="your-key"
$env:ROUTING_STRATEGY="RULE_BASED"
.\mvnw.cmd spring-boot:run
```

## Frontend Run

```bash
cd frontend
npm install
npm run dev
```

The Vite app runs at `http://localhost:5173` and calls `http://localhost:8080/api` by default. Override with `VITE_API_URL`.

## Seed Data

On first startup, the application inserts:

- Agents: `AGT-001`, `AGT-002`, `AGT-003`, `AGT-004`, `AGT-005`
- Orders: `ORD-001` through `ORD-008`
- `AGT-001` initially owns `ORD-001`, `ORD-002`, `ORD-008`

## API

- `GET /api/agents`
- `PATCH /api/agents/{id}/status`
- `POST /api/orders`
- `GET /api/orders`
- `POST /api/orders/{id}/suggest`
- `GET /api/suggestions`
- `PATCH /api/suggestions/{id}`
- `GET /api/admin/routing-strategy`
- `PUT /api/admin/routing-strategy`

## Reassignment Flow

1. Patch an agent to `OFFLINE`.
2. `AgentWentOfflineEvent` is published after the status update.
3. Async listener finds that agent's `ASSIGNED` orders.
4. `RoutingEngine` runs the selected strategy.
5. Rule strategy selects the available agent with the lowest active order count.
6. AI strategy asks Gemini for JSON containing `agentId`, `confidence`, and `reasoning`.
7. If AI is unavailable, invalid, or fails, rule strategy is used as fallback.
8. A `ReassignmentSuggestion` is persisted.
9. The order becomes `REASSIGNMENT_PENDING`.
10. Accepting a suggestion reassigns the order, updates active counts, and marks the order `REASSIGNED`.
11. Rejecting a suggestion only marks the suggestion `REJECTED`.

## Build

```bash
./mvnw -DskipTests compile
cd frontend
npm install
npm run build
```
