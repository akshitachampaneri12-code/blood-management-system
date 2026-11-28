import express from "express";

import {
    createBloodRequest,
    getBloodRequests,
    getBloodRequestById,
    updateBloodRequest,
    deleteBloodRequest
} from "../controllers/bloodRequestController.js";

const router = express.Router();

router.post("/", createBloodRequest);

router.get("/", getBloodRequests);

router.get("/:id", getBloodRequestById);

router.put("/:id", updateBloodRequest);

router.delete("/:id", deleteBloodRequest);

export default router;