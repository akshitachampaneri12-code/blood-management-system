import mongoose from "mongoose";

const bloodStockSchema = new mongoose.Schema(
    {
        bloodGroup: {
            type: String,
            required: true
        },

        units: {
            type: Number,
            required: true,
            min: 0
        },

        hospital: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Hospital",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const BloodStock = mongoose.model("BloodStock", bloodStockSchema);

export default BloodStock;