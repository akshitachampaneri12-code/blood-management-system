import BloodStock from "../models/BloodStock.js";

// CREATE BLOOD STOCK
export const createBloodStock = async (req, res) => {
    try {
        const { bloodGroup, units, hospital } = req.body;

        const bloodStock = await BloodStock.create({
            bloodGroup,
            units,
            hospital
        });

        res.status(201).json({
            message: "Blood stock created successfully",
            bloodStock
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating blood stock",
            error: error.message
        });
    }
};


// GET ALL BLOOD STOCK
export const getBloodStocks = async (req, res) => {
    try {
        const bloodStocks = await BloodStock.find()
            .populate("hospital");

        res.status(200).json({
            message: "Blood stocks fetched successfully",
            bloodStocks
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching blood stocks",
            error: error.message
        });
    }
};


// GET BLOOD STOCK BY ID
export const getBloodStockById = async (req, res) => {
    try {
        const bloodStock = await BloodStock.findById(req.params.id)
            .populate("hospital");

        if (!bloodStock) {
            return res.status(404).json({
                message: "Blood stock not found"
            });
        }

        res.status(200).json({
            message: "Blood stock fetched successfully",
            bloodStock
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching blood stock",
            error: error.message
        });
    }
};


// UPDATE BLOOD STOCK
export const updateBloodStock = async (req, res) => {
    try {
        const bloodStock = await BloodStock.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!bloodStock) {
            return res.status(404).json({
                message: "Blood stock not found"
            });
        }

        res.status(200).json({
            message: "Blood stock updated successfully",
            bloodStock
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating blood stock",
            error: error.message
        });
    }
};


// DELETE BLOOD STOCK
export const deleteBloodStock = async (req, res) => {
    try {
        const bloodStock = await BloodStock.findByIdAndDelete(
            req.params.id
        );

        if (!bloodStock) {
            return res.status(404).json({
                message: "Blood stock not found"
            });
        }

        res.status(200).json({
            message: "Blood stock deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting blood stock",
            error: error.message
        });
    }
};