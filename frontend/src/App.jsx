
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const certificateId = window.location.pathname.startsWith("/verify/")
    ? window.location.pathname.split("/").pop()
    : null;

  const [token, setToken] = useState(
    localStorage.getItem("credcheck_admin_token") || ""
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [form, setForm] = useState({
    studentName: "",
    certificateName: "",
    institution: "",
    issueDate: ""
  });

  const [file, setFile] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);

  // Clear expired login session
  const logout = () => {
    localStorage.removeItem("credcheck_admin_token");
    setToken("");
    setCertificates([]);
    setResult(null);
    setMessage("You have logged out successfully.");
  };

  // Admin Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("credcheck_admin_token", data.token);
        setToken(data.token);
        setUsername("");
        setPassword("");
        setMessage("Admin login successful!");
      } else {
        setMessage(data.message || "Login failed.");
      }
    } catch {
      setMessage("Unable to connect to backend.");
    } finally {
      setLoginLoading(false);
    }
  };

  // Fetch Certificates (Admin Only)
  const fetchCertificates = async () => {
    if (!token) return;

    try {
      const response = await fetch(`${API}/certificates`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.status === 401) {
        logout();
        setMessage("Session expired. Please login again.");
        return;
      }

      if (data.success) {
        setCertificates(data.certificates);
      } else {
        setMessage(data.message || "Unable to fetch certificates.");
      }
    } catch {
      setMessage("Unable to connect to backend.");
    }
  };

  // Public Certificate Verification
  const verifyCertificate = async () => {
    try {
      const response = await fetch(
        `${API}/certificates/verify/${certificateId}`
      );

      const data = await response.json();
      setResult(data);
    } catch {
      setResult({
        success: false,
        message: "Unable to connect to server."
      });
    }
  };

  useEffect(() => {
    if (certificateId) {
      verifyCertificate();
    } else if (token) {
      fetchCertificates();
    }
  }, [certificateId, token]);

  // Upload Certificate (Admin Only)
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a certificate file.");
      return;
    }

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    formData.append("certificate", file);

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API}/certificates/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (response.status === 401) {
        logout();
        setMessage("Session expired. Please login again.");
        return;
      }

      if (data.success) {
        setMessage("Certificate uploaded successfully!");
        setResult(data);

        setForm({
          studentName: "",
          certificateName: "",
          institution: "",
          issueDate: ""
        });

        setFile(null);
        e.target.reset();
        fetchCertificates();
      } else {
        setMessage(data.message || "Upload failed.");
      }
    } catch {
      setMessage("Backend connection failed.");
    } finally {
      setLoading(false);
    }
  };

  // Update Certificate Status (Admin Only)
  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `${API}/certificates/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        logout();
        setMessage("Session expired. Please login again.");
        return;
      }

      if (data.success) {
        fetchCertificates();
        setMessage("Certificate status updated.");
      } else {
        setMessage(data.message || "Unable to update status.");
      }
    } catch {
      setMessage("Unable to update certificate.");
    }
  };

  // Public Verification Page
  if (certificateId) {
    return (
      <div className="app">
        <nav className="navbar">
          <h2>CredCheck</h2>
          <span>Certificate Verification</span>
        </nav>

        <main className="verify-container">
          <div className="verify-card">
            <h1>Certificate Verification</h1>
            <p>Verification ID: {certificateId}</p>

            {!result ? (
              <p>Checking certificate...</p>
            ) : (
              <>
                <div
                  className={`status ${
                    result.success &&
                    result.certificate?.status === "Valid"
                      ? "valid"
                      : "invalid"
                  }`}
                >
                  {result.message}
                </div>

                {result.certificate && (
                  <div className="certificate-details">
                    <p>
                      <strong>Student:</strong>{" "}
                      {result.certificate.studentName}
                    </p>

                    <p>
                      <strong>Certificate:</strong>{" "}
                      {result.certificate.certificateName}
                    </p>

                    <p>
                      <strong>Institution:</strong>{" "}
                      {result.certificate.institution}
                    </p>

                    <p>
                      <strong>Issue Date:</strong>{" "}
                      {new Date(
                        result.certificate.issueDate
                      ).toLocaleDateString()}
                    </p>

                    <p>
                      <strong>Status:</strong>{" "}
                      {result.certificate.status}
                    </p>
                  </div>
                )}
              </>
            )}

            <a href="/" className="back-link">
              Back to CredCheck
            </a>
          </div>
        </main>
      </div>
    );
  }

  // Admin Login Page
  if (!token) {
    return (
      <div className="app">
        <nav className="navbar">
          <h2>CredCheck</h2>
          <span>Admin Portal</span>
        </nav>

        <header className="hero">
          <p className="eyebrow">DIGITAL TRUST PLATFORM</p>
          <h1>Welcome Back.</h1>
          <p>Login to manage and verify certificates securely.</p>
        </header>

        <main className="main-content">
          <section className="upload-card">
            <h2>Admin Login</h2>
            <p className="section-description">
              Enter your admin credentials to continue.
            </p>

            <form onSubmit={handleLogin}>
              <label>Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
              />

              <label>Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
              />

              <button type="submit" disabled={loginLoading}>
                {loginLoading ? "Logging in..." : "Login"}
              </button>
            </form>

            {message && <p className="message">{message}</p>}
          </section>
        </main>

        <footer>
          © 2026 CredCheck | Certificate Authenticity Verification System
        </footer>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="app">
      <nav className="navbar">
        <h2>CredCheck</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span>Admin Dashboard</span>
          <button className="refresh-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </nav>

      <header className="hero">
        <p className="eyebrow">DIGITAL TRUST PLATFORM</p>
        <h1>Verify Every Certificate.</h1>
        <p>
          Upload, manage and verify certificates with unique IDs and QR codes.
        </p>
      </header>

      <main className="main-content">
        <section className="upload-card">
          <h2>Upload New Certificate</h2>
          <p className="section-description">
            Enter certificate details below.
          </p>

          <form onSubmit={handleUpload}>
            <label>Student Name</label>
            <input
              required
              value={form.studentName}
              onChange={(e) =>
                setForm({ ...form, studentName: e.target.value })
              }
              placeholder="Enter student name"
            />

            <label>Certificate Name</label>
            <input
              required
              value={form.certificateName}
              onChange={(e) =>
                setForm({ ...form, certificateName: e.target.value })
              }
              placeholder="Enter certificate name"
            />

            <label>Institution</label>
            <input
              required
              value={form.institution}
              onChange={(e) =>
                setForm({ ...form, institution: e.target.value })
              }
              placeholder="Enter institution name"
            />

            <label>Issue Date</label>
            <input
              type="date"
              required
              value={form.issueDate}
              onChange={(e) =>
                setForm({ ...form, issueDate: e.target.value })
              }
            />

            <label>Certificate File (PDF, PNG, JPG)</label>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              required
              onChange={(e) => setFile(e.target.files[0])}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Uploading..." : "Upload Certificate"}
            </button>
          </form>

          {message && <p className="message">{message}</p>}

          {result?.certificate && (
            <div className="qr-result">
              <h3>Certificate Created Successfully!</h3>

              <p>
                <strong>Verification ID:</strong>{" "}
                {result.certificate.certificateId}
              </p>

              <img
                src={result.certificate.qrCode}
                alt="Certificate QR Code"
              />

              <p>Scan this QR code to verify the certificate.</p>

              <a
                href={`/verify/${result.certificate.certificateId}`}
                target="_blank"
                rel="noreferrer"
              >
                Open Verification Page
              </a>
            </div>
          )}
        </section>

        <section className="dashboard">
          <div className="dashboard-heading">
            <div>
              <h2>Certificate Dashboard</h2>
              <p className="section-description">
                Manage uploaded certificates.
              </p>
            </div>

            <button className="refresh-btn" onClick={fetchCertificates}>
              Refresh
            </button>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>Total Certificates</span>
              <h2>{certificates.length}</h2>
            </div>

            <div className="stat-card">
              <span>Valid</span>
              <h2>
                {certificates.filter((c) => c.status === "Valid").length}
              </h2>
            </div>

            <div className="stat-card">
              <span>Revoked</span>
              <h2>
                {certificates.filter((c) => c.status === "Revoked").length}
              </h2>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Certificate</th>
                  <th>Verification ID</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {certificates.length === 0 ? (
                  <tr>
                    <td colSpan="5">No certificates uploaded yet.</td>
                  </tr>
                ) : (
                  certificates.map((cert) => (
                    <tr key={cert._id}>
                      <td>{cert.studentName}</td>
                      <td>{cert.certificateName}</td>
                      <td>{cert.certificateId}</td>

                      <td>
                        <span
                          className={`table-status ${cert.status.toLowerCase()}`}
                        >
                          {cert.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="status-btn"
                          onClick={() =>
                            updateStatus(
                              cert.certificateId,
                              cert.status === "Valid" ? "Revoked" : "Valid"
                            )
                          }
                        >
                          {cert.status === "Valid" ? "Revoke" : "Restore"}
                        </button>

                        <a
                          className="verify-link"
                          href={`/verify/${cert.certificateId}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Verify
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer>
        © 2026 CredCheck | Certificate Authenticity Verification System
      </footer>
    </div>
  );
}

export default App;
