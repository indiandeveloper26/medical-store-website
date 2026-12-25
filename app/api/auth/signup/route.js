import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "../../../lib/mongodb";
import User from "../../models/User";
import { createToken, setTokenCookie } from "../../../lib/auth";


export async function POST(req) {
  try {
    const { name, email, mobile, password, storeName } = await req.json();

    if (!name || !email || !mobile || !password) {
      return NextResponse.json({ message: "Sab field bharo" }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ message: "Password kam se kam 6 akshar ka rakho" }, { status: 400 });
    }

    await connectDB();

    const oldUser = await User.findOne({ email: email.toLowerCase() });
    if (oldUser) {
      return NextResponse.json({ message: "Ye email pehle se hai, login karo" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      mobile,
      storeName,
      password: hashedPassword,
    });

    const token = createToken(user);
    await setTokenCookie(token);

    return NextResponse.json({
      message: "Account ban gaya",
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "Server error, fir try karo" }, { status: 500 });
  }
}