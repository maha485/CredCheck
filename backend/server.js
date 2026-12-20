
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Scan = require("./models/Scan");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CredCheck Backend is running!"
    });
});

// Test API
app.get("/api/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Test API Working!"
    });
});

// Website URL Check API
app.post("/api/check", async (req, res) => {
    const { url } = req.body;

    if (!url || typeof url !== "string" || !url.trim()) {
        return res.status(400).json({
            success: false,
            message: "Please enter a website URL."
        });
    }

    let enteredUrl;
    let website;

    try {
        enteredUrl = url.trim();

        if (!/^https?:\/\//i.test(enteredUrl)) {
            enteredUrl = "https://" + enteredUrl;
        }

        website = new URL(enteredUrl);

        if (
            !["http:", "https:"].includes(website.protocol) ||
            !website.hostname.includes(".")
        ) {
            throw new Error("Invalid URL");
        }

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid website URL."
        });
    }

    const warnings = [];

    if (website.protocol !== "https:") {
        warnings.push("This website does not use HTTPS.");
    }

    const suspiciousWords = [
        "login-verify",
        "free-gift",
        "claim-prize",
        "account-update",
        "secure-login"
    ];

    if (
        suspiciousWords.some(word =>
            website.hostname.toLowerCase().includes(word)
        )
    ) {
        warnings.push("Suspicious words found in the domain name.");
    }

    if (website.hostname.split(".").length > 4) {
        warnings.push("The domain contains many subdomains.");
    }

    const result = {
        safe: warnings.length === 0,
        message: warnings.length === 0
            ? "No Basic Warning Detected"
            : "Potential Warning Detected",
        warnings
    };

    try {
        const savedScan = await Scan.create({
            url: enteredUrl,
            safe: result.safe,
            message: result.message,
            warnings: result.warnings
        });

        return res.status(200).json({
            success: true,
            ...result,
            scanId: savedScan._id
        });

    } catch (error) {
        console.error("Scan Save Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to save scan result."
        });
    }
});

// Get Scan History API
app.get("/api/history", async (req, res) => {
    try {
        const history = await Scan.find()
            .sort({ scannedAt: -1 })
            .limit(20);

        return res.status(200).json({
            success: true,
            count: history.length,
            history
        });

    } catch (error) {
        console.error("History Fetch Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch scan history."
        });
    }
});

// MongoDB Connection and Server Start
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        process.exit(1);
    }
}

startServer();
