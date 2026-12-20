
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");

dotenv.config();

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const username = process.env.ADMIN_USERNAME;
        const password = process.env.ADMIN_PASSWORD;

        if (!username || !password) {
            throw new Error("Admin credentials missing in .env");
        }

        const existingAdmin = await Admin.findOne();

        const hashedPassword = await bcrypt.hash(password, 12);

        if (existingAdmin) {
            existingAdmin.username = username;
            existingAdmin.password = hashedPassword;

            await existingAdmin.save();

            console.log("Admin account updated successfully!");
        } else {
            await Admin.create({
                username,
                password: hashedPassword
            });

            console.log("Admin account created successfully!");
        }

    } catch (error) {
        console.error("Admin creation failed:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
