
import { NextResponse } from "next/server";

import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import connectDB from "../../../lib/mongodb";
import Pharmacist from "../../models/Pharmacist";


async function getAdminId() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) return null;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    return decoded.id || decoded.userId || decoded._id || null;
}

// GET ALL PHARMACISTS
export async function GET() {
    try {
        await connectDB();

        const adminId = await getAdminId();

        if (!adminId) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        const pharmacists = await Pharmacist.find({
            storeId: adminId,
        })
            .sort({ createdAt: -1 })
            .lean();

        const stats = {
            total: pharmacists.length,
            active: pharmacists.filter(
                (p) => p.status === "Active"
            ).length,
            onLeave: pharmacists.filter(
                (p) => p.status === "On Leave"
            ).length,
            inactive: pharmacists.filter(
                (p) => p.status === "Inactive"
            ).length,
        };

        return NextResponse.json({
            success: true,
            stats,
            data: pharmacists,
        });
    } catch (error) {
        console.error("PHARMACIST GET ERROR:", error);

        return NextResponse.json(
            { success: false, message: error.message },
            { status: 500 }
        );
    }
}




// ADD PHARMACIST
export async function POST(request) {
    try {
        await connectDB();

        const adminId = await getAdminId();

        if (!adminId) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        const body = await request.json();

        const {
            name,
            qualification,
            registrationNumber,
            phone,
            email,
            experience,
            dutyStart,
            dutyEnd,
            status,
            photo,
        } = body;

        if (
            !name?.trim() ||
            !qualification ||
            !registrationNumber?.trim() ||
            !phone?.trim() ||
            !dutyStart ||
            !dutyEnd
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please fill all required fields",
                },
                { status: 400 }
            );
        }

        const pharmacist = await Pharmacist.create({
            storeId: adminId,
            name,
            qualification,
            registrationNumber,
            phone,
            email,
            experience: Number(experience || 0),
            dutyStart,
            dutyEnd,
            status: status || "Active",
            photo: photo || "",
        });

        return NextResponse.json(
            {
                success: true,
                message: "Pharmacist added successfully",
                data: pharmacist,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("PHARMACIST POST ERROR:", error);

        if (error.code === 11000) {
            return NextResponse.json(
                {
                    success: false,
                    message: "This registration number already exists in your store",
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
