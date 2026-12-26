import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import connectDB from "../../../../app/lib/mongodb";
import Medicine from "../../models/Medicine";

async function getAdminId() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded.id || decoded.userId || decoded._id || null;
  } catch {
    return null;
  }
}

// UPDATE MEDICINE
export async function PUT(req, { params }) {
  try {
    const adminId = await getAdminId();

    if (!adminId || !mongoose.Types.ObjectId.isValid(adminId)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid medicine ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const body = await req.json();

    const allowedFields = [
      "name",
      "brand",
      "company",
      "category",
      "strength",
      "description",
      "price",
      "mrp",
      "quantity",
      "minStock",
      "image",
      "expiryDate",
      "status",
    ];

    const updateData = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    }

    for (const field of ["price", "mrp", "quantity", "minStock"]) {
      if (updateData[field] !== undefined) {
        const value = Number(updateData[field]);

        if (!Number.isFinite(value) || value < 0) {
          return NextResponse.json(
            { success: false, message: `Invalid ${field}` },
            { status: 400 }
          );
        }

        updateData[field] = value;
      }
    }

    const medicine = await Medicine.findOneAndUpdate(
      {
        _id: id,
        storeId: adminId,
      },
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!medicine) {
      return NextResponse.json(
        { success: false, message: "Medicine not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Medicine updated successfully",
      data: medicine,
    });
  } catch (error) {
    console.error("UPDATE MEDICINE ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update medicine" },
      { status: 500 }
    );
  }
}

// DELETE MEDICINE
export async function DELETE(req, { params }) {
  try {
    const adminId = await getAdminId();

    if (!adminId || !mongoose.Types.ObjectId.isValid(adminId)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid medicine ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const medicine = await Medicine.findOneAndDelete({
      _id: id,
      storeId: adminId,
    });

    if (!medicine) {
      return NextResponse.json(
        { success: false, message: "Medicine not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Medicine deleted successfully",
    });
  } catch (error) {
    console.error("DELETE MEDICINE ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete medicine" },
      { status: 500 }
    );
  }
}