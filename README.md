# Payment Webhook Platform

> A production payment processing backend built with TypeScript, AWS Lambda, PostgreSQL, and Prisma.

## Overview

The Payment Webhook Platform is a backend service designed to simulate the architecture and workflows commonly used in modern payment systems. The project focuses on building a reliable, maintainable, and scalable backend capable of handling payment orders, webhook events, and asynchronous processing.

The objective is not only to implement APIs but also to demonstrate production engineering practices such as Clean Architecture, Dependency Injection, Repository Pattern, idempotent processing, infrastructure abstraction, and cloud-native design.

The project is being developed incrementally, with each phase introducing new architectural concepts and production concerns.

---

## Objectives

- Build a production-inspired payment processing backend
- Design a maintainable layered architecture
- Process payment webhooks securely
- Prevent duplicate webhook processing through idempotency
- Handle asynchronous workflows using message queues
- Follow modern backend engineering best practices
- Deploy the application using AWS serverless services

---

## Technology Stack

### Backend

- TypeScript
- Node.js

### Cloud

- AWS Lambda
- Amazon API Gateway
- Amazon SQS _(planned)_

### Database

- PostgreSQL
- Prisma ORM

### Infrastructure

- Docker
- Docker Compose

### Validation

- Zod

### Logging

- AWS Lambda Powertools

### Testing

- Vitest

### Development

- ESLint
- Prettier

---

# Architecture

```
                API Gateway
                     │
                     ▼
              AWS Lambda Handler
                     │
                     ▼
             Application Service
                     │
                     ▼
              Repository Interface
                     │
                     ▼
              Prisma Repository
                     │
                     ▼
                PostgreSQL
```

The project follows a layered architecture where each layer has a single responsibility.

| Layer      | Responsibility                                |
| ---------- | --------------------------------------------- |
| Handler    | HTTP request handling and response generation |
| Service    | Business logic and application rules          |
| Repository | Data access and persistence                   |
| Database   | Persistent storage                            |

Dependencies flow inward while infrastructure concerns remain isolated from business logic.

---

# Current Features

- TypeScript project setup
- Clean Architecture
- Dependency Injection
- Repository Pattern
- PostgreSQL with Docker
- Prisma ORM integration
- Environment validation using Zod
- Order creation
- Persistent storage using PostgreSQL

---

# Planned Features

- Payment webhook endpoint
- Webhook signature verification
- Idempotent webhook processing
- Payment status management
- Amazon SQS integration
- Asynchronous notification processing
- Structured logging
- Retry handling
- Dead Letter Queue support
- Monitoring and observability
- Automated testing
- AWS deployment

---

# Project Structure

```
payment-webhook-platform/

├── docs/
├── diagrams/
├── prisma/
├── src/
│   ├── config/
│   ├── container/
│   ├── domain/
│   ├── handlers/
│   ├── lib/
│   ├── repositories/
│   ├── services/
│   ├── validators/
│   └── index.ts
│
├── docker-compose.yml
├── package.json
└── README.md
```

---

# Engineering Principles

- Clean Architecture
- SOLID Principles
- Dependency Injection
- Repository Pattern
- Infrastructure Abstraction
- Separation of Concerns
- Domain-Oriented Design
- Production-focused Development

---

# Development Roadmap

| Phase                  | Status |
| ---------------------- | :----: |
| Project Foundation     |   ✅   |
| Docker & PostgreSQL    |   ✅   |
| Prisma Integration     |   ✅   |
| Clean Architecture     |   ✅   |
| Order Persistence      |   ✅   |
| Payment Webhooks       |   🚧   |
| Signature Verification |   ⏳   |
| Idempotency            |   ⏳   |
| Event Processing (SQS) |   ⏳   |
| AWS Deployment         |   ⏳   |
| Monitoring & Logging   |   ⏳   |
| Automated Testing      |   ⏳   |

---

# Documentation

The `docs/` directory contains project planning and technical documentation.

- Product Requirements
- System Architecture
- Technical Design
- API Specification
- Database Design
- Architecture Decision Records
- Deployment Guide
- Development Roadmap

---

# Learning Goals

This project explores backend engineering concepts including:

- Layered Architecture
- Dependency Injection
- Repository Pattern
- PostgreSQL
- Prisma ORM
- Docker
- AWS Lambda
- API Gateway
- Webhooks
- Idempotency
- Event-Driven Architecture
- Message Queues
- Observability
- Production Error Handling

---

# Project Status

This project is under active development. New features are introduced incrementally, with documentation and architectural decisions updated alongside the implementation.
