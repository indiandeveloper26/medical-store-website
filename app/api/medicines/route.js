import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import connectDB from "../../../app/lib/mongodb";
import Medicine from "../models/Medicine";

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

// GET ALL MEDICINES
export async function GET(req) {
    try {
        const adminId = await getAdminId();

        if (!adminId || !mongoose.Types.ObjectId.isValid(adminId)) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        await connectDB();

        const { searchParams } = new URL(req.url);

        const search = searchParams.get("search") || "";
        const category = searchParams.get("category") || "";

        const filter = {
            storeId: adminId,
        };

        if (category && category !== "All") {
            filter.category = category;
        }

        if (search.trim()) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { brand: { $regex: search, $options: "i" } },
                { company: { $regex: search, $options: "i" } },
            ];
        }

        const medicines = await Medicine.find(filter)
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json({
            success: true,
            count: medicines.length,
            data: medicines,
        });
    } catch (error) {
        console.error("GET MEDICINES ERROR:", error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch medicines" },
            { status: 500 }
        );
    }
}

// CREATE MEDICINE
export async function POST(req) {
    try {
        const adminId = await getAdminId();

        if (!adminId || !mongoose.Types.ObjectId.isValid(adminId)) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        await connectDB();

        const body = await req.json();

        const {
            name,
            brand,
            company,
            category,
            strength,
            description,
            price,
            mrp,
            quantity,
            minStock,
            image,
            expiryDate,
            status,
        } = body;

        if (!name?.trim() || !category?.trim()) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Medicine name and category are required",
                },
                { status: 400 }
            );
        }

        const medicine = await Medicine.create({
            storeId: adminId,
            name: name.trim(),
            brand,
            company,
            category,
            strength,
            description,
            price: Number(price) || 0,
            mrp: Number(mrp) || 0,
            quantity: Math.max(0, Number(quantity) || 0),
            minStock: Math.max(0, Number(minStock ?? 5)),
            image,
            expiryDate: expiryDate || null,
            status: status || "Active",
        });

        return NextResponse.json(
            {
                success: true,
                message: "Medicine added successfully",
                data: medicine,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("CREATE MEDICINE ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to add medicine",
            },
            { status: 500 }
        );
    }
}