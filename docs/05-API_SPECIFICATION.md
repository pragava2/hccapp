# HCC Temple Mobile App - API Specification Document

**Project Name**: Hindu Cultural Center Temple Mobile Application  
**Version**: 1.0  
**Date**: 2026-06-10  
**Status**: DRAFT  

---

## 1. API Overview

### 1.1 Base Information

- **API Base URL**: `https://api.hinduculturalcenter.org/api` (Production)
- **API Version**: v1
- **Protocol**: REST over HTTPS
- **Response Format**: JSON
- **Authentication**: Bearer Token (Phase 2)
- **Rate Limiting**: 1000 requests/hour per IP

### 1.2 Standard Response Format

```json
{
  "status": "success|error|warning",
  "code": 200,
  "message": "Descriptive message",
  "data": {},
  "timestamp": "2026-06-10T10:30:00Z",
  "requestId": "req_12345"
}
```

### 1.3 Error Response Format

```json
{
  "status": "error",
  "code": 400,
  "message": "Invalid request",
  "errors": [
    {
      "field": "email",
      "message": "Email is required",
      "code": "FIELD_REQUIRED"
    }
  ],
  "timestamp": "2026-06-10T10:30:00Z",
  "requestId": "req_12345"
}
```

---

## 2. Authentication & Security

### 2.1 Security Headers

All requests must include:
```
Content-Type: application/json
X-API-Version: 1.0
X-Client-Version: 1.0.0
```

### 2.2 Bearer Token (Phase 2)

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 2.3 HTTPS Requirement

All endpoints require HTTPS. HTTP requests will be rejected.

---

## 3. Temple Information Endpoints

### 3.1 GET /api/temple/info

Retrieve general temple information

**Request**:
```
GET /api/temple/info
```

**Response** (200 OK):
```json
{
  "status": "success",
  "code": 200,
  "data": {
    "id": "temple_001",
    "name": "Maa Durga Temple",
    "address": "96 Chapel Street, Stratford, CT 06614",
    "phone": "(203) 375-9898",
    "email": "contact@hinduculturalcenter.org",
    "website": "https://hinduculturalcenter.org",
    "latitude": 41.2386834,
    "longitude": -73.112067,
    "taxId": "04-3752474",
    "established": "1995",
    "description": "Hindu Cultural Center of Connecticut"
  }
}
```

**Status Codes**:
- 200: Success
- 500: Server error

---

### 3.2 GET /api/temple/hours

Retrieve temple operating hours

**Request**:
```
GET /api/temple/hours
```

**Response** (200 OK):
```json
{
  "status": "success",
  "code": 200,
  "data": {
    "monday_friday": {
      "open": "08:00",
      "close": "12:00, 17:30-20:30"
    },
    "saturday_sunday": {
      "open": "09:00",
      "close": "21:00"
    },
    "holidays": [
      {
        "date": "2026-07-04",
        "name": "Independence Day",
        "closed": true
      }
    ]
  }
}
```

---

## 4. Events Endpoints

### 4.1 GET /api/events

Retrieve all events

**Request Parameters**:
- `category` (optional): Filter by category
- `startDate` (optional): Format YYYY-MM-DD
- `endDate` (optional): Format YYYY-MM-DD
- `limit` (optional): Default 20, Max 100
- `offset` (optional): Default 0

**Request**:
```
GET /api/events?limit=20&offset=0
```

**Response** (200 OK):
```json
{
  "status": "success",
  "code": 200,
  "data": [
    {
      "id": "evt_001",
      "title": "Rudrabhishekam",
      "description": "Sacred ritual to Lord Shiva",
      "date": "2026-06-14",
      "time": "18:30",
      "duration": 60,
      "location": "Main Temple",
      "category": "Regular",
      "capacity": 100,
      "registered": 45
    },
    {
      "id": "evt_002",
      "title": "Hanuman Chalisa",
      "description": "Recitation of Hanuman Chalisa",
      "date": "2026-06-15",
      "time": "18:30",
      "duration": 45,
      "location": "Main Hall",
      "category": "Regular",
      "capacity": 50,
      "registered": 30
    }
  ],
  "pagination": {
    "total": 2,
    "limit": 20,
    "offset": 0
  }
}
```

