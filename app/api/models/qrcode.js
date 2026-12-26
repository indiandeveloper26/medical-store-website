
import mongoose from "mongoose";

const StoreQRSchema = new mongoose.Schema(
    {
        storeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        title: {
            type: String,
            required: true,
            trim: true,
        },

        type: {
            type: String,
            required: true,
            enum: [
                "Website",
                "WhatsApp",
                "Call",
                "UPI Payment",
                "Location",
                "Licence",
                "Stock",
                "Custom",
            ],
        },

        value: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            default: "",
            trim: true,
        },

        isPublic: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

StoreQRSchema.index({ storeId: 1, createdAt: -1 });

export default mongoose.models.StoreQR ||
    mongoose.model("StoreQR", StoreQRSchema);
