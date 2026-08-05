# Database Design Document

**Project:** Payment Webhook Platform
**Version:** 1.0
**Status:** In Development

---

# 1. Purpose

This document describes the database architecture of the Payment Webhook Platform.

The database design focuses on:

- maintaining payment consistency
- tracking payment lifecycle
- handling duplicate webhook events
- supporting auditability
- enabling future scalability

The design separates business entities such as orders, payments, and webhook events to accurately model real-world payment workflows.

---

# 2. Database Technology

## Primary Database

**PostgreSQL**

Reasons:

- ACID transactions
- Strong consistency guarantees
- Relational data modeling
- Reliable financial data handling
- Mature indexing and query capabilities

---

## Database Access Layer

**Prisma ORM**

Reasons:

- Type-safe database queries
- Schema-driven migrations
- Strong TypeScript integration
- Improved developer productivity

---

# 3. Database Design Overview

The platform follows a relational model.

High-level relationship:

```text
Merchant

   |

   |

Orders

   |

   |

Payments

   |

   |

Webhook Events

   |

   |

Processing Logs
```

Additional supporting entities:

```text
Idempotency Keys

Notifications

Audit Records
```

---

# 4. Entity Relationship Diagram

```text
                    merchants
                        |
                        |
                        *
                     orders
                        |
                        |
              -----------------
              |               |
              *               *
          payments      idempotency_keys


payments
    |
    |
    *
webhook_events
    |
    |
    *
webhook_processing_logs


webhook_events
        |
        |
        *
 notifications
```

---

# 5. Database Entities

---

# 5.1 Merchants

## Purpose

Represents businesses using the payment platform.

Supports future multi-tenant architecture.

---

## Schema

```sql
merchants

id
name
email
api_key
status
created_at
updated_at
```

---

## Fields

| Field      | Type      | Description         |
| ---------- | --------- | ------------------- |
| id         | UUID      | Merchant identifier |
| name       | VARCHAR   | Business name       |
| email      | VARCHAR   | Contact email       |
| api_key    | VARCHAR   | Authentication key  |
| status     | VARCHAR   | Merchant status     |
| created_at | TIMESTAMP | Creation time       |
| updated_at | TIMESTAMP | Last update time    |

---

# 5.2 Orders

## Purpose

Represents the customer's payment intent.

An order is created before payment completion.

---

## Schema

```sql
orders

id
merchant_id
amount
currency
status
created_at
updated_at
```

---

## Fields

| Field       | Type       | Description      |
| ----------- | ---------- | ---------------- |
| id          | UUID       | Order identifier |
| merchant_id | UUID       | Owner merchant   |
| amount      | DECIMAL    | Order amount     |
| currency    | VARCHAR(3) | Currency code    |
| status      | VARCHAR    | Current state    |
| created_at  | TIMESTAMP  | Creation time    |
| updated_at  | TIMESTAMP  | Last update      |

---

## Order Status Lifecycle

```text
             PENDING

                |

       -----------------

       |               |

    SUCCESS         FAILED
```

Allowed transitions:

```text
PENDING → SUCCESS

PENDING → FAILED
```

Invalid transitions:

```text
SUCCESS → FAILED

FAILED → SUCCESS
```

---

# 5.3 Payments

## Purpose

Represents actual payment attempts.

An order can have multiple payment attempts.

Example:

```text
Order #100

Payment Attempt 1
FAILED

Payment Attempt 2
SUCCESS
```

---

## Schema

```sql
payments

id
order_id
provider
provider_payment_id
amount
currency
status
created_at
updated_at
```

---

## Fields

| Field               | Type      | Description         |
| ------------------- | --------- | ------------------- |
| id                  | UUID      | Payment identifier  |
| order_id            | UUID      | Related order       |
| provider            | VARCHAR   | Payment provider    |
| provider_payment_id | VARCHAR   | External payment ID |
| amount              | DECIMAL   | Payment amount      |
| currency            | VARCHAR   | Currency            |
| status              | VARCHAR   | Payment status      |
| created_at          | TIMESTAMP | Creation time       |
| updated_at          | TIMESTAMP | Last update         |

