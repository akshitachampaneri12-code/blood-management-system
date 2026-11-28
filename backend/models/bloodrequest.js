import mongoose from "mongoose";

const bloodRequestSchema = new mongoose.Schema(
    {
        hospital: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Hospital",
            required: true
        },

        bloodGroup: {
            type: String,
            required: true
        },

        units: {
            type: Number,
            required: true,
            min: 1
        },

        reason: {
            type: String
        },

        status: {
            type: String,
            enum: ["Pending", "Approved", "Rejected", "Fulfilled"],
            default: "Pending"
        },

        requestDate: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

const BloodRequest = mongoose.model("BloodRequest", bloodRequestSchema);

export default BloodRequest;