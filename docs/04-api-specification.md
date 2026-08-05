# API Specification

**Project:** Payment Webhook Platform

**Version:** 1.0

**Status:** In Development

---

# 1. Overview

This document defines the API contracts for the Payment Webhook Platform.

The API is responsible for:

- Creating payment orders.
- Retrieving order information.
- Receiving payment provider webhook events.
- Updating payment state through trusted external events.

The API follows REST principles and uses JSON for request and response communication.

---

# 2. Base URL

Development:

```
http://localhost:3000
```

Production:

```
https://api.example.com
```

---

# 3. Authentication

## Public APIs

Currently, order APIs do not require authentication.

Future versions may introduce:

- API keys
- JWT authentication
- Merchant authentication

---

## Webhook Authentication

Webhook endpoints do not use user authentication.

Instead, requests are authenticated using:

- Signature verification
- Shared secret validation
- Event verification

---

# 4. API Endpoints Overview

| Method | Endpoint            | Purpose                |
| ------ | ------------------- | ---------------------- |
| POST   | `/orders`           | Create payment order   |
| GET    | `/orders/:id`       | Retrieve order details |
| POST   | `/webhooks/payment` | Receive payment events |

---

# 5. Create Order

## Endpoint

```
POST /orders
```

## Purpose

Creates a new payment order.

New orders are created with the initial status:

```
PENDING
```

The payment provider will later update the order through a webhook event.

---

## Request

Headers:

```
Content-Type: application/json
```

Body:

```json
{
  "amount": 999,
  "currency": "INR"
}
```

---

## Request Fields

| Field    | Type   | Required | Description    |
| -------- | ------ | -------- | -------------- |
| amount   | number | Yes      | Payment amount |
| currency | string | Yes      | Currency code  |

---

## Validation Rules

### Amount

Must:

- exist
- be greater than zero
- be a valid number

Example:

Valid:

```json
{
  "amount": 999
}
```

Invalid:

```json
{
  "amount": -100
}
```

---

### Currency

Must:

- exist
- be a supported currency code

Example:

```
INR
USD
EUR
```

---

# Response

## Success

Status:

```
201 Created
```

Response:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "amount": 999,
  "currency": "INR",
  "status": "PENDING",
  "createdAt": "2026-08-06T10:00:00Z"
}
```

---

# Errors

## Validation Error

Status:

```
400 Bad Request
```

Response:

```json
{
  "error": "VALIDATION_ERROR",
  "message": "Invalid request body"
}
```

---

# 6. Get Order

## Endpoint

```
GET /orders/:id
```

## Purpose

Retrieves order information.

---

## Request Example

```
GET /orders/550e8400-e29b-41d4-a716-446655440000
```

---

# Response

## Success

Status:

```
200 OK
```

Response:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "amount": 999,
  "currency": "INR",
  "status": "SUCCESS",
  "createdAt": "2026-08-06T10:00:00Z"
}
```

---

# Errors

## Order Not Found

Status:

```
404 Not Found
```

Response:

```json
{
  "error": "ORDER_NOT_FOUND",
  "message": "Order does not exist"
}
```

---

# 7. Payment Webhook

## Endpoint

```
POST /webhooks/payment
```

## Purpose

Receives payment status updates from the payment provider.

This endpoint is not called by clients.

It is called by trusted payment systems.

---

# Webhook Headers

Example:

```
Content-Type: application/json

x-payment-signature: abc123signature
```

The signature is used to verify that the request originated from the payment provider.

---

# Webhook Request

Example:

```json
{
  "eventId": "evt_123456",
  "eventType": "payment.success",
  "paymentId": "pay_123456",
  "orderId": "550e8400-e29b-41d4-a716-446655440000",
  "amount": 999,
  "currency": "INR"
}
```

---

# Webhook Fields

| Field     | Type   | Description             |
| --------- | ------ | ----------------------- |
| eventId   | string | Unique event identifier |
| eventType | string | Payment event type      |
| paymentId | string | Payment provider ID     |
| orderId   | string | Internal order ID       |
| amount    | number | Payment amount          |
| currency  | string | Currency                |

---

# Supported Events

Currently supported:

```
payment.success
payment.failed
```

Future:

```
payment.refunded
payment.cancelled
payment.disputed
```

---

# Successful Webhook Response

Status:

```
200 OK
```

Response:

```json
{
  "success": true
}
```

---

# Duplicate Webhook Response

If the event has already been processed:

Status:

```
200 OK
```

Response:

```json
{
  "success": true,
  "message": "Event already processed"
}
```

The system intentionally returns success to prevent unnecessary retries.

---

# Invalid Signature Response

Status:

```
401 Unauthorized
```

Response:

```json
{
  "error": "INVALID_SIGNATURE",
  "message": "Webhook verification failed"
}
```

---

# Invalid Event Response

Status:

```
400 Bad Request
```

Response:

```json
{
  "error": "INVALID_EVENT",
  "message": "Unsupported webhook event"
}
```

---

# 8. Order Status Lifecycle

Possible states:

```
PENDING
    |
    ├── SUCCESS
    |
    └── FAILED
```

Invalid transitions:

```
SUCCESS → FAILED
FAILED → SUCCESS
```

The service layer controls state transitions.

---

# 9. Idempotency Behavior

Webhook processing must be idempotent.

Example:

First request:

```
payment.success
eventId: evt_123
```

Processing:

```
Update order → SUCCESS
Store event
```

Second request:

```
payment.success
eventId: evt_123
```

Processing:

```
Detect duplicate
Skip processing
Return success
```

---

# 10. Future API Improvements

Possible future additions:

- Merchant authentication
- API versioning
- Pagination
- Rate limiting
- Refund APIs
- Payment history
- Webhook replay APIs

---

# Summary

This API specification defines the external contracts of the Payment Webhook Platform.

The implementation should follow these contracts while keeping business rules isolated inside the service layer and infrastructure details hidden behind repositories.
