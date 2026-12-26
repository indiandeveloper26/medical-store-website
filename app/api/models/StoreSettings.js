
import mongoose from "mongoose";

const StoreSettingsSchema = new mongoose.Schema(
  {
    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    // Store Information
    storeName: {
      type: String,
      required: true,
      trim: true,
      default: "",
    },

    tagline: {
      type: String,
      trim: true,
      default: "",
    },

    ownerName: {
      type: String,
      required: true,
      trim: true,
      default: "",
    },

    city: {
      type: String,
      required: true,
      trim: true,
      default: "",
    },

    mobile: {
      type: String,
      required: true,
      trim: true,
      default: "",
    },

    whatsapp: {
      type: String,
      trim: true,
      default: "",
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },

    websiteLink: {
      type: String,
      trim: true,
      default: "",
    },

    gstin: {
      type: String,
      trim: true,
      default: "",
    },

    address: {
      type: String,
      required: true,
      trim: true,
      default: "",
    },

    // Store Timing
    openingTime: {
      type: String,
      default: "08:00",
    },

    closingTime: {
      type: String,
      default: "22:00",
    },

    // Store Status
    isStoreOpen: {
      type: Boolean,
      default: true,
    },

    // Website Settings
    websiteEnabled: {
      type: Boolean,
      default: true,
    },

    // Notice / Suchna
    notice: {
      type: String,
      trim: true,
      default: "",
    },

    noticeEnabled: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const StoreSettings =
  mongoose.models.StoreSettings ||
  mongoose.model("StoreSettings", StoreSettingsSchema);

export default StoreSettings;
