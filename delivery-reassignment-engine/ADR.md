# ADR: Delivery Reassignment Architecture

## Status

Accepted

## Context

The application needs to react when an agent goes offline, produce reassignment suggestions for assigned orders, support both deterministic and AI-assisted routing, and allow an operator to accept or reject each suggestion.

## Decision

Use a Spring Boot modular package structure under `com.zycus.delivery` with JPA entities for `Agent`, `Order`, and `ReassignmentSuggestion`.

The offline workflow uses Spring Events:

- `AgentService` updates status and publishes `AgentWentOfflineEvent`.
- `AgentOfflineEventListener` handles the event asynchronously after commit.
- `ReplanningService` finds assigned orders and persists suggestions.

Routing uses the Strategy Pattern:

- `RoutingEngine` dispatches by `RoutingStrategyType`.
- `RuleBasedRoutingStrategy` selects an `AVAILABLE` agent with the lowest `activeOrderCount`.
- `AiRoutingStrategy` calls Gemini and validates the returned JSON.
- AI failure falls back to rule-based routing.

The frontend is a Vite React dashboard that polls every five seconds and exposes operational actions for offline, suggest, accept, reject, and routing strategy selection.

## Consequences

- Offline status updates remain fast because reassignment work runs asynchronously.
- The rule strategy keeps the system operational without an AI key or during AI failures.
- Runtime strategy switching is simple and does not require redeployment.
- MySQL is the production database target, with Hibernate managing schema updates for this runnable project.
