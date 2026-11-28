import "dotenv/config";
import express from "express";
import cors from "cors";

import { protect } from "./middleware/authMiddleware.js";
import { authorizeRoles } from "./middleware/roleMiddleware.js";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import donorRoutes from "./routes/donorRoutes.js";
import hospitalRoutes from "./routes/hospitalRoutes.js";
import bloodStockRoutes from "./routes/bloodStockRoutes.js";
import donationRoutes from "./routes/donationRoutes.js";
import bloodRequestRoutes from "./routes/bloodRequestRoutes.js";
import distributionRoutes from "./routes/distributionRoutes.js";
import chatbotRoutes from "./routes/chatbotRoutes.js";
//dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.get("/api/test-protected", protect, (req, res) => {
    res.status(200).json({
        message: "You are authorized!",
        user: req.user
    });
});

app.get(
    "/api/admin-test",
    protect,
    authorizeRoles("Admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin!"
        });
    }
);
// Connect MongoDB
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/donors", donorRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/blood-stock", bloodStockRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/blood-requests", bloodRequestRoutes);
app.use("/api/distributions", distributionRoutes);
app.use("/api/chatbot", chatbotRoutes);

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Blood Management System API is running"
    });
});

// Server
const PORT = process.env.PORT || 50000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});