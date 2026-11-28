import express from "express";

import {
    createDonor,
    getDonors,
    getDonorById,
    updateDonor,
    deleteDonor
} from "../controllers/donorController.js";

const router = express.Router();

// POST - Create donor
router.post("/", createDonor);

// GET - Get all donors
router.get("/", getDonors);

// GET - Get donor by ID
router.get("/:id", getDonorById);

// PUT - Update donor
router.put("/:id", updateDonor);

// DELETE - Delete donor
router.delete("/:id", deleteDonor);

export default router;