
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import connectDB from "../../../lib/mongodb";
import StoreSettings from "../../models/StoreSettings";





// ========================================
// AUTHENTICATION
// ========================================
async function getAdminId() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) return null;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        return decoded.id || decoded.userId || decoded._id || null;
    } catch (error) {
        return null;
    }
}

// ========================================
// ALLOWED SETTINGS FIELDS
// ========================================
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

function getSettingsData(body) {
    const data = {};

    for (const field of allowedFields) {
        if (body[field] !== undefined) {
            data[field] = body[field];
        }
    }

    return data;
}

// ========================================
// GET SETTINGS
// GET /api/admin/settings
// ========================================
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

        if (!mongoose.Types.ObjectId.isValid(adminId)) {
            return NextResponse.json(
                { success: false, message: "Invalid admin ID." },
                { status: 400 }
            );
        }

        const settings = await StoreSettings.findOne({
            storeId: adminId,
        }).lean();

        return NextResponse.json({
            success: true,
            message: settings
                ? "Settings fetched successfully."
                : "Settings not created yet.",
            settings: settings || null,
        });
    } catch (error) {
        console.error("GET SETTINGS ERROR:", error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch settings." },
            { status: 500 }
        );
    }
}

// ========================================
// POST SETTINGS - CREATE
// POST /api/admin/settings
// ========================================




export async function POST(req) {
    console.log("\n========== CREATE SETTINGS API START ==========");

    try {
        console.log("STEP 1: Connecting database...");
        await connectDB();
        console.log("DATABASE CONNECTED");

        console.log("STEP 2: Getting admin ID...");
        const adminId = await getAdminId();
        console.log("ADMIN ID:", adminId);

        if (!adminId) {
            console.log("ERROR: Admin ID not found");

            return NextResponse.json(
                { success: false, message: "Unauthorized. Please login." },
                { status: 401 }
            );
        }

        if (!mongoose.Types.ObjectId.isValid(adminId)) {
            console.log("ERROR: Invalid admin ID:", adminId);

            return NextResponse.json(
                { success: false, message: "Invalid admin ID." },
                { status: 400 }
            );
        }

        console.log("STEP 3: Checking existing settings...");

        const existingSettings = await StoreSettings.findOne({
            storeId: adminId,
        });

        console.log(
            "EXISTING SETTINGS:",
            existingSettings ? existingSettings._id : "NOT FOUND"
        );

        if (existingSettings) {
            console.log("ERROR: Settings already exist. Use PUT.");

            return NextResponse.json(
                {
                    success: false,
                    message: "Settings already exist. Use PUT to update.",
                },
                { status: 409 }
            );
        }

        console.log("STEP 4: Reading request body...");

        const body = await req.json();
        console.log("REQUEST BODY:", JSON.stringify(body, null, 2));

        console.log("STEP 5: Preparing settings data...");

        const data = getSettingsData(body);
        console.log("SETTINGS DATA:", JSON.stringify(data, null, 2));

        console.log("STEP 6: Creating settings in MongoDB...");

        const settings = await StoreSettings.create({
            ...data,
            storeId: adminId,
        });

        console.log("SUCCESS: SETTINGS CREATED");
        console.log("SETTINGS ID:", settings._id);
        console.log("STORE ID:", settings.storeId);

        console.log("========== CREATE SETTINGS API END ==========\n");

        return NextResponse.json(
            {
                success: true,
                message: "Store settings created successfully.",
                settings,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("\n========== CREATE SETTINGS ERROR ==========");
        console.error("ERROR MESSAGE:", error.message);
        console.error("ERROR NAME:", error.name);
        console.error("ERROR CODE:", error.code);
        console.error("ERROR STACK:", error.stack);
        console.error("============================================\n");

        return NextResponse.json(
            {
                success: false,
                message:
                    error.code === 11000
                        ? "Settings already exist."
                        : error.message || "Failed to create settings.",
            },
            { status: error.code === 11000 ? 409 : 500 }
        );
    }
}


