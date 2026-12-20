# CredCheck – Certificate Authenticity Verification System

## About the Project

CredCheck is a MERN Stack web application developed to verify the authenticity of certificates. It allows administrators to upload certificates, generate unique verification IDs and QR codes, and verify certificates easily.

## Technologies Used

- **Frontend:** React.js, Vite, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs
- **Other Tools:** Multer, QRCode

## Main Features

- Admin Login and Authentication
- Certificate Upload
- Automatic Unique Verification ID Generation
- QR Code Generation
- Certificate Verification
- Certificate Status Management (Valid / Revoked)
- Admin Dashboard

## Project Structure

```text
CredCheck/
├── backend/
│   ├── models/
│   │   ├── Admin.js
│   │   └── Certificate.js
│   ├── uploads/
│   ├── server.js
│   ├── createAdmin.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/maha485/CredCheck.git
cd CredCheck
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_admin_password
JWT_SECRET=your_secret_key
```

Create the admin account:

```bash
node createAdmin.js
```

Start the backend:

```bash
node server.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

## Application Workflow

1. Admin logs in.
2. Admin uploads a certificate.
3. The system generates a unique verification ID and QR code.
4. Users scan the QR code or enter the verification ID.
5. The system displays the certificate verification result.
6. Admin can update the certificate status to Valid or Revoked.

## Purpose

The main purpose of CredCheck is to reduce certificate fraud and make certificate verification simple, fast and reliable.

## Future Improvements

- Deploy the application online.
- Improve certificate security.
- Add advanced verification features.
- Improve admin dashboard functionality.

## Author

Mahalakshmi S.  
B.Tech – Information Technology

## GitHub Repository

https://github.com/maha485/CredCheck
