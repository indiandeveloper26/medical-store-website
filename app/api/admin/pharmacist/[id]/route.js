
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import connectDB from "../../../../lib/mongodb";
import Pharmacist from "../../../models/Pharmacist";



// ==========================================
// AUTHENTICATION
// ==========================================

async function authenticate() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return {
      error: NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      ),
    };
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const adminId =
      decoded.id || decoded.userId || decoded._id;

    if (!adminId || !mongoose.Types.ObjectId.isValid(adminId)) {
      return {
        error: NextResponse.json(
          { success: false, message: "Invalid user authentication." },
          { status: 401 }
        ),
      };
    }

    return { adminId };
  } catch (error) {
    return {
      error: NextResponse.json(
        { success: false, message: "Invalid or expired token." },
        { status: 401 }
      ),
    };
  }
}

// ==========================================
// PUT - UPDATE PHARMACIST
// ==========================================

export async function PUT(request, { params }) {
  try {
    await connectDB();

    const auth = await authenticate();

    if (auth.error) return auth.error;

    const { adminId } = auth;
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid pharmacist ID." },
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

    if (updateData.registrationNumber !== undefined) {
      updateData.registrationNumber =
        String(updateData.registrationNumber).trim().toUpperCase();
    }

    if (updateData.name !== undefined) {
      updateData.name = String(updateData.name).trim();
    }

    if (updateData.phone !== undefined) {
      updateData.phone = String(updateData.phone).trim();
    }

    if (updateData.email !== undefined) {
      updateData.email = String(updateData.email).trim().toLowerCase();
    }

    if (updateData.experience !== undefined) {
      updateData.experience = Number(updateData.experience);

      if (
        !Number.isFinite(updateData.experience) ||
        updateData.experience < 0
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid experience value." },
          { status: 400 }
        );
      }
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { success: false, message: "No update data provided." },
        { status: 400 }
      );
    }

    const updatedPharmacist = await Pharmacist.findOneAndUpdate(
      {
        _id: id,
        storeId: adminId,
      },
      {
        $set: updateData,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedPharmacist) {
      return NextResponse.json(
        {
          success: false,
          message: "Pharmacist not found in your store.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Pharmacist updated successfully.",
      data: updatedPharmacist,
    });
  } catch (error) {
    console.error("UPDATE PHARMACIST ERROR:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "This registration number already exists.",
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to update pharmacist.",
      },
      { status: 500 }
    );
  }
}

// ==========================================
// DELETE - DELETE PHARMACIST
// ==========================================

export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const auth = await authenticate();

    if (auth.error) return auth.error;

    const { adminId } = auth;
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid pharmacist ID." },
        { status: 400 }
      );
    }

    const deletedPharmacist = await Pharmacist.findOneAndDelete({
      _id: id,
      storeId: adminId,
    });

    if (!deletedPharmacist) {
      return NextResponse.json(
        {
          success: false,
          message: "Pharmacist not found in your store.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Pharmacist deleted successfully.",
      data: deletedPharmacist,
    });
  } catch (error) {
    console.error("DELETE PHARMACIST ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to delete pharmacist.",
      },
      { status: 500 }
    );
  }
}
