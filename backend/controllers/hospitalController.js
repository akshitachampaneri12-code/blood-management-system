import Hospital from "../models/Hospital.js";

// CREATE HOSPITAL
export const createHospital = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            address,
            city,
            registrationNumber
        } = req.body;

        const hospital = await Hospital.create({
            name,
            email,
            phone,
            address,
            city,
            registrationNumber
        });

        res.status(201).json({
            message: "Hospital created successfully",
            hospital
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating hospital",
            error: error.message
        });
    }
};


// GET ALL HOSPITALS
export const getHospitals = async (req, res) => {
    try {
        const hospitals = await Hospital.find();

        res.status(200).json({
            message: "Hospitals fetched successfully",
            hospitals
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching hospitals",
            error: error.message
        });
    }
};


// GET HOSPITAL BY ID
export const getHospitalById = async (req, res) => {
    try {
        const hospital = await Hospital.findById(req.params.id);

        if (!hospital) {
            return res.status(404).json({
                message: "Hospital not found"
            });
        }

        res.status(200).json({
            message: "Hospital fetched successfully",
            hospital
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching hospital",
            error: error.message
        });
    }
};


// UPDATE HOSPITAL
export const updateHospital = async (req, res) => {
    try {
        const hospital = await Hospital.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!hospital) {
            return res.status(404).json({
                message: "Hospital not found"
            });
        }

        res.status(200).json({
            message: "Hospital updated successfully",
            hospital
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating hospital",
            error: error.message
        });
    }
};


// DELETE HOSPITAL
export const deleteHospital = async (req, res) => {
    try {
        const hospital = await Hospital.findByIdAndDelete(
            req.params.id
        );

        if (!hospital) {
            return res.status(404).json({
                message: "Hospital not found"
            });
        }

        res.status(200).json({
            message: "Hospital deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting hospital",
            error: error.message
        });
    }
};