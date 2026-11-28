import express from "express";

import {
    createBloodStock,
    getBloodStocks,
    getBloodStockById,
    updateBloodStock,
    deleteBloodStock
} from "../controllers/bloodStockController.js";

const router = express.Router();

router.post("/", createBloodStock);

router.get("/", getBloodStocks);

router.get("/:id", getBloodStockById);

router.put("/:id", updateBloodStock);

router.delete("/:id", deleteBloodStock);

export default router;