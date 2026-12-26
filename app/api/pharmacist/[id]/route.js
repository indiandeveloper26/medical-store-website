
import { NextResponse } from "next/server";


import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import mongoose from "mongoose";
import connectDB from "../../../lib/mongodb";
import Pharmacist from "../../models/Pharmacist";

async function getAdminId() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  return decoded.id || decoded.userId || decoded._id || null;
}

// UPDATE PHARMACIST
export async function PUT(request, { params }) {
  try {
    await connectDB();

    const adminId = await getAdminId();

    if (!adminId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid pharmacist ID" },
        { status: 400 }
      );
    }

    const body = await request.json();

    const allowedFields = [
      "name",
      "qualification",
      "registrationNumber",
      "phone",
      "email",
      "experience",
      "dutyStart",
      "dutyEnd",
      "status",
      "photo",
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    });

    if (updateData.experience !== undefined) {
      updateData.experience = Number(updateData.experience);
    }

    if (
      updateData.name !== undefined &&
      !updateData.name.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Name is required" },
        { status: 400 }
      );
    }

    const pharmacist = await Pharmacist.findOneAndUpdate(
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

    if (!pharmacist) {
      return NextResponse.json(
        { success: false, message: "Pharmacist not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Pharmacist updated successfully",
      data: pharmacist,
    });
  } catch (error) {
    console.error("PHARMACIST UPDATE ERROR:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "Registration number already exists",
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// DELETE PHARMACIST
export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const adminId = await getAdminId();

    if (!adminId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid pharmacist ID" },
        { status: 400 }
      );
    }

    const pharmacist = await Pharmacist.findOneAndDelete({
      _id: id,
      storeId: adminId,
    });

    if (!pharmacist) {
      return NextResponse.json(
        { success: false, message: "Pharmacist not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Pharmacist deleted successfully",
    });
  } catch (error) {
    console.error("PHARMACIST DELETE ERROR:", error);

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
