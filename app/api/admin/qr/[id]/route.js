
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import connectDB from "../../../../lib/mongodb";
import StoreQR from "../../../models/qrcode"


async function getAdminId() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const adminId = decoded.id || decoded.userId || decoded._id;

    if (!adminId || !mongoose.Types.ObjectId.isValid(adminId)) {
      return null;
    }

    return adminId;
  } catch {
    return null;
  }
}

const allowedTypes = [
  "Website",
  "WhatsApp",
  "Call",
  "UPI Payment",
  "Location",
  "Licence",
  "Stock",
  "Custom",
];

// UPDATE QR
export async function PUT(request, { params }) {
  try {
    await connectDB();

    const adminId = await getAdminId();

    if (!adminId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid QR ID." },
        { status: 400 }
      );
    }

    const body = await request.json();

    const updateData = {};

    if (body.title !== undefined) {
      if (!String(body.title).trim()) {
        return NextResponse.json(
          { success: false, message: "Title is required." },
          { status: 400 }
        );
      }
      updateData.title = String(body.title).trim();
    }

    if (body.type !== undefined) {
      if (!allowedTypes.includes(body.type)) {
        return NextResponse.json(
          { success: false, message: "Invalid QR type." },
          { status: 400 }
        );
      }
      updateData.type = body.type;
    }

    if (body.value !== undefined) {
      if (!String(body.value).trim()) {
        return NextResponse.json(
          { success: false, message: "QR value is required." },
          { status: 400 }
        );
      }
      updateData.value = String(body.value).trim();
    }

    if (body.description !== undefined) {
      updateData.description = String(body.description).trim();
    }

    if (body.isPublic !== undefined) {
      updateData.isPublic = Boolean(body.isPublic);
    }

    if (!Object.keys(updateData).length) {
      return NextResponse.json(
        { success: false, message: "No update data provided." },
        { status: 400 }
      );
    }

    const updated = await StoreQR.findOneAndUpdate(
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

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "QR code not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "QR code updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("UPDATE QR ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to update QR code.",
      },
      { status: 500 }
    );
  }
}

// DELETE QR
export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const adminId = await getAdminId();

    if (!adminId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid QR ID." },
        { status: 400 }
      );
    }

    const deleted = await StoreQR.findOneAndDelete({
      _id: id,
      storeId: adminId,
    });

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "QR code not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "QR code deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE QR ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to delete QR code.",
      },
      { status: 500 }
    );
  }
}
