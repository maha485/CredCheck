
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  async function fetchHistory() {
    setHistoryLoading(true);

    try {
      const response = await fetch(`${API_URL}/history`);
      const data = await response.json();

      if (response.ok && data.success) {
        setHistory(data.history || []);
      }
    } catch (error) {
      console.error("History Error:", error);
    } finally {
      setHistoryLoading(false);
    }
  }

  useEffect(() => {
    fetchHistory();
  }, []);

  async function checkWebsite(event) {
    event.preventDefault();

    if (!url.trim()) {
      setResult({
        safe: false,
        message: "Please enter a website URL.",
        warnings: [],
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/check`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        setResult({
          safe: false,
          message: data.message || "Unable to check this website.",
          warnings: [],
        });
        return;
      }

      setResult({
        safe: data.safe,
        message: data.message,
        warnings: data.warnings || [],
      });

      await fetchHistory();

    } catch (error) {
      setResult({
        safe: false,
        message: "Unable to connect to the server.",
        warnings: [],
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2>CredCheck</h2>
        <span>Digital Trust Checker</span>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <p className="tagline">YOUR ONLINE SAFETY MATTERS</p>

          <h1>
            Check Before
            <br />
            You <span>Trust.</span>
          </h1>

          <p className="description">
            Check website URLs for basic suspicious patterns
            before you visit them.
          </p>

          <form onSubmit={checkWebsite} className="url-form">
            <input
              type="text"
              placeholder="Enter website URL..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Checking..." : "Check Website"}
            </button>
          </form>

          {result && (
            <div className={`result ${result.safe ? "safe" : "warning"}`}>
              <h3>{result.message}</h3>

              {result.warnings.length > 0 && (
                <ul>
                  {result.warnings.map((warning, index) => (
                    <li key={index}>{warning}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <p className="disclaimer">
            Note: This is a basic heuristic check, not a guarantee
            that a website is safe or malicious.
          </p>
        </div>
      </main>

      <section className="history-section">
        <div className="history-heading">
          <div>
            <p className="tagline">YOUR ACTIVITY</p>
            <h2>Scan History</h2>
            <p>Recently checked website URLs.</p>
          </div>

          <button
            className="refresh-btn"
            onClick={fetchHistory}
            disabled={historyLoading}
          >
            {historyLoading ? "Loading..." : "Refresh History"}
          </button>
        </div>

        <div className="history-list">
          {history.length === 0 ? (
            <p className="empty-history">
              No scan history available yet.
            </p>
          ) : (
            history.map((item) => (
              <div className="history-card" key={item._id}>
                <div className="history-info">
                  <h3>{item.url}</h3>
                  <p>
                    {item.scannedAt
                      ? new Date(item.scannedAt).toLocaleString()
                      : "Date unavailable"}
                  </p>

                  {item.warnings?.length > 0 && (
                    <ul>
                      {item.warnings.map((warning, index) => (
                        <li key={index}>{warning}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <span className={`history-status ${item.safe ? "safe" : "warning"}`}>
                  {item.safe ? "No Basic Warning" : "Warning"}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
