import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { setSessionCookie, signSessionToken } from "@/lib/auth";
import { isValidEmail } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!isValidEmail(email) || !password) {
      return NextResponse.json(
        { success: false, message: "Valid email and password are required" },
        { status: 400 },
      );
    }

    const user = await prisma.admin.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 },
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 },
      );
    }

    const sessionUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role || "admin",
    };

    const token = signSessionToken(sessionUser);
    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      user: sessionUser,
    });
    setSessionCookie(response, token);
    return response;
  } catch (error) {
    console.error("Login API Error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Unable to sign in right now" },
      { status: 500 },
    );
  }
}
