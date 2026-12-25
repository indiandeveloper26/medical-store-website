import { NextResponse } from "next/server";
import { verifyToken } from "./app/lib/auth";

export async function proxy(req) {
    const token = req.cookies.get("token")?.value;

    if (!token) {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    const user = await verifyToken(token);

    if (!user) {
        const response = NextResponse.redirect(
            new URL("/login", req.url)
        );

        response.cookies.delete("token");
        return response;
    }

    if (user.role !== "admin") {
        return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"],
};