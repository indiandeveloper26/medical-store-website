
import { NextResponse } from "next/server";
import connectDB from "../../../lib/mongodb";
import Pharmacist from "../../models/Pharmacist";


export async function GET() {
    try {
        await connectDB();

        const pharmacists = await Pharmacist.find({})
            .sort({ createdAt: -1 })
            .lean();

        const activePharmacists = pharmacists.filter(
            (p) => p.status === "Active"
        );

        const main = activePharmacists[0] || pharmacists[0] || null;

        return NextResponse.json({
            success: true,
            message: "Pharmacists fetched successfully",
            total: pharmacists.length,
            activeTotal: activePharmacists.length,

            mainPharmacist: main
                ? {
                    _id: main._id,
                    name: main.name,
                    qualification: main.qualification,
                    registrationNumber: main.registrationNumber,
                    phone: main.phone,
                    email: main.email,
                    experience: main.experience,
                    dutyStart: main.dutyStart,
                    dutyEnd: main.dutyEnd,
                    status: main.status,
                    photo: main.photo,
                }
                : null,

            data: pharmacists.map((p) => ({
                _id: p._id,
                storeId: p.storeId,
                name: p.name,
                qualification: p.qualification,
                registrationNumber: p.registrationNumber,
                phone: p.phone,
                email: p.email,
                experience: p.experience,
                dutyStart: p.dutyStart,
                dutyEnd: p.dutyEnd,
                status: p.status,
                photo: p.photo,
                createdAt: p.createdAt,
                updatedAt: p.updatedAt,
            })),
        });

    } catch (error) {
        console.error("PUBLIC PHARMACIST API ERROR:", error);

        return NextResponse.json({
            success: false,
            message: "Failed to fetch pharmacists",
            total: 0,
            activeTotal: 0,
            mainPharmacist: null,
            data: [],
        }, { status: 500 });
    }
}
