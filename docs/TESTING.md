# CredCheck – Testing Documentation

## 1. Introduction

Testing is performed to check whether the CredCheck application works correctly and meets its main requirements.

## 2. Testing Environment

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js and Express.js |
| Database | MongoDB |
| Browser | Google Chrome |
| Development Environment | Visual Studio Code |

## 3. Functional Testing

| Test Case | Expected Result |
|---|---|
| Admin login with valid credentials | Dashboard should open |
| Admin login with invalid credentials | Error message should appear |
| Upload a certificate | Certificate should be saved |
| Generate verification ID | Unique ID should be created |
| Generate QR code | QR code should be displayed |
| Verify a valid certificate | Valid status should appear |
| Verify a revoked certificate | Revoked status should appear |
| Access protected API without token | Access should be denied |

## 4. Testing Results

The main application features were tested during development.

- Administrator login was tested.
- Certificate upload was tested.
- Unique verification ID generation was tested.
- QR code generation was tested.
- Certificate verification was tested.
- Valid and Revoked status updates were tested.

## 5. Conclusion

Testing helps ensure that the main features of CredCheck work as expected and provides a reliable certificate verification process.