import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { isValidEmail } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    const registrationSecret =
      typeof body?.registrationSecret === "string" ? body.registrationSecret : "";

    if (
      process.env.ADMIN_REGISTRATION_SECRET &&
      registrationSecret !== process.env.ADMIN_REGISTRATION_SECRET
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid registration secret" },
        { status: 403 },
      );
    }

    if (!name || !isValidEmail(email) || password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, valid email, and password (min 8 chars) are required",
        },
        { status: 400 },
      );
    }

    const existing = await prisma.admin.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { success: false, message: "Email already exists" },
        { status: 409 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    await prisma.admin.create({
      data: { name, email, password: hashedPassword, role: "admin" },
    });

    return NextResponse.json(
      { success: true, message: "Registration successful" },
      { status: 201 },
    );
  } catch (error) {
    console.error("Register API Error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