**Status Codes**:
- 200: Success
- 400: Invalid parameters
- 500: Server error

---

### 4.2 GET /api/events/:id

Retrieve specific event details

**Request**:
```
GET /api/events/evt_001
```

**Response** (200 OK):
```json
{
  "status": "success",
  "code": 200,
  "data": {
    "id": "evt_001",
    "title": "Rudrabhishekam",
    "description": "Sacred ritual...",
    "date": "2026-06-14",
    "time": "18:30",
    "duration": 60,
    "location": "Main Temple",
    "priest": "Pandit Sharma",
    "capacity": 100,
    "registered": 45,
    "image_url": "https://cdn.example.com/events/evt_001.jpg",
    "created_at": "2026-01-01T10:00:00Z"
  }
}
```

---

## 5. Programs Endpoints

### 5.1 GET /api/programs

Retrieve all programs

**Request Parameters**:
- `category` (optional): Yoga, Dance, Music
- `limit` (optional): Default 20
- `offset` (optional): Default 0

**Request**:
```
GET /api/programs?category=Yoga
```

**Response** (200 OK):
```json
{
  "status": "success",
  "code": 200,
  "data": [
    {
      "id": "prog_001",
      "name": "Yoga Beginners",
      "description": "Beginner yoga classes for all ages",
      "category": "Yoga",
      "schedule": "Monday & Wednesday, 6:00 PM",
      "instructor": "Ananda Kumar",
      "level": "Beginner",
      "fee": "Free",
      "capacity": 30,
      "enrolled": 25,
      "image_url": "https://cdn.example.com/programs/prog_001.jpg"
    }
  ],
  "pagination": {
    "total": 5,
    "limit": 20,
    "offset": 0
  }
}
```

---

## 6. Booking Endpoints

### 6.1 POST /api/bookings

