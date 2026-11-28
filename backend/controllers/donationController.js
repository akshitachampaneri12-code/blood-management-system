import Donation from "../models/donation.js";

// Create Donation
export const createDonation = async (req, res) => {
    try {
        const donation = await Donation.create(req.body);

        res.status(201).json({
            message: "Donation created successfully",
            donation
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating donation",
            error: error.message
        });
    }
};


// Get All Donations
export const getDonations = async (req, res) => {
    try {
        const donations = await Donation.find()
            .populate("donor", "name bloodGroup phone")
            .populate("hospital", "name city");

        res.status(200).json({
            donations
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching donations",
            error: error.message
        });
    }
};


// Get Donation By ID
export const getDonationById = async (req, res) => {
    try {
        const donation = await Donation.findById(req.params.id)
            .populate("donor", "name bloodGroup phone")
            .populate("hospital", "name city");

        if (!donation) {
            return res.status(404).json({
                message: "Donation not found"
            });
        }

        res.status(200).json(donation);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching donation",
            error: error.message
        });
    }
};


// Update Donation
export const updateDonation = async (req, res) => {
    try {
        const donation = await Donation.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!donation) {
            return res.status(404).json({
                message: "Donation not found"
            });
        }

        res.status(200).json({
            message: "Donation updated successfully",
            donation
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating donation",
            error: error.message
        });
    }
};


// Delete Donation
export const deleteDonation = async (req, res) => {
    try {
        const donation = await Donation.findByIdAndDelete(
            req.params.id
        );

        if (!donation) {
            return res.status(404).json({
                message: "Donation not found"
            });
        }

        res.status(200).json({
            message: "Donation deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting donation",
            error: error.message
        });
    }
};