import Distribution from "../models/Distribution.js";

// Create Distribution
export const createDistribution = async (req, res) => {
    try {
        const {
            bloodRequest,
            hospital,
            bloodGroup,
            units
        } = req.body;

        const distribution = await Distribution.create({
            bloodRequest,
            hospital,
            bloodGroup,
            units
        });

        res.status(201).json({
            message: "Blood distributed successfully",
            distribution
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating distribution",
            error: error.message
        });
    }
};


// Get All Distributions
export const getDistributions = async (req, res) => {
    try {
        const distributions = await Distribution.find()
            .populate("bloodRequest")
            .populate("hospital", "name city");

        res.status(200).json(distributions);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching distributions",
            error: error.message
        });
    }
};


// Get Distribution By ID
export const getDistributionById = async (req, res) => {
    try {
        const distribution = await Distribution.findById(req.params.id)
            .populate("bloodRequest")
            .populate("hospital", "name city");

        if (!distribution) {
            return res.status(404).json({
                message: "Distribution not found"
            });
        }

        res.status(200).json(distribution);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching distribution",
            error: error.message
        });
    }
};


// Update Distribution
export const updateDistribution = async (req, res) => {
    try {
        const distribution = await Distribution.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!distribution) {
            return res.status(404).json({
                message: "Distribution not found"
            });
        }

        res.status(200).json({
            message: "Distribution updated successfully",
            distribution
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating distribution",
            error: error.message
        });
    }
};


// Delete Distribution
export const deleteDistribution = async (req, res) => {
    try {
        const distribution = await Distribution.findByIdAndDelete(
            req.params.id
        );

        if (!distribution) {
            return res.status(404).json({
                message: "Distribution not found"
            });
        }

        res.status(200).json({
            message: "Distribution deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting distribution",
            error: error.message
        });
    }
};