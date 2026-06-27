# Delivery Reassignment Engine

## Overview

The **Delivery Reassignment Engine** is an event-driven logistics application built as a full-stack assessment. It demonstrates how stranded delivery orders can be automatically detected and intelligently reassigned when a delivery agent becomes unavailable.

Instead of manually monitoring delivery agents, the system reacts to an **Agent OFFLINE** event, generates reassignment recommendations using either a **Rule-Based Routing Strategy** or an **AI Routing Strategy**, and places those recommendations into an operations review queue where an operator can approve or reject them.

The project follows enterprise software engineering principles including **Clean Architecture**, **SOLID Principles**, **Strategy Pattern**, **Event-Driven Architecture**, and **Asynchronous Processing**.

---

# Technology Stack

## Backend

* Java 17
* Spring Boot 3
* Spring Data JPA
* MySQL
* Maven
* Spring Validation
* Spring Events
* Async Processing
* Spring Actuator

## Frontend

* React 18
* Vite
* Tailwind CSS
* Axios
* React Router
* Lucide React Icons
* React CountUp
* React Hot Toast
* SweetAlert2

---

# Project Structure

```
Zycus-Assessment
│
├── backend
│   ├── src
│   ├── pom.xml
│   └── ...
│
├── frontend
│   ├── src
│   ├── package.json
│   └── ...
│
├── README.md
├── ADR.md
└── .gitignore
```

---

# Business Problem

In logistics platforms, delivery agents may unexpectedly become unavailable due to:

* Network issues
* Device failures
* Vehicle breakdown
* Shift completion
* Manual logout

If an agent becomes unavailable while handling orders, those orders become stranded.

This project automatically detects those stranded orders and recommends the best replacement delivery agent.

---

# System Workflow

```
Agent Status Changed

↓

Agent becomes OFFLINE

↓

Spring Event Published

↓

Async Event Listener Triggered

↓

Find Orders Assigned To Offline Agent

↓

Routing Engine Executes

↓

Selected Strategy Runs

Rule-Based
OR
AI-Based

↓

Suggestion Created

↓

Order Status

REASSIGNMENT_PENDING

↓

Operations Dashboard Displays Suggestion

↓

Operator Reviews Recommendation

↓

Accept

↓

Order Reassigned

↓

Agent Load Updated
```

---

# Features

## Agent Management

* View all delivery agents
* View current workload
* View availability status
* Mark an agent OFFLINE
* Automatic polling every 5 seconds

---

## Order Management

* View all delivery orders
* Track order status
* View assigned delivery agent
* Auto update after reassignment

---

## AI / Rule Routing

Supports runtime strategy switching.

Strategies include:

* Rule Based Routing
* AI Routing

Strategy can be changed without restarting the application.

---

## Routing Engine

Routing logic is isolated inside a dedicated Routing Engine.

Responsibilities:

* Filter available agents
* Execute routing strategy
* Return ranked recommendations
* Validate AI responses
* Apply fallback if AI fails

---

## Event Driven Replanning

When an agent becomes OFFLINE:

* Publish Spring Event
* Async Listener executes
* Finds stranded orders
* Generates recommendations
* Stores reassignment suggestions

HTTP request returns immediately while processing continues asynchronously.

---

## Suggestion Queue

Operations team can:

* View pending suggestions
* View confidence score
* View AI reasoning
* Accept suggestion
* Reject suggestion

Human approval prevents incorrect automatic reassignment.

---

# Frontend Features

* Professional Admin Dashboard
* Responsive Layout
* Sidebar Navigation
* Top Navigation Bar
* Dashboard Statistics
* Delivery Agent Table
* Orders Table
* AI Suggestion Queue
* Loading Indicators
* Toast Notifications
* Search Ready Layout
* Responsive Tailwind UI

---

# Backend Architecture

```
Controller Layer

↓

Application Services

↓

Routing Engine

↓

Routing Strategy

↓

Repositories

↓

MySQL
```

---

# Design Patterns Used

## Strategy Pattern

Purpose:

Allows runtime switching between routing algorithms.

Implementations:

* RuleBasedRoutingStrategy
* AiRoutingStrategy

---

## Factory / Bean Registry

Spring automatically injects all RoutingStrategy implementations.

RoutingEngine selects the active implementation.

---

## Event Driven Architecture

Agent OFFLINE publishes an application event.

The HTTP request finishes immediately.

Async listener continues processing in the background.

---

## Repository Pattern

Spring Data JPA repositories abstract database operations.

---

## Dependency Injection

All services are injected through Spring.

No object is manually created.

---

# API Endpoints

## Agents

GET

```
/api/agents
```

PATCH

```
/api/agents/{id}/status
```

---

## Orders

GET

```
/api/orders
```

POST

```
/api/orders
```

POST

```
/api/orders/{id}/suggest
```

---

## Suggestions

GET

```
/api/suggestions
```

PATCH

```
/api/suggestions/{id}
```

---

## Routing Strategy

GET

```
/api/admin/routing-strategy
```

PUT

```
/api/admin/routing-strategy
```

---

# How To Run

## Backend

```
cd backend

mvn clean install

mvn spring-boot:run
```

Runs on:

```
http://localhost:8080
```

---

## Frontend

```
cd frontend

npm install

npm run dev
```

Runs on:

```
http://localhost:5173
```

---

# Demo Flow

1. Start Backend
2. Start Frontend
3. View Dashboard
4. Review agents and orders
5. Mark an agent OFFLINE
6. Event is published
7. Routing Engine generates recommendation
8. Suggestion appears in dashboard
9. Review confidence and reasoning
10. Accept recommendation
11. Order is reassigned
12. Dashboard refreshes automatically

---

# Future Enhancements

* Zone-aware routing
* Capacity-aware routing
* SLA monitoring
* Live updates using Server-Sent Events (SSE)
* Kafka event streaming
* Redis caching
* Authentication and authorization
* Audit logs
* Dispatch board
* Google Maps integration
* Real-time analytics
* Docker and Kubernetes deployment

---

# Author

**Praveen Kumar M S**

Delivery Reassignment Engine Assessment

Built using Spring Boot, React, MySQL, Tailwind CSS, and modern enterprise architecture principles.
