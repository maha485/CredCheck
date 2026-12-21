# CredCheck – Project Overview

## 1. Project Title
**CredCheck – Certificate Authenticity Verification System**

## 2. Introduction
CredCheck is a web-based certificate verification system developed using the MERN stack. It helps verify whether a certificate is genuine or revoked through a unique verification ID and QR code.

## 3. Problem Statement
Fake certificates and unauthorized modifications can create difficulties for educational institutions and organizations. Manual certificate verification takes time and may lead to errors.

CredCheck provides a simple digital solution to make certificate verification easier and faster.

## 4. Project Objectives
- To develop a digital certificate verification system.
- To generate unique IDs for uploaded certificates.
- To generate QR codes for quick verification.
- To allow administrators to manage certificate records.
- To identify valid and revoked certificates.

## 5. Scope of the Project
The system provides administrator authentication, certificate uploading, QR code generation, public certificate verification, and certificate status management.

## 6. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| CSS | User interface design |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database management |
| JWT | Admin authentication |
| bcryptjs | Password hashing |
| Multer | Certificate file uploads |
| QRCode | QR code generation |

## 7. Main Modules

### Admin Authentication
Allows authorized administrators to log in securely.

### Certificate Management
Allows administrators to upload and manage certificate details.

### QR Code Generation
Generates a unique QR code for each uploaded certificate.

### Certificate Verification
Allows users to verify certificates using a unique verification ID or QR code.

### Status Management
Allows administrators to change certificate status to Valid or Revoked.

## 8. Expected Outcome
CredCheck provides a simple and efficient way to manage and verify certificates digitally. It reduces manual verification effort and helps identify revoked certificates.

## 9. Conclusion
CredCheck demonstrates how MERN stack technologies can be used to develop a digital certificate authenticity verification system.