
import { NextResponse } from "next/server";
import connectDB from "../../../lib/mongodb";
import StoreQR from "../../models/qrcode"



export async function GET() {
    try {
        await connectDB();

        // Fetch only public QR codes
        const qrCodes = await StoreQR.find({
            isPublic: true,
        })
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json({
            success: true,
            message: "Public QR codes fetched successfully",
            total: qrCodes.length,
            data: qrCodes.map((qr) => ({
                _id: qr._id,
                storeId: qr.storeId,
                title: qr.title,
                type: qr.type,
                value: qr.value,
                description: qr.description,
                isPublic: qr.isPublic,
                createdAt: qr.createdAt,
                updatedAt: qr.updatedAt,
            })),
        });

    } catch (error) {
        console.error("PUBLIC QR API ERROR:", error);

        return NextResponse.json({
            success: false,
            message: "Failed to fetch public QR codes",
            data: [],
            error: error.message,
        }, { status: 500 });
    }
}
