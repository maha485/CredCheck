# CredCheck – System Architecture

## 1. Architecture Overview

CredCheck follows a client-server architecture using the MERN stack. The React frontend communicates with the Node.js and Express backend through REST APIs. MongoDB stores administrator and certificate information.

## 2. Main Components

### Frontend – React.js
- Provides the user interface.
- Allows administrators to log in.
- Displays the certificate dashboard.
- Supports certificate uploading and status management.
- Allows users to verify certificates.

### Backend – Node.js and Express.js
- Handles API requests from the frontend.
- Performs administrator authentication.
- Manages certificate uploads.
- Generates unique verification IDs and QR codes.
- Processes certificate verification requests.

### Database – MongoDB
- Stores administrator details.
- Stores certificate information.
- Maintains certificate verification status.

### File Storage
- Uploaded certificate files are stored in the backend uploads folder.

## 3. System Workflow

1. The administrator logs in using valid credentials.
2. The backend verifies the login details.
3. The administrator uploads a certificate.
4. The backend stores the certificate and generates a unique verification ID.
5. A QR code is generated for the certificate.
6. Users scan the QR code or enter the verification ID.
7. The backend checks the certificate details in MongoDB.
8. The verification result is displayed on the frontend.

## 4. Authentication

- Administrator login is handled using JWT.
- Passwords are compared using bcryptjs.
- Protected API routes require a valid JWT token.
- Public certificate verification does not require administrator login.

## 5. Technologies and Responsibilities

| Component | Technology |
|---|---|
| User Interface | React.js |
| Styling | CSS |
| Server | Node.js |
| API | Express.js |
| Database | MongoDB |
| Database Operations | Mongoose |
| Authentication | JWT |
| Password Security | bcryptjs |
| File Upload | Multer |
| QR Code | QRCode |

## 6. Architecture Benefits

- Separates frontend and backend responsibilities.
- Supports secure administrator authentication.
- Makes certificate verification easier.
- Provides a modular structure for future improvements.
- Supports QR-based certificate verification.