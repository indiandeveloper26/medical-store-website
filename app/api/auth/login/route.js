import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { createToken, setTokenCookie } from "../../../lib/auth";
import User from "../../models/User";
import connectDB from "../../../lib/mongodb";

export async function POST(req) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { message: "Email aur password bharo" },
                { status: 400 }
            );
        }

        await connectDB();

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return NextResponse.json(
                { message: "Ye email nahi mila, pehle signup karo" },
                { status: 400 }
            );
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return NextResponse.json(
                { message: "Password galat hai" },
                { status: 400 }
            );
        }

        // Generate JWT token
        const token = await createToken(user);

        // Save token in browser cookie
        await setTokenCookie(token);

        return NextResponse.json({
            success: true,
            message: "Login ho gaya",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.log("LOGIN ERROR:", error);

        return NextResponse.json(
            { message: "Server error, fir try karo" },
            { status: 500 }
        );
    }
}