const mongoose = require("mongoose");

const scanSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true
    },

    safe: {
        type: Boolean,
        required: true
    },

    message: {
        type: String,
        required: true
    },

    warnings: {
        type: [String],
        default: []
    },

    scannedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Scan", scanSchema);