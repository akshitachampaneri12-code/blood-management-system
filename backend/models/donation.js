import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
    {
        donor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Donor",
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

        donationDate: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

const Donation = mongoose.model("Donation", donationSchema);

export default Donation;