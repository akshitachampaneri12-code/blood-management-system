import BloodRequest from "../models/bloodrequest.js";

// CREATE BLOOD REQUEST
export const createBloodRequest = async (req, res) => {
    try {
        const {
            hospital,
            bloodGroup,
            units,
            patientName,
            requestDate,
            status
        } = req.body;

        const bloodRequest = await BloodRequest.create({
            hospital,
            bloodGroup,
            units,
            patientName,
            requestDate,
            status
        });

        res.status(201).json({
            message: "Blood request created successfully",
            bloodRequest
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating blood request",
            error: error.message
        });
    }
};


// GET ALL BLOOD REQUESTS
export const getBloodRequests = async (req, res) => {
    try {
        const bloodRequests = await BloodRequest.find()
            .populate("hospital");

        res.status(200).json({
            message: "Blood requests fetched successfully",
            bloodRequests
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching blood requests",
            error: error.message
        });
    }
};


// GET BLOOD REQUEST BY ID
export const getBloodRequestById = async (req, res) => {
    try {
        const bloodRequest = await BloodRequest.findById(req.params.id)
            .populate("hospital");

        if (!bloodRequest) {
            return res.status(404).json({
                message: "Blood request not found"
            });
        }

        res.status(200).json({
            message: "Blood request fetched successfully",
            bloodRequest
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching blood request",
            error: error.message
        });
    }
};


// UPDATE BLOOD REQUEST
export const updateBloodRequest = async (req, res) => {
    try {
        const bloodRequest = await BloodRequest.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!bloodRequest) {
            return res.status(404).json({
                message: "Blood request not found"
            });
        }

        res.status(200).json({
            message: "Blood request updated successfully",
            bloodRequest
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating blood request",
            error: error.message
        });
    }
};


// DELETE BLOOD REQUEST
export const deleteBloodRequest = async (req, res) => {
    try {
        const bloodRequest = await BloodRequest.findByIdAndDelete(
            req.params.id
        );

        if (!bloodRequest) {
            return res.status(404).json({
                message: "Blood request not found"
            });
        }

        res.status(200).json({
            message: "Blood request deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting blood request",
            error: error.message
        });
    }
};