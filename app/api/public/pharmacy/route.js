
import { NextResponse } from "next/server";
import connectDB from "../../../lib/mongodb";
import Licence from "../../models/Licence";

export async function GET() {
    try {
        await connectDB();

        const licence = await Licence.findOne({})
            .select("-__v")
            .lean();

        if (!licence) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Licence not found",
                    data: null,
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Licence fetched successfully",
                data: licence,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("PUBLIC LICENCE ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Internal server error",
            },
            { status: 500 }
        );
    }
}
