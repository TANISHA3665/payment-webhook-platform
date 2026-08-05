# System Architecture

**Project:** Payment Webhook Platform

**Version:** 1.0

---

# 1. Purpose

This document describes the overall system architecture of the Payment Webhook Platform, including its components, responsibilities, communication flow, and architectural decisions.

The primary objective is to design a backend that is maintainable, testable, scalable, and resilient while following modern software engineering principles.

---

# 2. Architectural Principles

The system is designed around the following principles:

* Separation of Concerns
* Single Responsibility Principle (SRP)
* Dependency Injection
* Dependency Inversion Principle (DIP)
* Repository Pattern
* Infrastructure Abstraction
* Layered Architecture
* Fail Fast Configuration
* Explicit Dependencies

These principles allow the application to evolve while minimizing coupling between components.

---

# 3. High-Level Architecture

```text
                    Client
                       │
                       ▼
                API Gateway
                       │
                       ▼
                 AWS Lambda
                       │
                       ▼
                  HTTP Handler
                       │
                       ▼
              Application Service
                       │
                       ▼
             Repository Interface
                       │
                       ▼
        Prisma Repository Implementation
                       │
                       ▼
                  PostgreSQL
```

Each layer has a clearly defined responsibility and communicates only with the layer directly below it.

---

# 4. Layer Responsibilities

## API Gateway

Responsibilities:

* Receives HTTP requests.
* Routes requests to AWS Lambda.
* Provides an HTTP interface to the application.

The gateway is responsible only for request routing and does not contain business logic.

---

## Lambda Handler

Responsibilities:

* Parse incoming requests.
* Validate request payloads.
* Invoke the appropriate service.
* Convert application responses into HTTP responses.
* Return appropriate HTTP status codes.

The handler acts as the boundary between the external HTTP world and the application.

The handler does **not** contain business logic.

---

## Application Service

Responsibilities:

* Execute business rules.
* Coordinate repositories.
* Enforce application behavior.
* Make business decisions.
* Orchestrate workflows.

The service layer represents the core of the application.

It is independent of HTTP, databases, and cloud infrastructure.

---

## Repository

Responsibilities:

* Retrieve data.
* Persist data.
* Execute database operations.
* Translate domain objects into database operations.

Repositories do not make business decisions.

They simply provide access to persistent storage.

---

## PostgreSQL

Responsibilities:

* Persist application data.
* Maintain transactional consistency.
* Store orders and future payment events.

---

# 5. Dependency Flow

Dependencies always point inward.

```text
Handler
   │
   ▼
Service
   │
   ▼
Repository Interface
   ▲
   │
Prisma Repository
```

The service depends only on an abstraction (repository interface).

It has no knowledge of Prisma or PostgreSQL.

---

# 6. Dependency Injection

The application uses constructor-based dependency injection.

Example:

```text
PrismaClient
      │
      ▼
PrismaOrderRepository
      │
      ▼
OrderService
      │
      ▼
CreateOrderHandler
```

Each object receives its dependencies through its constructor.

No class creates its own dependencies.

Benefits include:

* loose coupling
* easier testing
* easier replacement of implementations
* improved maintainability

---

# 7. Composition Root

Object creation is centralized in a single location.

Responsibilities:

* instantiate shared dependencies
* wire application components
* inject dependencies
* configure infrastructure

The Composition Root is the only place where the application uses the `new` keyword to assemble the dependency graph.

---

# 8. Current Request Flow

The following sequence describes order creation.

```text
Client
    │
POST /orders
    │
    ▼
Handler
    │
Validate Request
    │
    ▼
Order Service
    │
Create Order
    │
    ▼
Repository
    │
Insert Record
    │
    ▼
PostgreSQL
    │
Return Order
    │
    ▼
HTTP Response
```

---

# 9. Planned Payment Flow

The webhook pipeline will extend the architecture.

```text
Payment Provider
        │
Webhook
        │
        ▼
Webhook Handler
        │
Verify Signature
        │
        ▼
Payment Service
        │
Validate Event
        │
        ▼
Repository
        │
Update Order
        │
        ▼
Publish Event
        │
        ▼
Amazon SQS
        │
        ▼
Notification Worker
```

Separating webhook processing from background work allows the application to remain responsive and resilient.

---

# 10. Domain Model

Current domain entity:

```text
Order

• id
• amount
• currency
• status
• createdAt
```

Future domain entities:

* PaymentEvent
* WebhookEvent
* Notification
* PaymentAttempt

---

# 11. Folder Organization

```text
src/

config/
Application configuration

container/
Composition Root

domain/
Business entities

handlers/
HTTP entry points

repositories/
Persistence layer

services/
Business logic

validators/
Input validation

lib/
Shared infrastructure
```

Each directory represents a distinct architectural concern.

---

# 12. Error Handling Strategy

Errors should be handled as close to their source as possible.

Validation errors:

* Handler

Business rule violations:

* Service

Database failures:

* Repository

Infrastructure failures:

* Infrastructure layer

This keeps responsibilities clear and simplifies debugging.

---

# 13. Configuration Strategy

Application configuration is provided through environment variables.

Configuration is validated during startup using Zod.

The application fails immediately if required configuration is missing or invalid.

This prevents runtime failures caused by incorrect configuration.

---

# 14. Scalability Considerations

The architecture is designed to support future scaling through:

* Stateless AWS Lambda functions
* Repository abstraction
* Asynchronous processing with Amazon SQS
* Event-driven workflows
* Independent infrastructure components

The layered architecture minimizes coupling, allowing individual components to evolve independently.

---

# 15. Future Architecture

Future iterations will introduce additional components.

```text
Client
   │
   ▼
API Gateway
   │
   ▼
Lambda
   │
   ▼
Webhook Handler
   │
   ▼
Payment Service
   │
   ├───────────────┐
   ▼               ▼
PostgreSQL       Amazon SQS
                     │
                     ▼
              Notification Worker
                     │
                     ▼
               Email Service
```

The introduction of message queues separates synchronous request processing from long-running background work.

---

# 16. Architectural Benefits

The selected architecture provides:

* Clear separation of responsibilities.
* Reduced coupling between components.
* Improved testability.
* Easier maintenance.
* Infrastructure independence.
* Better scalability.
* Simpler debugging.
* Support for future feature expansion.

---

# 17. Summary

The Payment Webhook Platform follows a layered architecture that isolates business logic from infrastructure concerns through dependency injection and repository abstraction.

This approach enables the application to remain maintainable as new capabilities—such as webhook processing, asynchronous event handling, and cloud deployment—are introduced.
