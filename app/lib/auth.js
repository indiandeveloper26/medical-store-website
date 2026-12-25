



import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function createToken(user) {
    return await new SignJWT({
        id: user._id.toString(),
        email: user.email,
        role: user.role,
    })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(secret);
}

export async function verifyToken(token) {
    if (!token || !process.env.JWT_SECRET) return null;

    try {
        const { payload } = await jwtVerify(token, secret);
        return payload;
    } catch (error) {
        console.log("JWT VERIFY ERROR:", error.message);
        return null;
    }
}

export async function setTokenCookie(token) {
    const cookieStore = await cookies();

    cookieStore.set("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
    });
}

export async function getCurrentUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    return await verifyToken(token);
}