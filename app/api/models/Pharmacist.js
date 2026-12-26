
import mongoose from "mongoose";

const PharmacistSchema = new mongoose.Schema(
    {
        storeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        name: {
            type: String,
            required: true,
            trim: true,
        },

        qualification: {
            type: String,
            required: true,
            enum: ["D.Pharm", "B.Pharm", "M.Pharm", "Pharm.D", "Other"],
        },

        registrationNumber: {
            type: String,
            required: true,
            trim: true,
            uppercase: true,
        },

        phone: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            trim: true,
            lowercase: true,
            default: "",
        },

        experience: {
            type: Number,
            default: 0,
            min: 0,
        },

        dutyStart: {
            type: String,
            required: true,
        },

        dutyEnd: {
            type: String,
            required: true,
        },

        status: {
            type: String,
            enum: ["Active", "On Leave", "Inactive"],
            default: "Active",
        },

        photo: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

// Same store cannot register duplicate registration number
PharmacistSchema.index(
    { storeId: 1, registrationNumber: 1 },
    { unique: true }
);

export default mongoose.models.Pharmacist ||
    mongoose.model("Pharmacist", PharmacistSchema);
