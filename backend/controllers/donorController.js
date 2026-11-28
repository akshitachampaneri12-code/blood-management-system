import Donor from "../models/Donor.js";

// CREATE DONOR
export const createDonor = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            bloodGroup,
            city,
            age,
            gender
        } = req.body;

        const donor = await Donor.create({
            name,
            email,
            phone,
            bloodGroup,
            city,
            age,
            gender
        });

        res.status(201).json({
            message: "Donor created successfully",
            donor
        });

    } catch (error) {
    console.error("Create donor error:", error);

    res.status(500).json({
        message: "Error creating donor",
        error: error.message
    });
}
};


// GET ALL DONORS
export const getDonors = async (req, res) => {
    try {
        const donors = await Donor.find();

        res.status(200).json({
            message: "Donors fetched successfully",
            donors
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching donors",
            error: error.message
        });
    }
};


// GET DONOR BY ID
export const getDonorById = async (req, res) => {
    try {
        const donor = await Donor.findById(req.params.id);

        if (!donor) {
            return res.status(404).json({
                message: "Donor not found"
            });
        }

        res.status(200).json({
            message: "Donor fetched successfully",
            donor
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching donor",
            error: error.message
        });
    }
};


// UPDATE DONOR
export const updateDonor = async (req, res) => {
    try {
        const donor = await Donor.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!donor) {
            return res.status(404).json({
                message: "Donor not found"
            });
        }

        res.status(200).json({
            message: "Donor updated successfully",
            donor
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating donor",
            error: error.message
        });
    }
};


// DELETE DONOR
export const deleteDonor = async (req, res) => {
    try {
        const donor = await Donor.findByIdAndDelete(req.params.id);

        if (!donor) {
            return res.status(404).json({
                message: "Donor not found"
            });
        }

        res.status(200).json({
            message: "Donor deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting donor",
            error: error.message
        });
    }
};