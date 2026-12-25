import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../lib/auth";
import connectDB from "../../../lib/mongodb";
import User from "../../models/User";


export async function GET() {
  const decoded = await getCurrentUser();
  if (!decoded) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  await connectDB();
  const user = await User.findById(decoded.id).select("-password");
  return NextResponse.json({ user });
}