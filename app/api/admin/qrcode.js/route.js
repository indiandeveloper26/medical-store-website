
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import connectDB from "../../../lib/mongodb";
import StoreQR from "../../models/qrcode"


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

// GET ALL ADMIN QR CODES
export async function GET() {
  try {
    await connectDB();

    const adminId = await getAdminId();

    if (!adminId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login." },
        { status: 401 }
      );
    }

    const data = await StoreQR.find({
      storeId: adminId,
    }).sort({ createdAt: -1 });

    const stats = {
      total: data.length,
      public: data.filter((item) => item.isPublic).length,
      private: data.filter((item) => !item.isPublic).length,
    };

    return NextResponse.json({
      success: true,
      data,
      stats,
    });
  } catch (error) {
    console.error("GET QR ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch QR codes." },
      { status: 500 }
    );
  }
}

// CREATE QR CODE
export async function POST(request) {
  try {
    await connectDB();

    const adminId = await getAdminId();

    if (!adminId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      title,
      type,
      value,
      description = "",
      isPublic = false,
    } = body;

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

    if (!title?.trim() || !value?.trim() || !type) {
      return NextResponse.json(
        {
          success: false,
          message: "Title, type and QR value are required.",
        },
        { status: 400 }
      );
    }

    if (!allowedTypes.includes(type)) {
      return NextResponse.json(
        { success: false, message: "Invalid QR type." },
        { status: 400 }
      );
    }

    const qr = await StoreQR.create({
      storeId: adminId,
      title: title.trim(),
      type,
      value: value.trim(),
      description: String(description).trim(),
      isPublic: Boolean(isPublic),
    });

    return NextResponse.json(
      {
        success: true,
        message: "QR code created successfully.",
        data: qr,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE QR ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to create QR code.",
      },
      { status: 500 }
    );
  }
}
