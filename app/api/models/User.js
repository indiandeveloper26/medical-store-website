import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, default: "admin" },
    storeName: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.medicalUser || mongoose.model("medicalUser", userSchema);