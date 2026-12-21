# CredCheck – Database Design

## 1. Introduction

CredCheck uses MongoDB as its database to store administrator details and certificate information. Mongoose is used to define schemas and interact with the database.

## 2. Database Collections

The project uses the following main collections:

### Admin Collection

Stores administrator login information.

| Field | Description |
|---|---|
| username | Administrator username |
| password | Hashed administrator password |

### Certificate Collection

Stores uploaded certificate information.

| Field | Description |
|---|---|
| studentName | Name of the certificate holder |
| certificateName | Name or title of the certificate |
| verificationId | Unique certificate verification ID |
| filePath | Uploaded certificate file location |
| qrCode | Generated QR code information |
| status | Certificate status (Valid or Revoked) |

*Note: The exact fields depend on the Mongoose schemas implemented in the project.*

## 3. Database Operations

- **Create:** Stores administrator and certificate records.
- **Read:** Retrieves certificate details for the dashboard and verification.
- **Update:** Changes certificate status when required.
- **Verify:** Checks certificate details using the unique verification ID.

## 4. Data Security

- Administrator passwords are hashed using bcryptjs.
- MongoDB connection details are stored in environment variables.
- Administrator routes are protected using JWT authentication.

## 5. Conclusion

The MongoDB database helps CredCheck store and manage certificate records efficiently. It supports certificate uploads, status updates, and authenticity verification.