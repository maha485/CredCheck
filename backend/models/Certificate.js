
const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
    {
        certificateId: {
            type: String,
            required: true,
            unique: true
        },

        studentName: {
            type: String,
            required: true,
            trim: true
        },

        certificateName: {
            type: String,
            required: true,
            trim: true
        },

        institution: {
            type: String,
            required: true,
            trim: true
        },

        issueDate: {
            type: Date,
            required: true
        },

        filePath: {
            type: String,
            required: true
        },

        qrCode: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: ["Valid", "Revoked"],
            default: "Valid"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Certificate", certificateSchema);
