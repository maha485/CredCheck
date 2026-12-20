# CredCheck – Website Credibility Checker

CredCheck is a MERN stack web application that checks website URLs for basic suspicious patterns and displays potential warnings before users visit them.

## Features

- Website URL validation
- HTTPS security check
- Suspicious keyword detection in domain names
- Subdomain pattern checking
- Scan result display
- Scan history stored in MongoDB
- Responsive user interface

## Technologies Used

**Frontend**
- React.js
- Vite
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
CredCheck/
├── backend/
│   ├── models/
│   │   └── Scan.js
│   ├── server.js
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

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| POST | `/api/check` | Check a website URL |
| GET | `/api/history` | Retrieve scan history |

## CodeZero AI Usage

CodeZero AI was used as a development assistant during the project.

### Activity 1 – Backend Code Explanation
- Understood Express API routes and MongoDB integration.
- Reviewed URL validation and scan history logic.
- Verified the existing backend files.

### Activity 2 – Backend Code Review
- Reviewed backend readability and error handling.
- Identified possible improvements in URL validation and API security.

### Activity 3 – Frontend Code Review
- Reviewed React components and CSS.
- Identified improvements in validation, accessibility, and error messages.

### Activity 4 – Testing Checklist
- Generated test scenarios for URL validation, API responses, database history, and UI behavior.
- Used the checklist to guide manual verification.

### Activity 5 – Project Structure and Code Quality Review
- Reviewed folder organization and naming conventions.
- Identified improvements for maintainability, security, and testing.

**Note:** CodeZero AI assisted with explanations, reviews, and testing suggestions. No project files were modified by these review activities.

## Limitations

- CredCheck uses basic heuristic checks.
- It does not connect to a real-time phishing or malware database.
- It does not guarantee that a website is safe or malicious.
- Results should be treated as preliminary warnings only.

## Future Improvements

- Integration with trusted website reputation APIs.
- Improved URL and domain validation.
- Rate limiting and stronger API security.
- Automated backend testing.
- Pagination for scan history.

## Author

Mahalakshmi S.  
B.Tech – Information Technology

## GitHub Repository

https://github.com/maha485/CredCheck
