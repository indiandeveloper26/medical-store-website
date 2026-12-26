import mongoose from "mongoose";

const MedicineSchema = new mongoose.Schema(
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

        brand: {
            type: String,
            trim: true,
            default: "",
        },

        company: {
            type: String,
            trim: true,
            default: "",
        },

        category: {
            type: String,
            required: true,
            trim: true,
        },

        strength: {
            type: String,
            default: "",
        },

        description: {
            type: String,
            default: "",
        },

        price: {
            type: Number,
            default: 0,
            min: 0,
        },

        mrp: {
            type: Number,
            default: 0,
            min: 0,
        },

        quantity: {
            type: Number,
            default: 0,
            min: 0,
        },

        minStock: {
            type: Number,
            default: 5,
            min: 0,
        },

        image: {
            type: String,
            default: "",
        },

        expiryDate: {
            type: Date,
            default: null,
        },

        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active",
        },
    },
    {
        timestamps: true,
    }
);

MedicineSchema.index({ storeId: 1, createdAt: -1 });
MedicineSchema.index({ storeId: 1, category: 1 });

export default mongoose.models.Medicine ||
    mongoose.model("Medicine", MedicineSchema);