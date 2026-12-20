
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const QRCode = require("qrcode");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Certificate = require("./models/Certificate");
const Admin = require("./models/Admin");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Admin Authentication Middleware
const verifyAdmin = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Admin login required."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        req.admin = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired login session."
        });
    }
};

// Admin Login API
app.post("/api/admin/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Enter username and password."
            });
        }

        const admin = await Admin.findOne({ username });

        if (!admin || !(await bcrypt.compare(password, admin.password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password."
            });
        }

        const token = jwt.sign(
            { id: admin._id, username: admin.username },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        res.json({
            success: true,
            message: "Admin login successful!",
            token
        });

    } catch (error) {
        console.error("Admin Login Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to login."
        });
    }
});

// Upload folder
const uploadFolder = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder, { recursive: true });
}

// Serve uploaded files
app.use("/uploads", express.static(uploadFolder));

// Multer Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadFolder);
    },
    filename: (req, file, cb) => {
        const uniqueName = crypto.randomUUID();
        const extension = path.extname(file.originalname).toLowerCase();
        cb(null, `${uniqueName}${extension}`);
    }
});

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = [".pdf", ".png", ".jpg", ".jpeg"];
        const extension = path.extname(file.originalname).toLowerCase();

        if (allowedTypes.includes(extension)) {
            cb(null, true);
        } else {
            cb(new Error("Only PDF, PNG, JPG and JPEG files are allowed."));
        }
    }
});

// Health Check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "CredCheck Certificate Verification Backend is running!"
    });
});

// Upload Certificate (Admin Only)
app.post(
    "/api/certificates/upload",
    verifyAdmin,
    upload.single("certificate"),
    async (req, res) => {
        try {
            const {
                studentName,
                certificateName,
                institution,
                issueDate
            } = req.body;

            if (!studentName || !certificateName || !institution || !issueDate || !req.file) {
                if (req.file) fs.unlinkSync(req.file.path);

                return res.status(400).json({
                    success: false,
                    message: "Please provide all certificate details and upload a file."
                });
            }

            const certificateId = `CC-${crypto.randomBytes(6).toString("hex").toUpperCase()}`;

            const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
            const verificationUrl = `${frontendUrl}/verify/${certificateId}`;

            const qrCode = await QRCode.toDataURL(verificationUrl);

            const certificate = await Certificate.create({
                certificateId,
                studentName,
                certificateName,
                institution,
                issueDate,
                filePath: `/uploads/${req.file.filename}`,
                qrCode,
                status: "Valid"
            });

            res.status(201).json({
                success: true,
                message: "Certificate uploaded successfully!",
                certificate
            });

        } catch (error) {
            console.error("Certificate Upload Error:", error.message);

            if (req.file && fs.existsSync(req.file.path)) {
                fs.unlinkSync(req.file.path);
            }

            res.status(500).json({
                success: false,
                message: "Unable to upload certificate."
            });
        }
    }
);

// Public Certificate Verification
app.get("/api/certificates/verify/:certificateId", async (req, res) => {
    try {
        const certificate = await Certificate.findOne({
            certificateId: req.params.certificateId
        }).select("-qrCode");

        if (!certificate) {
            return res.status(404).json({
                success: false,
                message: "Certificate not found. It may be invalid."
            });
        }

        res.json({
            success: true,
            message: certificate.status === "Valid"
                ? "Certificate is valid."
                : "Certificate has been revoked.",
            certificate
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to verify certificate."
        });
    }
});

// Get All Certificates (Admin Only)
app.get("/api/certificates", verifyAdmin, async (req, res) => {
    try {
        const certificates = await Certificate.find()
            .select("-qrCode")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: certificates.length,
            certificates
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch certificates."
        });
    }
});

// Update Certificate Status (Admin Only)
app.patch(
    "/api/certificates/:certificateId/status",
    verifyAdmin,
    async (req, res) => {
        try {
            const { status } = req.body;

            if (!["Valid", "Revoked"].includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Status must be Valid or Revoked."
                });
            }

            const certificate = await Certificate.findOneAndUpdate(
                { certificateId: req.params.certificateId },
                { status },
                { new: true, runValidators: true }
            ).select("-qrCode");

            if (!certificate) {
                return res.status(404).json({
                    success: false,
                    message: "Certificate not found."
                });
            }

            res.json({
                success: true,
                message: "Certificate status updated successfully.",
                certificate
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Unable to update certificate status."
            });
        }
    }
);

// Handle Upload Errors
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError || err.message.includes("Only PDF")) {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    console.error("Server Error:", err.message);

    res.status(500).json({
        success: false,
        message: "Something went wrong."
    });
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
