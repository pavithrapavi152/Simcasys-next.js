import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isValidEmail } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: "Valid email is required" },
        { status: 400 },
      );
    }

    await prisma.admin.findUnique({
      where: { email },
      select: { id: true },
    });

    // Always return generic success to prevent account enumeration
    return NextResponse.json(
      {
        success: true,
        message: "If an account exists for that email, reset instructions will be sent.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Forgot password error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
