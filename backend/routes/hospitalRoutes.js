import express from "express";

import {
    createHospital,
    getHospitals,
    getHospitalById,
    updateHospital,
    deleteHospital
} from "../controllers/hospitalController.js";

const router = express.Router();

// CREATE HOSPITAL
router.post("/", createHospital);

// GET ALL HOSPITALS
router.get("/", getHospitals);

// GET HOSPITAL BY ID
router.get("/:id", getHospitalById);

// UPDATE HOSPITAL
router.put("/:id", updateHospital);

// DELETE HOSPITAL
router.delete("/:id", deleteHospital);

export default router;