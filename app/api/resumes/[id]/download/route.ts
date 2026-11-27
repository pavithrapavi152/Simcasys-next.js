import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { downloadBlob } from "@/lib/azureBlob";
import { isValidUuid, sanitizeFilename } from "@/lib/validation";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  const { id } = await params;
  if (!isValidUuid(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid resume ID" },
      { status: 400 },
    );
  }

  try {
    const row = await prisma.resume.findUnique({
      where: { id },
      select: { blobName: true, fullName: true },
    });

    if (!row) {
      return NextResponse.json(
        { success: false, message: "Resume not found" },
        { status: 404 },
      );
    }

    const { buffer, contentType } = await downloadBlob("resumes", row.blobName);
    const downloadName = `${sanitizeFilename(row.fullName || "candidate")}-resume.pdf`;

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${downloadName}"`,
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Resume download error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to download resume" },
      { status: 500 },
    );
  }
}
