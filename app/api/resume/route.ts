import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { uploadBlob } from "@/lib/azureBlob";
import { transporter } from "@/lib/mail";
import {
  isPdfBuffer,
  isValidEmail,
  MAX_FILE_SIZE_BYTES,
  sanitizeFilename,
} from "@/lib/validation";

export async function GET() {
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  try {
    const rows = await prisma.resume.findMany({
      orderBy: { createdAt: "desc" },
    });
    const resumes = rows.map((r) => ({
      id: r.id,
      full_name: r.fullName,
      email: r.email,
      phone: r.phone,
      job_role: r.jobRole,
      blob_name: r.blobName,
      resume_url: r.resumeUrl,
      created_at: r.createdAt,
    }));
    return NextResponse.json({ success: true, resumes });
  } catch (error) {
    console.error("Resume list error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch candidate resumes" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const rawName = formData.get("name") || formData.get("fullName");
    const applicantName = typeof rawName === "string" ? rawName.trim() : "";
    const email = typeof formData.get("email") === "string"
      ? (formData.get("email") as string).trim().toLowerCase()
      : "";
    const phone = typeof formData.get("phone") === "string"
      ? (formData.get("phone") as string).trim()
      : "";
    const jobRole = typeof formData.get("jobRole") === "string"
      ? (formData.get("jobRole") as string).trim()
      : "";
    const resume = formData.get("resume");

    if (!applicantName || !isValidEmail(email) || !phone || !(resume instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid name, email, phone, and PDF resume are required",
        },
        { status: 400 },
      );
    }

    if (resume.size === 0 || resume.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { success: false, message: "Resume must be between 1 byte and 5 MB" },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await resume.arrayBuffer());
    if (!isPdfBuffer(buffer)) {
      return NextResponse.json(
        { success: false, message: "Only valid PDF files are allowed" },
        { status: 400 },
      );
    }

    const blobName = `resume-${Date.now()}-${sanitizeFilename(resume.name)}`;
    const resumeUrl = await uploadBlob("resumes", blobName, buffer, "application/pdf");

    await prisma.resume.create({
      data: {
        fullName: applicantName,
        email,
        phone,
        jobRole: jobRole || null,
        blobName,
        resumeUrl,
      },
    });

    if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
      transporter
        .sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.HR_EMAIL || process.env.EMAIL_USER,
          subject: `New Resume Submission: ${applicantName}`,
          text: `Candidate: ${applicantName}\nEmail: ${email}\nPhone: ${phone}\nRole: ${jobRole || "General"}`,
        })
        .catch((err) => console.error("Notification email failed:", err));
    }

    return NextResponse.json(
      { success: true, message: "Resume submitted successfully!" },
      { status: 201 },
    );
  } catch (error) {
    console.error("Resume upload error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to submit resume" },
      { status: 500 },
    );
  }
}