---

# 5.4 Webhook Events

## Purpose

Stores incoming payment provider events.

This table provides:

- idempotency support
- event history
- debugging capability
- audit trail

---

## Schema

```sql
webhook_events

id
event_id
provider
event_type
payload
status
received_at
processed_at
```

---

## Fields

| Field        | Type      | Description         |
| ------------ | --------- | ------------------- |
| id           | UUID      | Internal identifier |
| event_id     | VARCHAR   | External event ID   |
| provider     | VARCHAR   | Payment provider    |
| event_type   | VARCHAR   | Event name          |
| payload      | JSONB     | Original payload    |
| status       | VARCHAR   | Processing state    |
| received_at  | TIMESTAMP | Arrival time        |
| processed_at | TIMESTAMP | Completion time     |

---

# 5.5 Webhook Processing Logs

## Purpose

Tracks webhook processing attempts.

A webhook may fail and be retried multiple times.

---

## Schema

```sql
webhook_processing_logs

id
webhook_event_id
attempt_number
status
error_message
created_at
```

---

## Example

```text
Event: evt_123

Attempt 1
FAILED

Attempt 2
FAILED

Attempt 3
SUCCESS
```

---

# 5.6 Idempotency Keys

## Purpose

Prevents duplicate API operations.

Example:

Client sends:

```http
POST /orders

Idempotency-Key:
abc123
```

If the same request arrives again, the system returns the previous result instead of creating another order.

---

## Schema

```sql
idempotency_keys

id
key
request_hash
response
created_at
expires_at
```

---

# 5.7 Notifications

## Purpose

Stores asynchronous tasks triggered by system events.

Examples:

- payment confirmation email
- SMS notification
- analytics event

---

## Schema

```sql
notifications

id
event_type
reference_id
status
attempts
created_at
updated_at
```

---

# 6. Relationships

## Merchant → Orders

One merchant can have many orders.

```text
Merchant 1 -------- * Orders
```

---

## Order → Payments

One order can have multiple payment attempts.

```text
Order 1 -------- * Payments
```

---

## Payment → Webhook Events

A payment may generate multiple webhook events.

```text
Payment 1 -------- * Webhook Events
```

---

# 7. Indexing Strategy

## Orders

Primary key:

```sql
id
```

Purpose:

Fast order lookup.

---

## Payments

Index:

```sql
order_id
```

Purpose:

Retrieve payment history.

---

## Webhook Events

Unique index:

```sql
event_id
```

Purpose:

Prevent duplicate webhook processing.

Example:

```text
evt_123 received

Process

evt_123 received again

Ignore
```

---

## Idempotency Keys

Unique index:

```sql
key
```

Purpose:

Prevent duplicate requests.

---

# 8. Transaction Strategy

Payment updates must be atomic.

Example webhook processing:

```text
BEGIN TRANSACTION

1. Store webhook event

2. Update payment status

3. Update order status

4. Commit

```

If any operation fails:

```text
ROLLBACK
```

This prevents partial updates.

---

# 9. Data Consistency Rules

Business logic controls state transitions.

The database stores state.

The service layer decides whether transitions are valid.

Example:

Allowed:

```text
PENDING → SUCCESS
```

Not allowed:

```text
SUCCESS → PENDING
```

---

# 10. Future Improvements

Possible database improvements:

- Partition webhook events by date
- Add read replicas
- Add audit event storage
- Add payment reconciliation tables
- Add database monitoring
- Add archival strategy

---

# 11. Summary

The database design models a realistic payment processing workflow by separating:

- business orders
- payment attempts
- external webhook events
- processing history
- asynchronous tasks

This design supports reliability, traceability, idempotency, and future system growth.
