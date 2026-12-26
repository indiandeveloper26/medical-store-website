import { NextResponse } from "next/server";

import connectDB from "../lib/mongodb";



import Licence from "./models/Licence";


export async function GET(req) {
    try {
        await connectDB();

        const data = await Licence.find();

        return NextResponse.json({
            success: true,
            message: "Users fetched successfully",
            user: data
        });

    } catch (error) {
        console.log("GET USERS ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Server error, fir try karo"
            },
            { status: 500 }
        );
    }
}