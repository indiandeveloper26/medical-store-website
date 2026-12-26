
import { NextResponse } from "next/server";

import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import connectDB from "../../lib/mongodb";
import Medicine from "../models/Medicine";

export async function GET() {
  try {
    await connectDB();

    // AUTHENTICATION
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const adminId =
      decoded.id || decoded.userId || decoded._id;

    if (!adminId) {
      return NextResponse.json(
        { success: false, message: "Invalid user token" },
        { status: 401 }
      );
    }

    // FETCH MEDICINES FROM MONGODB
    const medicines = await Medicine.find({
      storeId: adminId,
    }).sort({ updatedAt: -1 }).lean();

    // STOCK STATISTICS
    const totalMedicines = medicines.length;

    const inStock = medicines.filter(
      (item) =>
        item.quantity > 0 &&
        item.status === "Active"
    ).length;

    const outOfStock = medicines.filter(
      (item) =>
        item.quantity <= 0 ||
        item.status === "Inactive"
    ).length;

    const lowStock = medicines.filter(
      (item) =>
        item.quantity > 0 &&
        item.quantity <= item.minStock
    ).length;

    return NextResponse.json({
      success: true,
      message: "Stock data fetched successfully",

      stats: {
        totalMedicines,
        inStock,
        outOfStock,
        lowStock,
      },

      data: medicines,
    });
  } catch (error) {
    console.error("STOCK HISTORY API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Something went wrong",
      },
      { status: 500 }
    );
  }
}
