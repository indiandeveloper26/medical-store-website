
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import connectDB from "../../../../lib/mongodb";
import StoreSettings from "../../../models/StoreSettings";



async function getAdminId() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) return null;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    return decoded.id || decoded.userId || decoded._id || null;
  } catch {
    return null;
  }
}

const allowedFields = [
  "storeName",
  "tagline",
  "ownerName",
  "city",
  "mobile",
  "whatsapp",
  "email",
  "websiteLink",
  "gstin",
  "address",
  "openingTime",
  "closingTime",
  "isStoreOpen",
  "websiteEnabled",
  "notice",
  "noticeEnabled",
];

// UPDATE SETTINGS
export async function PUT(req, { params }) {
  try {
    await connectDB();

    const adminId = await getAdminId();

    if (!adminId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(adminId)) {
      return NextResponse.json(
        { success: false, message: "Invalid admin ID" },
        { status: 400 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid settings ID" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const updateData = {};

    allowedFields.forEach((field) => {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    });

    if (!Object.keys(updateData).length) {
      return NextResponse.json(
        { success: false, message: "No valid fields provided" },
        { status: 400 }
      );
    }

    const settings = await StoreSettings.findOneAndUpdate(
      {
        _id: id,
        storeId: adminId,
      },
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!settings) {
      return NextResponse.json(
        { success: false, message: "Settings not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Settings updated successfully",
      settings,
    });
  } catch (error) {
    console.error("UPDATE SETTINGS:", error);

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// DELETE SETTINGS
export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const adminId = await getAdminId();

    if (!adminId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(adminId)) {
      return NextResponse.json(
        { success: false, message: "Invalid admin ID" },
        { status: 400 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid settings ID" },
        { status: 400 }
      );
    }

    const settings = await StoreSettings.findOneAndDelete({
      _id: id,
      storeId: adminId,
    });

    if (!settings) {
      return NextResponse.json(
        { success: false, message: "Settings not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Settings deleted successfully",
    });
  } catch (error) {
    console.error("DELETE SETTINGS:", error);

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
