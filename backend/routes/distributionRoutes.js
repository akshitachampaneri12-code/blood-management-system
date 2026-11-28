import express from "express";

import {
    createDistribution,
    getDistributions,
    getDistributionById,
    updateDistribution,
    deleteDistribution
} from "../controllers/distributionController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create distribution
router.post("/", protect, createDistribution);

// Get all distributions
router.get("/", protect, getDistributions);

// Get distribution by ID
router.get("/:id", protect, getDistributionById);

// Update distribution
router.put("/:id", protect, updateDistribution);

// Delete distribution
router.delete("/:id", protect, deleteDistribution);

export default router;