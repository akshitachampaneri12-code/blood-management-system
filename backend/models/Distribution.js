import mongoose from "mongoose";

const distributionSchema = new mongoose.Schema(
    {
        bloodRequest: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "BloodRequest",
            required: true
        },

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

        distributionDate: {
            type: Date,
            default: Date.now
        },

        status: {
            type: String,
            enum: ["Pending", "Distributed"],
            default: "Pending"
        }
    },
    { timestamps: true }
);

const Distribution = mongoose.model("Distribution", distributionSchema);

export default Distribution;