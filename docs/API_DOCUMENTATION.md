# CredCheck – API Documentation

## 1. Introduction

CredCheck uses REST APIs developed with Node.js and Express.js. These APIs handle administrator authentication, certificate management, QR code generation, and certificate verification.

**Base URL:** `http://localhost:5000/api`

## 2. API Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/admin/login` | Administrator login | Public |
| GET | `/health` | Checks backend server status | Public |
| POST | `/certificates/upload` | Uploads a certificate | Required |
| GET | `/certificates` | Retrieves certificate records | Required |
| GET | `/certificates/verify/:certificateId` | Verifies a certificate | Public |
| PATCH | `/certificates/:certificateId/status` | Updates certificate status | Required |

## 3. Administrator Login

**Endpoint:** `/admin/login`

**Method:** POST

**Request body:**
- `username`
- `password`

Authenticates the administrator and returns a JWT token when the login details are valid.

## 4. Certificate Upload

**Endpoint:** `/certificates/upload`

**Method:** POST

**Authentication:** Required

Allows an authenticated administrator to upload certificate information and generate a unique verification ID and QR code.

## 5. Get Certificates

**Endpoint:** `/certificates`

**Method:** GET

**Authentication:** Required

Retrieves certificate records for the administrator dashboard.

## 6. Verify Certificate

**Endpoint:** `/certificates/verify/:certificateId`

**Method:** GET

**Authentication:** Public

Checks the certificate using its unique verification ID and returns its verification details and status.

## 7. Update Certificate Status

**Endpoint:** `/certificates/:certificateId/status`

**Method:** PATCH

**Authentication:** Required

Allows an administrator to change a certificate's status to Valid or Revoked.

## 8. Authentication

Protected endpoints require a JWT token in the Authorization header:

`Authorization: Bearer <token>`

## 9. API Testing

The API endpoints can be tested using the running frontend or an API testing tool such as Postman.