Create a priest booking request

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "(203) 555-1234",
  "serviceType": "Puja",
  "date": "2026-06-20",
  "time": "18:00",
  "details": "Home blessing ceremony"
}
```

**Response** (201 Created):
```json
{
  "status": "success",
  "code": 201,
  "message": "Booking request submitted successfully",
  "data": {
    "id": "bk_12345",
    "name": "John Doe",
    "email": "john@example.com",
    "serviceType": "Puja",
    "date": "2026-06-20",
    "time": "18:00",
    "status": "pending",
    "created_at": "2026-06-10T10:30:00Z",
    "confirmation_code": "HCC-2026-001234"
  }
}
```

**Status Codes**:
- 201: Created
- 400: Validation error
- 500: Server error

**Error Response** (400 Bad Request):
```json
{
  "status": "error",
  "code": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format",
      "code": "INVALID_EMAIL"
    }
  ]
}
```

---

### 6.2 GET /api/bookings/:id

Retrieve booking status

**Request**:
```
GET /api/bookings/bk_12345
```

**Response** (200 OK):
```json
{
  "status": "success",
  "code": 200,
  "data": {
    "id": "bk_12345",
    "name": "John Doe",
    "email": "john@example.com",
    "serviceType": "Puja",
    "date": "2026-06-20",
    "time": "18:00",
    "status": "confirmed",
    "priest_name": "Pandit Sharma",
    "confirmation_code": "HCC-2026-001234",
    "created_at": "2026-06-10T10:30:00Z",
    "updated_at": "2026-06-10T12:00:00Z"
  }
}
```

---

## 7. Donation Endpoints

### 7.1 POST /api/donations

Create donation record

**Request Body**:
```json
{
  "amount": 100,
  "donorName": "Jane Smith",
  "donorEmail": "jane@example.com",
  "donorPhone": "(203) 555-5678",
  "message": "In memory of...",
  "anonymous": false
}
```

**Response** (201 Created):
```json
{
  "status": "success",
  "code": 201,
  "message": "Donation initiated successfully",
  "data": {
    "id": "don_12345",
    "amount": 100,
    "donorEmail": "jane@example.com",
    "status": "pending_payment",
    "payment_url": "https://checkout.stripe.com/...",
    "created_at": "2026-06-10T10:30:00Z"
  }
}
```

---

### 7.2 POST /api/donations/:id/verify

Verify donation payment (called after payment processor callback)

**Request Body**:
```json
{
  "transactionId": "ch_1234567890",
  "paymentMethod": "card"
}
```

**Response** (200 OK):
```json
{
  "status": "success",
  "code": 200,
  "message": "Donation completed successfully",
  "data": {
    "id": "don_12345",
    "amount": 100,
    "status": "completed",
    "transactionId": "ch_1234567890",
    "receipt_url": "https://receipts.example.com/don_12345.pdf",
    "tax_deductible": true
  }
}
```

---

## 8. Membership Endpoints

### 8.1 GET /api/memberships

Retrieve all membership plans

**Request**:
```
GET /api/memberships
```

**Response** (200 OK):
```json
{
  "status": "success",
  "code": 200,
  "data": [
    {
      "id": "mem_01",
      "name": "Individual",
      "price": 50,
      "currency": "USD",
      "period": "yearly",
      "description": "Individual membership",
      "benefits": [
        "Temple access",
        "Event invitations",
        "Newsletter"
      ]
    },
    {
      "id": "mem_02",
      "name": "Family",
      "price": 100,
      "currency": "USD",
      "period": "yearly",
      "description": "Family membership",
      "benefits": [
        "Temple access for family",
        "Event invitations",
        "Family parking"
      ]
    }
  ]
}
```

---

### 8.2 POST /api/memberships/:id/subscribe

Subscribe to membership plan

**Request Body**:
```json
{
  "membershipId": "mem_01",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "(203) 555-1234",
  "address": "123 Main St",
  "familyMembers": 1
}
```

**Response** (201 Created):
```json
{
  "status": "success",
  "code": 201,
  "message": "Membership subscription initiated",
  "data": {
    "id": "sub_12345",
    "membershipId": "mem_01",
    "memberName": "John Doe",
    "status": "pending_payment",
    "payment_url": "https://checkout.stripe.com/...",
    "startDate": "2026-06-10",
    "expiryDate": "2027-06-10"
  }
}
```

---

## 9. Rate Limiting

**Rate Limits**:
- 1000 requests per hour per IP
- 100 requests per minute per IP

**Headers**:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1623312600
```

**Rate Limit Exceeded** (429):
```json
{
  "status": "error",
  "code": 429,
  "message": "Rate limit exceeded",
  "retryAfter": 3600
}
```

---

## 10. Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| INVALID_REQUEST | 400 | Invalid request format |
| FIELD_REQUIRED | 400 | Required field missing |
| INVALID_EMAIL | 400 | Invalid email format |
| INVALID_DATE | 400 | Invalid date format |
| NOT_FOUND | 404 | Resource not found |
| RATE_LIMIT | 429 | Rate limit exceeded |
| SERVER_ERROR | 500 | Internal server error |

---

## 11. API Versioning

Current API Version: **v1**

Future versions will be available at:
```
https://api.hinduculturalcenter.org/api/v2/...
```

All v1 endpoints will continue to work for 12 months after v2 release.

---

## 12. Webhooks (Phase 2)

For payment notifications:

```
POST /webhooks/payments
Content-Type: application/json

{
  "event": "payment.completed",
  "donationId": "don_12345",
  "transactionId": "ch_1234567890",
  "timestamp": "2026-06-10T10:30:00Z",
  "signature": "sha256_..."
}
```

---

**Document Status**: Draft - Ready for Backend Team

**Next Steps**:
1. Backend team to implement API
2. Mock API for frontend development
3. Integration testing
4. Load testing
5. Security audit

---

*End of API Specification Document*
